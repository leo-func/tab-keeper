import { useState } from "react";
import { AuthRepository } from "../repositories/AuthRepository";
import { ProfileRepository } from "../repositories/ProfileRepository";
import type { Profile } from "../model/Profile";
import { useNavigate } from "react-router-dom";

const authRepository = new AuthRepository()
const profileRepository = new ProfileRepository()

export function useLoginViewModel(){
    const [code, setCode] = useState(["", "", "", ""])
    const [profile, setProfile]= useState<Profile | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>()

    const navigate = useNavigate()


    async function getProfile(code: string[]) {
        try {
            setIsLoading(true)
            setError(null)
            await authRepository.createSession()

            const profile = await profileRepository.connectProfileCode(code.join("").toLowerCase())

            if(!profile) {
                return
            }

            setProfile(profile)
            navigate("/bills")
            

        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }


    function handleCodeChange(index: number, value: string){
        setCode((currentCode) => {
            const newCode = [...currentCode]

            newCode[index] = value

            return newCode
        })
    }

    return {
        code,
        handleCodeChange,
        getProfile,
        profile,
        error,
        isLoading
    }
}