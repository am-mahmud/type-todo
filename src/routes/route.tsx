import { createBrowserRouter } from "react-router";
import { MainLayout } from "../layout/MainLayout";
import Todo from "../pages/Todo";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <Todo></Todo>
      }
    ]
  },
]);