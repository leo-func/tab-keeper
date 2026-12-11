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

export function MobileNavigation() {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-gray-200 bg-[#232326] p-2 md:hidden"
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-xs transition-colors ${
                isActive
                  ? "bg-[#2E2E32] text-[#C9A24B]"
                  : "text-gray-500"
              }`
            }
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}