
import { ArrowLeft, HistoryIcon } from "lucide-react";
import { useBillProductViewModel } from "../viewmodel/billProduct.viewmodel";
import { formatPrice } from "../../../shared/utils/formatPrice";
import { Navigate, useNavigate } from "react-router-dom";
import { BillProductsSkeleton } from "../components/BillProductsSkeleton";

export function BillProductsView({
    billProducts,
    loading,
    error,
    hasMore,
    HandleBillProducts,
    state,
    id
} : ReturnType<typeof useBillProductViewModel>) {

    const navigate = useNavigate()

    return (
        <main className="flex flex-col h-dvh p-6 pb-24 md:pb-4">
            <section className="flex min-h-0 flex-1 flex-col gap-6">
                <div className="flex justify-between items-center">
                    <button className="flex items-center gap-2 text-sm font-semibold text-[#9A9AA0] cursor-pointer" onClick={() => navigate("/bills")}>
                        <ArrowLeft size={16}/>
                        Contas
                    </button>

                    <button className="flex rounded-lg items-center gap-2 font-semibold p-2 bg-[#2E2E32] cursor-pointer" onClick={() => navigate(`/bills/${id}/history`)}>
                        <HistoryIcon color="#C9A24B" size={16}/>
                        <span className="text-white text-sm">Histórico</span>
                    </button>
                </div>

                <h1 className="text-2xl font-bold text-white">
                    Conta {state.name}
                </h1>
                
                {loading ? (
                    <BillProductsSkeleton/>
                ) : (
                    <ul className="min-h-0 flex-1 space-y-4 overflow-y-auto">
                        {billProducts.map((item, index) => (
                        <li
                            key={index}
                            className="rounded-lg bg-[#2E2E32] p-4 text-white"
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2>{item.name}</h2>
                                    <p className="text-sm text-[#9A9AA0]">{item.amount} unidades</p>
                                </div>

                                <p className="font-bold whitespace-nowrap text-sm">R$ {formatPrice(item.total_price)}</p>
                            </div>
                            
                        </li>
                        ))}
                    </ul>
                )}

                <footer className="flex shrink-0 items-center justify-between rounded-lg p-4 text-[#C9A24B] bg-[#232326]">
                    <h2 className="whitespace-nowrap text-sm text-[#9A9AA0]">Total</h2>
                    <div className="text-right text-sm text-[#]">
                        <p className="font-bold whitespace-nowrap text-lg">R$ {formatPrice(state.total)}</p>
                        <p className="text-xs text-[#FF0000]">{state.paidInAdvance ? "- R$ " + formatPrice(state.paidInAdvance) : null}</p>
                    </div>

                </footer>

                {hasMore && !loading && (
                    <button
                    onClick={HandleBillProducts}
                    className="mt-4 rounded-lg bg-[#C9A24B] px-4 py-2 text-black"
                    >
                    Carregar mais
                    </button>
                )}
            </section>
        </main>
  );
}
