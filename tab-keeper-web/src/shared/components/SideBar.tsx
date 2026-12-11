import { Receipt, DoorOpen } from "lucide-react"
import { NavLink } from "react-router"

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
    }
]


export function SideBar() {
    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-[#232326] pt-7 p-4 md:flex">
            <nav className="flex flex-1 flex-col">
                {navigationItems.map((item) => (
                <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 ${
                    isActive
                        ? "bg-[#2E2E32] text-[#C9A24B]"
                        : "text-[#9A9AA0] hover:bg-[#2E2E32]"
                    } ${item.path === "/login" ? "mt-auto" : ""}`
                }
                >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                </NavLink>
                ))}
            </nav>
        </aside>
    )
}