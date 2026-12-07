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
        icon: DoorOpen
    }
]


export function SideBar() {
    return (
        <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-gray-200 bg-white p-4 md:flex">
            <h1>Tab Keeper</h1>

            <nav>
                {navigationItems.map((item) => (
                    <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                        isActive
                            ? "bg-gray-100 font-semibold text-gray-900"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                        }`
                    }
                    >
                        <item.icon size={20}/>
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}