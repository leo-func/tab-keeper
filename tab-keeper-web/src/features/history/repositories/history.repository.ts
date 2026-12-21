import { supabase } from "../../../infrastructure/supabase/client";
import type { History } from "../model/history.model";

export class HistoryRepository {
    async getHistory(billId: string | undefined) : Promise<History[]> {
        const { data, error } = await supabase.rpc("get_history", {
            p_bill_id: billId
        })

        if (error) throw error

        return data ?? []
    }
    
}