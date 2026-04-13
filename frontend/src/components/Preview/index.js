import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './index.css'

function Preview({ content, darkMode }) {
  return (
    <div className={`preview ${darkMode ? 'dark' : ''}`}>
      <h1>Preview</h1>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  )
}

export default Preview