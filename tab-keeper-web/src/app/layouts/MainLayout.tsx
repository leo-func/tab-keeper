import { Outlet } from "react-router";
import { SideBar } from "../../shared/components/SideBar";
import { MobileNavigation } from "../../shared/components/MobileNavigation";

export function MainLayout() {
    return (
        <div className="min-h-screen">
            <SideBar/>
            <main className="flex-1">
                <Outlet/>
            </main>
            <MobileNavigation/>
        </div>
    )
}