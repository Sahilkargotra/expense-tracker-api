import { useUser } from '@clerk/expo'
import { Text, View, Image, TouchableOpacity, FlatList, RefreshControl } from 'react-native'
import { styles } from '@/assets/styles/home.styles.js'
import { Ionicons } from '@expo/vector-icons'
import SignOutButton from '@/components/SignOutButton'
import { BalanceCard } from '@/components/BalanceCard'
import { useTransactionsSummary } from '@/hooks/useTransactionsSummary'
import { useAllTransactions } from '@/hooks/useAllTransactions'
import { TransactionItem } from '@/components/TransactionItem'
import NoTransactionsFound from '@/components/NoTransactionsFound'
import { use, useState } from 'react'
import { useRouter } from 'expo-router'
import { useDeleteTransaction } from '@/hooks/useDeleteTransaction'

export default function Page() {
  const [refreshing, setRefreshing] = useState(false);
  const { user, isLoaded } = useUser()
  const router = useRouter();
  const deleteTransaction =  useDeleteTransaction();

  const handleDelete = (id) => {
    deleteTransaction.mutate({transactionId: id}, {
      onSuccess: () => {
        refetch();
      },
      onError: (error) => {
        console.error("Error deleting transaction:", error);
      }
    })
  }
  const {data: summary} = useTransactionsSummary({userId: user?.id as string})
  const {data: transactions, refetch} = useAllTransactions({userId: user?.id as string})

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }

  if (!isLoaded) {
    return null
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={require('@/assets/images/logo.png')} style={styles.headerLogo} resizeMode="contain" />
            <View>
            <Text style={styles.welcomeText}>Welcome,</Text>
            <Text style={styles.usernameText}>{user?.emailAddresses?.[0]?.emailAddress.split("@")[0]}</Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.addButton} onPress={() => router.push("/create")}>
              <Ionicons name= "add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
            <SignOutButton />
          </View>
        </View>
      </View>
     <BalanceCard summary={summary} />

     <View style = {styles.transactionsHeaderContainer}>
      <Text style={styles.sectionTitle}>Recent Transactions</Text>
     </View>
     <FlatList 
     style = {styles.transactionsList}
     data = { transactions ||[]}
     keyExtractor={(item) => item.id}
     renderItem={({item}) => {
        return <TransactionItem item = {item} onDelete = {handleDelete} />
     }}
      ListEmptyComponent={ <NoTransactionsFound />}
      showsVerticalScrollIndicator={false}
      refreshControl={ <RefreshControl refreshing = {refreshing} onRefresh={onRefresh} />}
/> 
    </View>
  )
}
