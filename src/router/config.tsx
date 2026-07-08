import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Dimensions from "../pages/dimensions/page";
import DimensionDetail from "../pages/dimensions/detail/page";
import Prices from "../pages/prices/page";
import Products from "../pages/products/page";
import About from "../pages/about/page";
import Contact from "../pages/contact/page";
import Calculator from "../pages/calculator/page";
import Mockup from "../pages/mockup/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/ebatlar",
    element: <Dimensions />,
  },
  {
    path: "/ebatlar/:type",
    element: <DimensionDetail />,
  },
  {
    path: "/fiyatlar/:material",
    element: <Prices />,
  },
  {
    path: "/urunler",
    element: <Products />,
  },
  {
    path: "/urunler/:type",
    element: <Products />,
  },
  {
    path: "/hakkimizda",
    element: <About />,
  },
  {
    path: "/iletisim",
    element: <Contact />,
  },
  {
    path: "/hesaplama",
    element: <Calculator />,
  },
  {
    path: "/mockup",
    element: <Mockup />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;