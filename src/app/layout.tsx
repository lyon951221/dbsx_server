import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '待办事项 | 轻松管理每一天',
  description: '简单高效的待办事项管理工具，助你轻松追踪和管理日常任务',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#faf8f5] dark:bg-[#1c1917] antialiased">{children}</body>
    </html>
  )
}
