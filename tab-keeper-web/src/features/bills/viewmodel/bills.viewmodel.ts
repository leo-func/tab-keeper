import { useEffect, useRef, useState } from "react";
import { BillsRepository } from "../repositories/bill.repository";
import type { Bill } from "../model/Bill";
import { useNavigate } from "react-router-dom";

const billsRepository = new BillsRepository()

export function useBillsViewModel() {
    const [bills, setBills] = useState<Bill[]>([]);
    const [initialLoading, setInitialLoading] = useState(true)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const pageRef = useRef(1)
    const hasMore = useRef(true)
    const isLoading = useRef(false);

    const navigate = useNavigate()


    async function getBills() {
        if (!hasMore.current || isLoading.current) return

        try {
            isLoading.current = true;
            setLoading(true)
            setError(null)
            
            const data = await billsRepository.getBills(pageRef.current)

            setBills((currentBills) => [...currentBills, ...data]);

            if(data.length === 0) {
                hasMore.current = false
                return
            } 

            pageRef.current += 1

        } catch (error) {
            setError(error.message)
        } finally {
            isLoading.current = false
            setLoading(false)
            setInitialLoading(false)
        }
    }

    function goToBillProducts(bill: Bill) {
        navigate(`/bills/${bill.id}`, {
            state: {
                name: bill.name,
                total: bill.total,
                paidInAdvance: bill.prepaid_amount
            },
            replace: true
        })    
    }
    
    useEffect(() => {
        getBills()
    }, [])

    return {
        bills,
        initialLoading,
        loading,
        error,
        getBills,
        hasMore,
        goToBillProducts
    }
}