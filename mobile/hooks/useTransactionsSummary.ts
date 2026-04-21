import { useQuery } from "@tanstack/react-query"
import { API_URL } from '../config/api';



export const useTransactionsSummary = ({userId}: {userId: string}) => {
   return useQuery({
    queryKey: ['transactionsSummary', userId],
    queryFn: async () => {
     const response  = await fetch(`${API_URL}/api/transactions/summary/${userId}`)
     if(!response.ok) {
        throw new Error('Network response was not ok')
     }
     return response.json();
    },
    enabled: !!userId,
  })
}
