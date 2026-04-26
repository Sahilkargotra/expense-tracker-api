import { Stack } from 'expo-router'
import { useAuth } from '@clerk/expo'
import { Redirect } from 'expo-router'
import PageLoader from '@/components/PageLoader'

export default function RootLayout() {
  const { isSignedIn, isLoaded } = useAuth()

  console.log('RootLayout - isLoaded:', isLoaded, 'isSignedIn:', isSignedIn)

  if (!isLoaded) {
    return <PageLoader />
  }

  if (!isSignedIn) {
    console.log('RootLayout - User not signed in, redirecting to sign-in')
    return <Redirect href="/(auth)/sign-in" />
  }

  console.log('RootLayout - User is signed in, showing protected screens')
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="create" />
    </Stack>
  )
}
