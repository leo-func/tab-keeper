import { createBrowserRouter } from "react-router-dom"
import { MainLayout } from "../layouts/MainLayout"
import { LoginView } from "../../features/auth/view/LoginView"
import { useLoginViewModel } from "../../features/auth/viewmodel/login.viewmodel"
import { BillsView } from "../../features/bills/view/BillsView"
import { useBillsViewModel } from "../../features/bills/viewmodel/bills.viewmodel"
import { BillProductsView } from "../../features/bill-products/view/BillProductView"
import { useBillProductViewModel } from "../../features/bill-products/viewmodel/billProduct.viewmodel"
import { HistoryView } from "../../features/history/view/HistoryView"
import { useHistoryViewModel } from "../../features/history/viewmodel/history.viewmodel"

function LoginPage(){
    const viewmodel = useLoginViewModel()

    return <LoginView {...viewmodel}/>

}

function BillPage() {
    const viewmodel = useBillsViewModel()

    return <BillsView {...viewmodel}/>
}

function BillProductPage() {
    const viewmodel = useBillProductViewModel()
    
    return <BillProductsView {...viewmodel}/>
}

function HistoryPage() {
    const viewmodel = useHistoryViewModel()

    return <HistoryView {...viewmodel}/>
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
                path: "/bills",
                element: <BillPage/>
            },
            {
                path: "/bills/:id",
                element: <BillProductPage/>
            },
            {
                path: "/bills/:id/history",
                element: <HistoryPage/>
            }

        ]
    }
])