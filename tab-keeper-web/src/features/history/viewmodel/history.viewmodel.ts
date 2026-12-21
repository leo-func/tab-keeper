import { useEffect, useState } from "react";
import type { History } from "../model/history.model";
import { HistoryRepository } from "../repositories/history.repository";
import { useParams } from "react-router-dom";

const historyRepository = new HistoryRepository() 

export function useHistoryViewModel() {
    const [history, setHistory] = useState<History[] | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<Error | null>(null)
    const groupedByDate: Record<string, History[]> = history ? groupHistoryByDate(history) : {}

    const { id } = useParams()
    

    useEffect(() => {
        handleHistory(id)
    }, [id])

    async function handleHistory(billId: string | undefined) {
        if (!billId) return
        
        try {
            setError(null)
            setLoading(true)
            const data = await historyRepository.getHistory(billId)
            setHistory(data)
        } catch (exception) {
            setError(exception.message)
        } finally {
            setLoading(false)
        }
    }

    function groupHistoryByDate(history: History[]) : Record<string, History[]> {
        const groups: Record<string, History[]> = {}

        for (const item of history) {
            const date = new Date(item.created_at)

            const dateKey = [
                date.getDate(),
                date.getMonth() + 1,
                date.getFullYear()
            ].join("/")

            if(!groups[dateKey]) {
                groups[dateKey] = []
            }

            groups[dateKey].push(item)
        }
        return groups
    }

    return {
        groupedByDate,
        loading,
        error,
    }
}