export interface History {
    id: string;
    type: "product_added" | "payment";
    amount: number;
    created_at: string;
    paid_at: string,
    product_name: string | null;
}