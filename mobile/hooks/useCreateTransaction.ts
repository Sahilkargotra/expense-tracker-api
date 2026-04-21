import { useMutation } from "@tanstack/react-query"
import { use } from "react"
import { API_URL } from '../config/api';


export const useCreateTransaction = () => {
    return useMutation({
        mutationFn: async ({userId, title, amount, category}: {userId: string, title: string, amount: number, category: string}) => {
            const response = await fetch(`${API_URL}/api/transactions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({user_id: userId, title, amount, category}),
            })
            if(!response.ok) {
                throw new Error('Network response was not ok')
            }
            return response.json();
        }
    })
}