import { View, Text, Touchable, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { useClerk } from '@clerk/expo'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants/colors'

const SignOutButton = () => {
 const { signOut } = useClerk()
 const handleSignOut = async () => {
  Alert.alert(
    "Sign Out",
    "Are you sure you want to logout?",
    [
      {
        text: "Cancel",
        style: "cancel"
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut()
          } catch (error) {
            console.error("Error signing out:", error)
          } 
        }
    }
      ]
    )
  }


  return (
    <TouchableOpacity onPress={handleSignOut}>
    <Ionicons name="log-out-outline" size={24} color={COLORS.text} />
    </TouchableOpacity>
  )
}

export default SignOutButton