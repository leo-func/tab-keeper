import { createBrowserRouter } from "react-router-dom"
import { MainLayout } from "../layouts/MainLayout"

export const router = createBrowserRouter([
    {
        element: <MainLayout/>,
        children: [
            {
                path: "/",
            },
            {
                path: "/bills/",
            },
            {
                path: "/bills/:id",
                element: <h1>Produtos da conta</h1>
            },
            {
                path: "/history",
                element: <h1>History</h1>
            }

        ]
    }
])