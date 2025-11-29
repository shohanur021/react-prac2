
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './layout/MainLayout';
import Hero from './component/Hero';
import Member from './component/Member';
import CompleteDashborad from './component/CompleteDashborad';
import Blog from "./component/Blog";
import Contact from "./component/Contact"

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Hero/>
      },
      {
        path: "/member",
        element: <Member/>
      },
      {
        path: "/dashboard",
        element: <CompleteDashborad/>
      },
      {
        path: "/blog",
        element: <Blog/>
      },
      {
        path: "/contact",
        element: <Contact/>
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
)
