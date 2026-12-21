import { ArrowLeft, Box, Plus, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { useHistoryViewModel } from "../viewmodel/history.viewmodel";
import { HistorySkeleton } from "../components/HistorySkeleton";


export function HistoryView({
    groupedByDate,
    loading,
    error,
} : ReturnType<typeof useHistoryViewModel>) {
    const navigate = useNavigate()

    return (
        <main className="flex flex-col h-dvh p-6 pb-24 md:pb-4">
            <section className="flex flex-col min-h-0 gap-6">
                <header className="flex flex-col gap-6">
                    <button className="flex items-center gap-2 text-sm font-semibold text-[#9A9AA0] cursor-pointer" onClick={() => navigate(-1)}>
                        <ArrowLeft size={16}/>
                        Voltar
                    </button>

                    <h1 className="text-2xl font-bold text-white">Histórico</h1>
                </header>

                {loading ? (
                    <HistorySkeleton/>
                ) : (
                    <ul className="min-h-0 flex-1 overflow-y-auto space-y-6">
                        {Object.entries(groupedByDate).map(([date, items]) => (
                            <div className="flex flex-col gap-2" key={date}>
                                <h2 className="text-xs text-[#9A9AA0]">{date}</h2>

                                {items.map((item, index)=> {
                                    const icon = item.type === 'product_added' ? <Box size={24} color="#C9A24B"/> : <Wallet size={24} color="#C9A24B"/>
                                    
                                    return (
                                        <div key={index} className="flex w-full justify-between items-center p-4 rounded-md bg-[#2A2A2D]">
                                            <div className="flex flex-row gap-4 items-center">
                                                <div className="bg-[#232326] p-1 rounded-md">
                                                    {icon}
                                                </div>
                                                
                                                {item.type === 'product_added' ? (
                                                    <div>
                                                        <h3 className="font-bold text-white text-sm">{item.product_name}</h3>
                                                        <p className="text-xs text-[#9A9AA0]">{new Date(item.created_at).toLocaleString("pt-br", {hour: "2-digit", minute: "2-digit"})}</p>
                                                    </div>
                                                ) : (
                                                    <div>
                                                        <h3 className="font-bold text-white text-sm">Pagamento feito</h3>
                                                        <p className="text-xs text-[#9A9AA0]">{new Date(item.created_at).toLocaleString("pt-br", {hour: "2-digit", minute: "2-digit"})}</p>          
                                                    </div>
                                                )}

                                            </div>
                                            
                                            <p className="font-bold text-[#C9A24B]">{item.type === 'product_added' ? '+' : '+R$ '}{item.amount}</p>
                                        </div>
                                    )})}
                            </div> 
                        ))}                    
                    </ul>
            )}
            </section>
        </main>
    )
}