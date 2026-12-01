import { createBrowserRouter } from "react-router-dom"
import { MainLayout } from "../layouts/MainLayout"

export const router = createBrowserRouter([
    {
        element: <MainLayout/>,
        children: [
            {
                path: "/",
                element: <h1>Bills</h1>
            },
            {
                path: "/bills/:id",
                element: <h1>Bill products</h1>
            },
            {
                path: "/history",
                element: <h1>History</h1>
            }

        ]
    }
])