import { useMutation } from "@tanstack/react-query";
import { API_URL } from '../config/api';


export const useDeleteTransaction = () => {
    return useMutation({
        mutationFn: async ({transactionId}: {transactionId: string}) => {
            const response = await fetch(`${API_URL}/api/transactions/${transactionId}`, {
                method: 'DELETE',
            })
            if(!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json();
        }
    })
}