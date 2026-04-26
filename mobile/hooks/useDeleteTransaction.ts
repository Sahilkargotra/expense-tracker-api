import { useMutation } from "@tanstack/react-query";
import { API_URL } from '../config/api';


export const useDeleteTransaction = () => {
    return useMutation({
        mutationFn: async ({transactionId}: {transactionId: string}) => {
            console.log('Deleting transaction:', transactionId)

            const response = await fetch(`${API_URL}/api/transactions/${transactionId}`, {
                method: 'DELETE',
            })

            console.log('Delete response status:', response.status)
            console.log('Delete response ok:', response.ok)

            if(!response.ok) {
                const errorText = await response.text()
                console.error('Error deleting transaction:', errorText)
                throw new Error(`Failed to delete transaction: ${response.status} ${response.statusText}`)
            }
            return response.json();
        }
    })
}