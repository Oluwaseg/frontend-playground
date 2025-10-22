"use client";

import { useEffect, useRef } from "react";
import { EditorView, basicSetup } from "codemirror";
import { EditorState } from "@codemirror/state";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { useTheme } from "../contexts/ThemeContext";

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: "html" | "css" | "js";
  placeholder?: string;
}

export default function CodeEditor({ value, onChange, language, placeholder }: CodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!editorRef.current) return;

    const languageSupport = language === "html" ? html() : language === "css" ? css() : javascript();

    const startState = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        languageSupport,
        theme === "dark" ? oneDark : [],
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const newValue = update.state.doc.toString();
            onChange(newValue);
          }
        }),
        EditorView.theme({
          "&": {
            height: "100%",
          },
          ".cm-content": {
            padding: "16px",
            fontSize: "14px",
            fontFamily: "ui-monospace, SFMono-Regular, 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace",
          },
          ".cm-focused": {
            outline: "none",
          },
          ...(theme === "light" ? {
            "&": {
              backgroundColor: "#ffffff",
              color: "#1f2937",
            },
            ".cm-editor": {
              backgroundColor: "#ffffff",
            },
            ".cm-content": {
              backgroundColor: "#ffffff",
              color: "#1f2937",
            },
            ".cm-cursor": {
              borderLeftColor: "#1f2937",
            },
            ".cm-selectionBackground": {
              backgroundColor: "#e5e7eb",
            },
            ".cm-gutters": {
              backgroundColor: "#f9fafb",
              borderRight: "1px solid #e5e7eb",
            },
            ".cm-lineNumbers": {
              color: "#6b7280",
            },
            ".cm-activeLineGutter": {
              backgroundColor: "#f3f4f6",
            },
            ".cm-activeLine": {
              backgroundColor: "#f9fafb",
            },
          } : {}),
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  }, [language, theme]);

  useEffect(() => {
    if (viewRef.current && value !== viewRef.current.state.doc.toString()) {
      viewRef.current.dispatch({
        changes: {
          from: 0,
          to: viewRef.current.state.doc.length,
          insert: value,
        },
      });
    }
  }, [value]);

  return <div ref={editorRef} className="h-full" />;
}
