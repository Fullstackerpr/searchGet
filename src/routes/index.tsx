import { useRoutes } from "react-router-dom";
import Create from "../pages/create";
import View from "../pages/view";
import Layout from "../pages/layout";

export const AppRouter = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Create /> },
        { path: "/view", element: <View /> },
      ],
    },
  ]);
  return routes;
};
