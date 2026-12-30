import { Receipt, DoorOpen } from "lucide-react"
import { NavLink } from "react-router"
import { ExitPopover } from "./ExitPopover"
import { useState } from "react"

const navigationItems = [
    {
        label: "Contas",
        path: "/bills",
        icon: Receipt,
    },

    {
        label: "Sair",
        path: "/login",
        icon: DoorOpen,
        popover: ExitPopover
    }
]


export function SideBar() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-[#232326] pt-7 p-4 md:flex">
            <nav className="flex flex-1 flex-col">
                {navigationItems.map((item) => {
                    const Popover = item.popover
                    return ( 
                        <div key={item.path} className={`relative ${item.path === "/login" ? "mt-auto" : ""}`}>
                            {Popover ? (
                                <button 
                                onClick={() => setIsOpen(true)}
                                className={`flex items-center w-full gap-3 rounded-lg px-3 py-2 hover:bg-[#2E2E32] duration-300 cursor-pointer ${isOpen ? "text-[#C9A24B] bg-[#2E2E32]" : "text-[#9A9AA0]"}`}>
                                    <item.icon size={20}/>
                                    <span>{item.label}</span>
                                </button>
                            ) : (
                                <NavLink
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-2 ${
                                    isActive && !isOpen
                                        ? "bg-[#2E2E32] text-[#C9A24B]"
                                        : "text-[#9A9AA0] hover:bg-[#2E2E32] duration-300"
                                    } ${item.path === "/login" ? "mt-auto" : ""}`
                                }
                                >
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                </NavLink>
                            )}

                            {Popover && (
                                <Popover isOpen={isOpen} setIsOpen={setIsOpen}/>
                            )}
                            
                        </div>
                    )
                    })}
            </nav>
        </aside>
    )
}