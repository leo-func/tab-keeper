import { Outlet } from "react-router";
import { SideBar } from "../../shared/components/SideBar";
import { MobileNavigation } from "../../shared/components/MobileNavigation";

export function MainLayout() {
    return (
        <div className="flex h-dvh overflow-hidden bg-[#1C1C1E]">
            <SideBar/>
            <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
                <Outlet/>
            </main>
            <MobileNavigation/>
        </div>
    )
}