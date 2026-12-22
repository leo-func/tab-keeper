import { Skeleton } from "../../../shared/components/Skeleton";

export function BillProductsSkeleton() {
    return (
        <div className="flex flex-col gap-3 overflow-hidden">
            {Array.from({length: 10}).map((_, index) => (
                <div className="flex flex-col gap-4">
                    <Skeleton className="h-18 w-full"/>
                </div>
            ))}
        </div>
    )
}