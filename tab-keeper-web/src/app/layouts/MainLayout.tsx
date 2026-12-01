import { Outlet } from "react-router";

export function MainLayout() {
    return (
        <div className="min-h-screen">
            <main>
                <Outlet/>
            </main>
        </div>
    )
}