import { Receipt, DoorOpen } from "lucide-react"
import { NavLink } from "react-router"
import { ExitPopover } from "./ExitPopover";
import { useState } from "react";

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

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-gray-200 bg-[#232326] p-2 md:hidden"
    >

      {navigationItems.map((item) => {
        const Icon = item.icon;
        const Popover = item.popover

        return (
          <div className="relative flex-1">
            {Popover ? (
              <button 
              onClick={() => setIsOpen(true)}
              className={`flex w-full flex-col items-center gap-1 rounded-lg py-2 text-xs transition-colors ${
              isOpen
                ? "bg-[#2E2E32] text-[#C9A24B]"
                : "text-gray-500"
              }`}
              >
                <Icon size={20}/>
                <span>{item.label}</span>
              </button>
            ) : (

            
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-1 rounded-lg py-2 text-xs transition-colors ${
                  isActive && !isOpen
                    ? "bg-[#2E2E32] text-[#C9A24B]"
                    : "text-gray-500"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
            )}
            {Popover && (
              <Popover isOpen={isOpen} setIsOpen={setIsOpen}/>
            )}
          </div>
        );
      })}
    </nav>
  );
}