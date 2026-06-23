import type { ReactNode } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

interface MainLayoutProps {
  children: ReactNode
}

/** Layout chính cho các trang đã đăng nhập */
export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="layout layout--main">
      <Header />
      <main className="layout__main">
        <div className="container">{children}</div>
      </main>
      <Footer />
    </div>
  )
}
