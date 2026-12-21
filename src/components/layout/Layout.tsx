import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { Header } from '@/components/layout/Header'
import { MobileTabBar } from '@/components/layout/MobileTabBar'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { SplashScreen } from '@/components/SplashScreen'
import { OnboardingScreen } from '@/components/OnboardingScreen'

type IntroStage = 'splash' | 'onboarding' | 'done'

const INTRO_STORAGE_KEY = 'deltalights_intro_done'

export function Layout() {
  const { pathname, search } = useLocation()
  const hideTabBar = pathname.startsWith('/product/')

  const [introStage, setIntroStage] = useState<IntroStage>(() => {
    if (typeof window === 'undefined') return 'done'
    // Avoid running intro on the outer desktop wrapper page; only inside iframe or real mobile
    const isDesktopOuter = window.self === window.top && window.innerWidth >= 768
    if (isDesktopOuter) return 'done'
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === '1' ? 'done' : 'splash'
  })

  const finishSplash = useCallback(() => {
    setIntroStage('onboarding')
  }, [])

  const finishOnboarding = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
    } catch {
      // ignore storage errors
    }
    setIntroStage('done')
  }, [])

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

        {introStage === 'splash' && <SplashScreen onFinish={finishSplash} />}
        {introStage === 'onboarding' && (
          <OnboardingScreen onComplete={finishOnboarding} />
        )}
      </div>
    </DesktopDeviceFrame>
  )
}
