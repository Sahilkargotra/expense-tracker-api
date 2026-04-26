import { useMutation } from "@tanstack/react-query"
import { API_URL } from '../config/api';


export const useCreateTransaction = () => {
    return useMutation({
        mutationFn: async ({userId, title, amount, category}: {userId: string, title: string, amount: number, category: string}) => {
            console.log('Creating transaction:', {userId, title, amount, category})

            const response = await fetch(`${API_URL}/api/transactions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({user_id: userId, title, amount, category}),
            })

            console.log('Response status:', response.status)
            console.log('Response ok:', response.ok)

            if(!response.ok) {
                const errorText = await response.text()
                console.error('Error response:', errorText)
                throw new Error(`Failed to create transaction: ${response.status} ${response.statusText}`)
            }
            return response.json();
        }
    })
}