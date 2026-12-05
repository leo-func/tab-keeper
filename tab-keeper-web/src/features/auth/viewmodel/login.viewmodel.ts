import { useState } from "react";

export function useLoginViewModel(){
    const [code, setCode] = useState(["", "", "", ""])

    function handleCodeChange(index: number, value: string){
        setCode((currentCode) => {
            const newCode = [...currentCode]

            newCode[index] = value

            return newCode
        })

        console.log(code)
    }

    return {
        code,
        handleCodeChange
    }
}