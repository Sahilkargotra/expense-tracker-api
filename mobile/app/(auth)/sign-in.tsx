import { useSignIn, useAuth } from '@clerk/expo'
import { Link, Redirect, useRouter } from 'expo-router'
import React from 'react'
import { Image, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import {styles} from '@/assets/styles/auth.styles.js'
import { COLORS } from '@/constants/colors'

import { Ionicons } from '@expo/vector-icons'

export default function Page() {
  const { signIn, errors, fetchStatus } = useSignIn()
  const { isSignedIn } = useAuth()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)

  // If user is already signed in, redirect to home
  if (isSignedIn) {
    console.log('🔄 SignIn Page: User already signed in, redirecting...')
    return <Redirect href='/' />
  }

  const handleSubmit = async () => {
    setError(null)

    console.log('🔐 Attempting sign in with:', emailAddress)

    try {
      // Attempt to create sign-in
      await signIn.create({
        identifier: emailAddress,
        password,
      })

      console.log('✅ Sign in created, checking status:', signIn.status)

      // Handle different sign-in statuses
      if (signIn.status === 'complete') {
        // Sign-in is complete, finalize and navigate
        await signIn.finalize({
          navigate: ({ decorateUrl }) => {
            // Navigate to home page
            const url = decorateUrl('/')
            router.push(url as any)
          },
        })
      } else if (signIn.status === 'needs_client_trust') {
        // Client trust is required - try to finalize anyway
        console.log('📱 Client trust needed, attempting to finalize...')

        try {
          await signIn.finalize({
            navigate: ({ decorateUrl }) => {
              const url = decorateUrl('/')
              router.push(url as any)
            },
          })
        } catch (finalizeError) {
          console.error('Finalize failed:', finalizeError)
          setError('This device requires verification. Please check your email.')
        }
      } else if (signIn.status === 'needs_second_factor') {
        setError('Multi-factor authentication required. Please check your email.')
      } else {
        console.error('Sign-in not complete, status:', signIn.status)
        setError(`Sign-in incomplete (status: ${signIn.status}). Please try again.`)
      }
    } catch (err: any) {
      console.error('❌ Sign in error:', err)
      setError(err.errors?.[0]?.message || err.message || 'Sign in failed. Please check your credentials.')
    }
  }

  return (
    <KeyboardAwareScrollView
      style={{flex:1}}
      contentContainerStyle={{ flexGrow: 1 }}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraScrollHeight={100}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        <Image style={styles.illustration} source={require('@/assets/images/revenue-i4.png')}/>
        <Text style={styles.title}>
          Welcome back
        </Text>
        {error ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={20} color={COLORS.expense} />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={() => setError("")}>
              <Ionicons name="close" size={20} color={COLORS.textLight} />
            </TouchableOpacity>
          </View>
        ) : null}
        <TextInput
          style={[styles.input, error && styles.errorInput]}
          autoCapitalize="none"
          value={emailAddress}
          placeholder="Enter email"
          placeholderTextColor="#9A8478"
          onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
          keyboardType="email-address"
        />
        {errors.fields.identifier && (
          <Text style={styles.errorText}>{errors.fields.identifier.message}</Text>
        )}
        <TextInput
          style={[styles.input, error && styles.errorInput]}
          value={password}
          placeholder="Enter password"
          placeholderTextColor="#9A8478"
          secureTextEntry={true}
          onChangeText={(password) => setPassword(password)}
        />
        {errors.fields.password && (
          <Text style={styles.errorText}>{errors.fields.password.message}</Text>
        )}
        <TouchableOpacity
          style={[styles.button, (!emailAddress || !password || fetchStatus === 'fetching') && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!emailAddress || !password || fetchStatus === 'fetching'}
        >
          {fetchStatus === 'fetching' ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign in</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Link href="/(auth)/sign-up">
            <Text style={styles.linkText}>Sign up</Text>
          </Link>
        </View>
      </View>
    </KeyboardAwareScrollView>
  )
}
