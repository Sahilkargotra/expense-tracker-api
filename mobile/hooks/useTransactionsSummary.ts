import { useQuery } from "@tanstack/react-query"
import { API_URL } from '../config/api'


export const useTransactionsSummary = ({userId}: {userId: string}) => {
   return useQuery({
    queryKey: ['transactionsSummary', userId],
    queryFn: async () => {
      console.log('Fetching transactions summary for userId:', userId)
      console.log('API_URL:', API_URL)

      const url = `${API_URL}/api/transactions/summary/${userId}`
      console.log('Fetching from:', url)

      const response  = await fetch(url)

      console.log('Response status:', response.status)
      console.log('Response ok:', response.ok)

      if(!response.ok) {
        console.error('Network response was not ok:', response.status, response.statusText)
        throw new Error(`Network response was not ok: ${response.status}`)
      }

      const data = await response.json()
      console.log('Transactions summary data:', data)
      return data
    },
    enabled: !!userId,
  })
}