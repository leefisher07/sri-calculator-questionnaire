import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'SRI 性压抑指数测评',
    template: '%s · SRI 性压抑指数测评',
  },
  description:
    '基于 Sexual Repression Index (SRI) v3.1.5 模型的专业心理测评工具，帮助你科学了解自己的性健康状态。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
