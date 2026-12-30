type ExitPopoverProps = {
    isOpen: boolean,
    setIsOpen: (value: boolean) => void
}

export function ExitPopover({isOpen, setIsOpen} : ExitPopoverProps) {
    return (
        <div className="relative">
            {isOpen && (
                <div className="
                absolute bottom-full 
                mb-20 left-1/2 -translate-x-3/4 md:-translate-x-1/2 md:mb-15
                rounded-md 
                bg-[#34343A] 
                p-4
                after:absolute after:left-3/4 after:top-full md:after:left-1/10 
                after:-translate-x-1/2 after:-translate-y-1/2
                after:rotate-45 after:bg-[#34343A]
                after:size-3
                "
                >
                    <div className="flex flex-col gap-4">
                        <p className="text-white font-bold">Deseja sair?</p>

                        <div className="flex gap-2">
                            <button className="text-white font-semibold rounded-md p-2 w-24 bg-[#232326] cursor-pointer" onClick={() => setIsOpen(false)}>
                                Cancelar
                            </button>

                            <button className="font-semibold rounded-md p-2 w-24 bg-[#C9A24B] cursor-pointer" onClick={() => setIsOpen(false)}>
                                Sair
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}