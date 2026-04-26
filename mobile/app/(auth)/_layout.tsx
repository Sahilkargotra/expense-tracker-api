import PageLoader from '@/components/PageLoader'
import { useAuth } from '@clerk/expo'
import { Redirect, Stack } from 'expo-router'
import { useEffect, useState } from 'react'

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded, userId } = useAuth()
  const [debugInfo, setDebugInfo] = useState({ prevSignedIn: false, redirects: 0 })

  useEffect(() => {
    const authState = {
      isLoaded,
      isSignedIn,
      userId,
      prevSignedIn: debugInfo.prevSignedIn,
      redirectCount: debugInfo.redirects,
      timestamp: new Date().toISOString()
    }
    console.log('🔐 AuthLayout State:', authState)

    if (isSignedIn !== debugInfo.prevSignedIn) {
      console.log('🔄 Auth state changed!', {
        from: debugInfo.prevSignedIn,
        to: isSignedIn,
        userId: userId
      })
      setDebugInfo(prev => ({
        prevSignedIn: isSignedIn ?? false,
        redirects: isSignedIn ? prev.redirects + 1 : prev.redirects
      }))
    }
  }, [isLoaded, isSignedIn, userId])

  if (!isLoaded) {
    console.log('⏳ AuthLayout - Waiting for auth to load...')
    return <PageLoader />
  }

  if (isSignedIn) {
    console.log('✅✅✅ AuthLayout - User SIGNED IN, REDIRECTING to / ✅✅✅')
    console.log('📍 User ID:', userId)
    return <Redirect href={'/'} />
  }

  console.log('❌ AuthLayout - User NOT signed in, showing auth screens')
  return <Stack screenOptions={{ headerShown: false }} />
}