import { supabase } from "../../../infrastructure/supabase/client";
import type { BillProduct } from "../model/billProduct.model";

export class BillProductRepository {
    async getBillProducts(billId: string, page: number): Promise<BillProduct[]>  {
        const {data, error} = await supabase.rpc('get_bill_products', {
            b_id: billId,
            page: page
        })

        console.log(data)

        if (error) { throw error }
        
        return data.map((item: BillProduct) => ({
            name: item.name,
            amount: item.amount,
            total_price: item.total_price
        }));
    }
}