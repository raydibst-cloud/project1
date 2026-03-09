import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import("./pages/Products"));
const Advantages = lazy(() => import("./pages/Advantages"));
const Club = lazy(() => import("./pages/Club"));
const Contact = lazy(() => import("./pages/Contact"));


export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                path: '/about',
                element: <About />
            },
            {
                path: '/product',
                element: <Products />
            },
            {
                path: '/advantage',
                element: <Advantages />
            },
            {
                path: '/club',
                element: <Club />
            },
            {
                path: '/contact',
                element: <Contact />
            }
        ]
    }
])