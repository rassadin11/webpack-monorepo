import App from "@/components/App";
import { Shop } from "@/pages/shop";
import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import UserCard from "@packages/shared/src/components/UserCard";

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: '/main',
                element: <Suspense fallback={"loading..."}><Shop /></Suspense>
            },
            {
                path: '/second',
                element: <div>
                    <UserCard username="shop user" />
                </div>
            }
        ]
    },
]

export const router = createBrowserRouter(routes);
export default routes