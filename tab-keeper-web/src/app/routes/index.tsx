import { createBrowserRouter } from "react-router-dom"
import { MainLayout } from "../layouts/MainLayout"
import { LoginView } from "../../features/auth/view/LoginView"
import { useLoginViewModel } from "../../features/auth/viewmodel/login.viewmodel"

function LoginPage(){
    const viewmodel = useLoginViewModel()

    return <LoginView {...viewmodel}/>

}

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <LoginPage/>
    },

    {
        element: <MainLayout/>,
        children: [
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