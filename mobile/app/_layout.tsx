import { Slot } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import SafeScreen from "../components/SafeScreen";
import { ClerkProvider, useAuth } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useNetworkActivityDevTools } from '@rozenite/network-activity-plugin';
import { useEffect } from 'react';

const queryClient = new QueryClient()


export default function RootLayout() {
  useNetworkActivityDevTools();


  return (
    <ClerkProvider publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!} tokenCache={tokenCache}>
      <QueryClientProvider client={queryClient}>
        <SafeScreen >
         <Slot />
        </SafeScreen>
      </QueryClientProvider>
    </ClerkProvider>
  );
}
