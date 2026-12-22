import { Skeleton } from "../../../shared/components/Skeleton";

export function BillsSkeleton() {
    return (
        <div className="flex flex-col gap-4 overflow-hidden">
            {Array.from({length: 10}).map((_, index) => (
                <Skeleton className="h-22 w-full shrink-0"/> 
            ))}
        </div>
    )
}