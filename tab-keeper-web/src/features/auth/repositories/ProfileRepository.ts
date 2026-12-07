import { supabase } from "../../../infrastructure/supabase/client";
import type { Profile } from "../model/Profile";

export class ProfileRepository {
    async connectProfileCode(code: string): Promise<Profile | null> {
        const { data, error } = await supabase.rpc("connect_profile_by_code", 
            { code }
        )

        if (error) throw error

        if (!data?.length) return null

        const profile = data[0]

        return {
            id: profile.id,
            name: profile.name,
            createdAt: profile.created_at,
            role: profile.role,
        };
    }
}