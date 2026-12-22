import { useBillsViewModel } from "../viewmodel/bills.viewmodel";
import { formatDate } from "../../../shared/utils/formatDate";
import { formatPrice } from "../../../shared/utils/formatPrice";
import { useEffect, useRef } from "react";
import { BillsSkeleton } from "../components/BillsSkeleton";
import { ChevronRight, LoaderCircle } from "lucide-react";

export function BillsView({
  bills,
  loading,
  initialLoading,
  error,
  getBills,
  hasMore,
  goToBillProducts
} : ReturnType<typeof useBillsViewModel>) {

  const observerTarget = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = observerTarget.current

    if (!target || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if(entry.isIntersecting) {
          observer.disconnect()
          getBills()
        }
      },
      {
        rootMargin: "150px"
      }
    )

    observer.observe(target)

    return() => observer.disconnect()
  }, [loading, hasMore])

  

  if (error) {
    return <p>Erro: {error}</p>;
  }

  return (
    <main className="flex flex-col h-dvh p-6 pb-24 md:pb-4" >
      <section className="flex min-h-0 flex-1 flex-col gap-6">
        <h1 className="mb-4 text-2xl font-bold text-white">Minhas contas</h1>  

        {initialLoading ? (
          <BillsSkeleton/>
        ) : (
            <ul className="min-h-0 flex-1 space-y-4 overflow-y-auto">
              {bills.map((item) => (
                <li key={item.id}>
                  <button className="group flex flex-row w-full items-center gap-4 bg-[#2E2E32] hover:bg-[#3A3A3F] duration-500 rounded-sm p-4 text-left" onClick={() => goToBillProducts(item)}>

                      <div className="flex flex-col w-full justify-between">
                        <h2 className="font-bold text-white">{item.name}</h2>
                        <p className=" text-sm text-[#9A9AA0]">Criado em: <span className="text-[#C9A24B]">{formatDate(item.created_at)}</span></p>
                        <p className="text-sm text-[#9A9AA0]">Atualizado em: <span className="text-[#C9A24B]">{formatDate(item.updated_at)}</span></p>
                      </div>

                      <div className="flex flex-col text-right justify-center">
                        <h2 className="text-xs text-[#9A9AA0]">Total</h2>
                        <p className="font-bold whitespace-nowrap text-sm text-[#C9A24B]">R$ {formatPrice(item.total)}</p>
                        <p className="font-semibold whitespace-nowrap text-xs text-[#FF0000]">{item.prepaid_amount ? "- R$ " + formatPrice(item.prepaid_amount) : null}</p>
                      </div>

                      <ChevronRight className="text-[#9A9AA0] group-hover:text-[#ffff] group-hover:scale-115 duration-500"/>
                  </button>
                </li>
              ))}

              {hasMore.current &&
                <div className="flex justify-center" ref={observerTarget}>
                  <LoaderCircle color="#C9A24B" className="animate-spin"/>
                </div>
              }
            </ul>
        )}
      </section>


    </main>
  );
}
