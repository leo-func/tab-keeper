import type { useLoginViewModel } from "../viewmodel/login.viewmodel";

export function LoginView({
    code,
    handleCodeChange
} : ReturnType<typeof useLoginViewModel>) {
    return (
        <main className="flex min-h-dvh items-center justify-center bg-[#1C1C1E] px-4">
            <section className="flex w-full max-w-[420px] items-center justify-center bg-[#232326] rounded-md p-8">
                <div className="flex w-full flex-col gap-6 ">
                    <h1 className="text-2xl font-bold text-white">Entrar</h1>
                    <div className="flex justify-between gap-7">
                        {Array.from({length: 4}).map((_, index) => (
                            <input 
                            key={index}
                            type="password" 
                            maxLength={1} 
                            placeholder="●" 
                            className="min-h-12 max-w-12 rounded-md outline outline-[#C9A24B] placeholder:text-white/50 text-white text-center"
                            onChange={(event) => handleCodeChange(index, event.target.value)}
                            />
                        ))}
                    </div>
                    <button 
                    onClick={() => console.log(code.join(''))} 
                    className="w-full bg-[#C9A24B] p-3 rounded-md">CONFIRMAR</button>
                </div>
            </section>
        </main>
    )
}