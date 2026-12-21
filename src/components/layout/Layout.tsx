import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { Header } from '@/components/layout/Header'
import { MobileTabBar } from '@/components/layout/MobileTabBar'
import { CartDrawer } from '@/components/layout/CartDrawer'

export function Layout() {
  const { pathname, search } = useLocation()
  const hideTabBar = pathname.startsWith('/product/')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, search])

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />
        <main className={hideTabBar ? 'flex-1 pt-14 sm:pt-16' : 'flex-1 pt-14 pb-24 sm:pt-16 md:pb-0'}>
          <Outlet />
        </main>
        {!hideTabBar && <MobileTabBar />}
        <CartDrawer />
      </div>
    </DesktopDeviceFrame>
  )
}
