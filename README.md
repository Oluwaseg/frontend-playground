# Frontend Playground

A mini CodePen-like playground for HTML, CSS, and JavaScript with live preview and localStorage project storage.

## Features

- **Live Preview**: See your changes instantly as you type
- **Syntax Highlighting**: Beautiful code highlighting for HTML, CSS, and JavaScript
- **Theme Toggle**: Switch between light and dark modes with persistent preferences
- **Project Management**: Save, load, and manage multiple projects in localStorage
- **Responsive Design**: Works on desktop and mobile devices
- **Layout Controls**: Switch between editor-only, split-view, and preview-only modes
- **Modern UI**: Clean, CodePen-inspired interface

## Getting Started

1. Install dependencies:
```bash
pnpm install
```

2. Run the development server:
```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- **HTML Tab**: Write your HTML structure
- **CSS Tab**: Add styles and animations
- **JS Tab**: Add interactivity with JavaScript
- **Live Preview**: See your creation come to life instantly
- **Theme Toggle**: Click the sun/moon icon to switch between light and dark modes
- **Save Projects**: Click "Save As..." to store your work locally
- **Load Projects**: Use the dropdown to switch between saved projects
- **Layout Controls**: Use the preview panel buttons to change the layout

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **CodeMirror 6** - Code editor with syntax highlighting
- **localStorage** - Project persistence

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main playground component
│   ├── layout.tsx        # App layout
│   └── globals.css       # Global styles
└── components/
    └── CodeEditor.tsx    # CodeMirror editor component
```

## Features in Detail

### Code Editor
- Syntax highlighting for HTML, CSS, and JavaScript
- Light and dark themes with proper color schemes
- Auto-indentation and bracket matching
- Responsive design

### Project Management
- Save unlimited projects to localStorage
- Load projects from dropdown menu
- Delete projects with confirmation
- Auto-save functionality

### Live Preview
- Real-time iframe preview
- Isolated JavaScript execution
- Responsive preview panel
- Layout switching controls

### Theme System
- Light and dark mode support
- Persistent theme preferences in localStorage
- Smooth theme transitions
- Consistent theming across all components

### Responsive Design
- Mobile-first approach
- Flexible layout system
- Touch-friendly controls
- Adaptive UI elements

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
