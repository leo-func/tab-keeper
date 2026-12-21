import { useEffect, useRef, useState } from "react";
import type { BillProduct } from "../model/billProduct.model";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { BillProductRepository } from "../repositories/billProduct.repository";
import { useBillsViewModel } from "../../bills/viewmodel/bills.viewmodel";
import { BillsRepository } from "../../bills/repositories/bill.repository";


const billProductRepository = new BillProductRepository()
const billsRepository = new BillsRepository()

export function useBillProductViewModel() {
    const [billProducts, setBillProducts] = useState<BillProduct[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const [hasMore, setHasMore] = useState(true);

    const loadingRef = useRef(false);
    const pageRef = useRef(1);

    const { id } = useParams();
    const { state } = useLocation()
    const navigate = useNavigate()
    

    useEffect(() => {
        if (!id) return;

        setBillProducts([]);
        setHasMore(true);
        setError(null);
        console.log(id)
        pageRef.current = 1;

        HandleBillProducts();
    }, [id]);

    async function HandleBillProducts() {
        if (!id || loadingRef.current || !hasMore) return;

        loadingRef.current = true;

        try {
            setLoading(true);
            setError(null);

            const data = await billProductRepository.getBillProducts(id, pageRef.current);

            setBillProducts(prev => [...prev, ...data]);

            if (data.length < 10) {
                setHasMore(false);
            }

            pageRef.current += 1;

        } catch (exception) {
            setError(
                exception instanceof Error
                    ? exception
                    : new Error("Erro ao carregar produtos")
            );
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    }

    return {
        billProducts,
        loading,
        error,
        hasMore,
        HandleBillProducts,
        state,
        id
    };
}