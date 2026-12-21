import { Skeleton } from "../../../shared/components/Skeleton";

export function HistorySkeleton() {

    


    return (
        <div className="flex flex-col gap-2 min-h-0 h-dvh overflow-hidden">
            <Skeleton className="h-3 w-20 shrink-0"/>

            {Array.from({length: 3}).map((_, index) => (
                <div className="flex w-full rounded-sm bg-[#2A2A2D] p-4">
                    <div className="flex flex-row gap-4">
                        <Skeleton className="h-10 w-10"/>
                        <div className="flex flex-col justify-between">
                            <Skeleton className="h-4 w-50"/>
                            <Skeleton className="h-4 w-10"/>
                        </div>
                    </div>
                </div>
            ))}

            <Skeleton className="h-3 w-20 shrink-0"/>

            {Array.from({length: 5}).map((_, index) => (
                <div className="flex w-full rounded-sm bg-[#2A2A2D] p-4">
                    <div className="flex flex-row gap-4">
                        <Skeleton className="h-10 w-10"/>
                        <div className="flex flex-col justify-between">
                            <Skeleton className="h-4 w-50"/>
                            <Skeleton className="h-4 w-10"/>
                        </div>
                    </div>
                </div>
            ))}
            
            <Skeleton className="h-3 w-20 shrink-0"/>

            {Array.from({length: 8}).map((_, index) => (
                <div className="flex w-full rounded-sm bg-[#2A2A2D] p-4">
                    <div className="flex flex-row gap-4">
                        <Skeleton className="h-10 w-10"/>
                        <div className="flex flex-col justify-between">
                            <Skeleton className="h-4 w-50"/>
                            <Skeleton className="h-4 w-10"/>
                        </div>
                    </div>
                </div>
            ))}

        </div>
    )
}