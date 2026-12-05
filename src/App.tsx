import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { LangProvider } from '@/hooks/useLang'
import InvitationPage from '@/pages/Invitation'

const DesignPreview = lazy(() => import('@/pages/DesignPreview'))

const isPreview = () => window.location.hash === '#design-system'

/** The invitation lives at "/"; the design system preview at "#design-system". */
export default function App() {
  const [preview, setPreview] = useState(isPreview)
  useEffect(() => {
    const onHash = () => setPreview(isPreview())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>{preview ? (
          <Suspense fallback={null}>
            <DesignPreview />
          </Suspense>
        ) : (
          <InvitationPage />
        )}</LangProvider>
    </MotionConfig>
  )
}
