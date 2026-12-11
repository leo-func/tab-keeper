import { supabase } from "../../../infrastructure/supabase/client";
import type { Bill } from "../model/Bill";

export class BillsRepository {
    async getBills(page: number) : Promise<Bill[]> {
        const { data, error } = await supabase.rpc("get_bills", {
            page
        })

        if(error) {
            throw error
        }

        return data ?? []
    }
}