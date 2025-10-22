


"use client"

import { useState, useEffect, useRef } from "react"
import CodeEditor from "../components/CodeEditor"
import { useTheme } from "../contexts/ThemeContext"
import { ChevronDown, Plus, Save, Moon, Sun, Trash2 } from "lucide-react"

interface Project {
  id: string
  name: string
  html: string
  css: string
  js: string
  createdAt: number
  updatedAt: number
}

export default function FrontendPlayground() {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">("html")
  const [html, setHtml] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>
</head>
<body>
    <div class="container">
        <h1>Hello, Frontend Playground!</h1>
        <p>Start coding to see your changes here.</p>
        <button id="demo-btn">Click me!</button>
    </div>
</body>
</html>`)

  const [css, setCss] = useState(`body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    padding: 40px;
    border-radius: 12px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    text-align: center;
}

h1 {
    color: #333;
    margin-bottom: 20px;
    font-size: 2.5em;
}

p {
    color: #666;
    font-size: 1.2em;
    margin-bottom: 30px;
}

#demo-btn {
    background: #667eea;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
}

#demo-btn:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}`)

  const [js, setJs] = useState(`document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('demo-btn');
    
    button.addEventListener('click', function() {
        // Create a fun animation
        button.style.transform = 'scale(0.95)';
        button.textContent = 'Clicked! 🎉';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.textContent = 'Click me again!';
        }, 200);
        
        // Add some confetti effect
        createConfetti();
    });
});

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        document.body.appendChild(confetti);
        
        // Animate confetti
        const animation = confetti.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
            { transform: \`translateY(\${window.innerHeight + 100}px) rotate(360deg)\`, opacity: 0 }
        ], {
            duration: 3000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}`)

  const [projects, setProjects] = useState<Project[]>([])
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false)
  const [newProjectName, setNewProjectName] = useState("")
  const [layout, setLayout] = useState<"split" | "preview" | "editor">("split")
  const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const projectDropdownRef = useRef<HTMLDivElement>(null)

  // Load projects from localStorage on mount
  useEffect(() => {
    const savedProjects = localStorage.getItem("frontend-playground-projects")
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects))
    }
  }, [])

  // Update preview when code changes
  useEffect(() => {
    if (iframeRef.current) {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow?.document
      if (doc) {
        doc.open()
        doc.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <style>${css}</style>
          </head>
          <body>
            ${html}
            <script>${js}</script>
          </body>
          </html>
        `)
        doc.close()
      }
    }
  }, [html, css, js])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (projectDropdownRef.current && !projectDropdownRef.current.contains(event.target as Node)) {
        setIsProjectDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Save current project
  const saveProject = () => {
    if (!currentProjectId) {
      // Create new project
      const newProject: Project = {
        id: Date.now().toString(),
        name: newProjectName || `Project ${projects.length + 1}`,
        html,
        css,
        js,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }
      const updatedProjects = [...projects, newProject]
      setProjects(updatedProjects)
      setCurrentProjectId(newProject.id)
      localStorage.setItem("frontend-playground-projects", JSON.stringify(updatedProjects))
      setIsProjectModalOpen(false)
      setNewProjectName("")
    } else {
      // Update existing project
      const updatedProjects = projects.map((project) =>
        project.id === currentProjectId ? { ...project, html, css, js, updatedAt: Date.now() } : project,
      )
      setProjects(updatedProjects)
      localStorage.setItem("frontend-playground-projects", JSON.stringify(updatedProjects))
    }
  }

  // Load project
  const loadProject = (project: Project) => {
    setHtml(project.html)
    setCss(project.css)
    setJs(project.js)
    setCurrentProjectId(project.id)
    setIsProjectDropdownOpen(false)
  }

  // Delete project
  const deleteProject = (projectId: string) => {
    const updatedProjects = projects.filter((p) => p.id !== projectId)
    setProjects(updatedProjects)
    localStorage.setItem("frontend-playground-projects", JSON.stringify(updatedProjects))
    if (currentProjectId === projectId) {
      setCurrentProjectId(null)
    }
  }

  // Create new project
  const createNewProject = () => {
    setCurrentProjectId(null)
    setHtml(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Project</title>
</head>
<body>
    <h1>New Project</h1>
    <p>Start coding here!</p>
</body>
</html>`)
    setCss(`body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background: #f5f5f5;
}

h1 {
    color: #333;
}`)

    setJs(`// Your JavaScript code here
console.log('Hello, Frontend Playground!');`)
    setIsProjectModalOpen(true)
  }

  const currentProject = projects.find((p) => p.id === currentProjectId)

  return (
    <div className={`h-screen flex flex-col ${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
      <header
        className={`${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b shadow-sm`}
      >
        <div className="px-4 sm:px-6 py-4">
          {/* Header Top Row */}
          <div className="flex items-center justify-between gap-4 mb-4">
            {/* Logo/Title */}
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white ${theme === "dark" ? "bg-gradient-to-br from-blue-500 to-purple-600" : "bg-gradient-to-br from-blue-600 to-purple-700"}`}
              >
                FP
              </div>
              <h1 className={`text-xl font-bold hidden sm:block ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                Frontend Playground
              </h1>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  theme === "dark"
                    ? "bg-gray-700 text-yellow-400 hover:bg-gray-600"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Header Bottom Row - Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* New Project Button */}
            <button
              onClick={createNewProject}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                theme === "dark"
                  ? "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                  : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
              }`}
            >
              <Plus size={16} />
              <span className="hidden sm:inline">New</span>
            </button>

            {/* Save Button */}
            <button
              onClick={saveProject}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                theme === "dark"
                  ? "bg-green-600 text-white hover:bg-green-700 active:scale-95"
                  : "bg-green-600 text-white hover:bg-green-700 active:scale-95"
              }`}
            >
              <Save size={16} />
              <span className="hidden sm:inline">{currentProjectId ? "Save" : "Save As"}</span>
            </button>

            {/* Project Selector Dropdown */}
            {projects.length > 0 && (
              <div className="relative" ref={projectDropdownRef}>
                <button
                  onClick={() => setIsProjectDropdownOpen(!isProjectDropdownOpen)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm ${
                    theme === "dark"
                      ? "bg-gray-700 text-gray-100 hover:bg-gray-600 border border-gray-600"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300"
                  } ${isProjectDropdownOpen ? (theme === "dark" ? "bg-gray-600" : "bg-gray-200") : ""}`}
                >
                  <span className="truncate max-w-xs">{currentProject?.name || "Select Project"}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${isProjectDropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isProjectDropdownOpen && (
                  <div
                    className={`absolute top-full left-0 mt-2 w-64 rounded-lg shadow-xl border z-50 ${
                      theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
                    }`}
                  >
                    <div className={`p-3 border-b ${theme === "dark" ? "border-gray-700" : "border-gray-200"}`}>
                      <p
                        className={`text-xs font-semibold uppercase tracking-wide ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                      >
                        Your Projects
                      </p>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {projects.length === 0 ? (
                        <div
                          className={`p-4 text-center text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
                        >
                          No projects yet
                        </div>
                      ) : (
                        projects.map((project) => (
                          <div
                            key={project.id}
                            className={`flex items-center justify-between px-3 py-2 hover:bg-opacity-50 transition-colors group ${
                              currentProjectId === project.id
                                ? theme === "dark"
                                  ? "bg-blue-900 bg-opacity-50"
                                  : "bg-blue-50"
                                : theme === "dark"
                                  ? "hover:bg-gray-700"
                                  : "hover:bg-gray-50"
                            }`}
                          >
                            <button
                              onClick={() => loadProject(project)}
                              className={`flex-1 text-left truncate text-sm font-medium transition-colors ${
                                currentProjectId === project.id
                                  ? "text-blue-500"
                                  : theme === "dark"
                                    ? "text-gray-300 hover:text-white"
                                    : "text-gray-700 hover:text-gray-900"
                              }`}
                            >
                              {project.name}
                            </button>
                            <button
                              onClick={() => deleteProject(project.id)}
                              className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all ml-2 ${
                                theme === "dark"
                                  ? "text-gray-500 hover:text-red-400 hover:bg-red-900 hover:bg-opacity-20"
                                  : "text-gray-400 hover:text-red-600 hover:bg-red-50"
                              }`}
                              title="Delete project"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Code Editor Panel */}
        <div
          className={`${layout === "preview" ? "hidden" : layout === "split" ? "w-full lg:w-1/2" : "w-full"} flex flex-col`}
        >
          {/* Tab Navigation */}
          <div className={`${theme === "dark" ? "bg-gray-800" : "bg-gray-700"} flex`}>
            {(["html", "css", "js"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? `${theme === "dark" ? "bg-gray-700" : "bg-gray-600"} text-white border-b-2 border-blue-400`
                    : "text-gray-300 hover:text-white hover:bg-gray-700"
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Code Editor */}
          <div className="flex-1 relative">
            <CodeEditor
              value={activeTab === "html" ? html : activeTab === "css" ? css : js}
              onChange={(value) => {
                if (activeTab === "html") setHtml(value)
                else if (activeTab === "css") setCss(value)
                else setJs(value)
              }}
              language={activeTab}
              placeholder={`Enter your ${activeTab.toUpperCase()} code here...`}
            />
          </div>
        </div>

        {/* Preview Panel */}
        <div
          className={`${layout === "editor" ? "hidden" : layout === "split" ? "w-full lg:w-1/2" : "w-full"} flex flex-col`}
        >
          <div
            className={`${theme === "dark" ? "bg-gray-700 border-gray-600" : "bg-gray-200 border-gray-300"} px-4 py-2 border-b flex items-center justify-between`}
          >
            <h3 className={`text-sm font-medium ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
              Live Preview
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLayout("editor")}
                className={`p-1 rounded ${layout === "editor" ? "bg-gray-400" : theme === "dark" ? "hover:bg-gray-600" : "hover:bg-gray-300"}`}
                title="Editor Only"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <button
                onClick={() => setLayout("split")}
                className={`p-1 rounded ${layout === "split" ? "bg-gray-400" : theme === "dark" ? "hover:bg-gray-600" : "hover:bg-gray-300"}`}
                title="Split View"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
                </svg>
              </button>
              <button
                onClick={() => setLayout("preview")}
                className={`p-1 rounded ${layout === "preview" ? "bg-gray-400" : theme === "dark" ? "hover:bg-gray-600" : "hover:bg-gray-300"}`}
                title="Preview Only"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                    clipRule="evenodd"
                  />
                  <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex-1 bg-white">
            <iframe ref={iframeRef} className="w-full h-full border-0" title="Preview" />
          </div>
        </div>
      </div>

      {/* Project Modal */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${theme === "dark" ? "bg-gray-800" : "bg-white"} rounded-lg p-6 w-96`}>
            <h2 className={`text-xl font-bold mb-4 ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
              Save Project
            </h2>
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Project name"
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              }`}
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setIsProjectModalOpen(false)}
                className={`px-4 py-2 ${theme === "dark" ? "text-gray-400 hover:text-gray-200" : "text-gray-600 hover:text-gray-800"}`}
              >
                Cancel
              </button>
              <button onClick={saveProject} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
