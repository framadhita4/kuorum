import type { ReactNode } from 'react'

const ReactMarkdownMock = ({ children }: { children?: ReactNode }) => {
  return <div data-testid="markdown-renderer">{children}</div>
}

export default ReactMarkdownMock
