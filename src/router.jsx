import { createBrowserRouter, Outlet } from "react-router-dom";
import RootLayout from "./pages/RootLayout";
import Dashboard from "./pages/Dashboard";
import ItemsLayout from "./pages/ItemsLayout";
import ListItems from "./pages/ListItems";
import DetailedItem from "./pages/DetailedItem";
import ItemForm from "./pages/ItemForm";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Dashboard />
            },
            {
                path: "items",
                element: <ItemsLayout />,
                children: [
                    {
                        index: true,
                        element: <ListItems />
                    },
                    {
                        path: "new",
                        element: <ItemForm />
                    },
                    {
                        path: ":id",
                        element: <DetailedItem />
                    },
                    {
                        path: ":id/edit",
                        element: <ItemForm />
                    }
                ]
            }
        ]

    }
])

export default router