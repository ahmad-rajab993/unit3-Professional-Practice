// ahmed111@!#$(
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Footer from "./components/Footer";
import { House, Trash } from "lucide-react";

import { useState } from "react";
import { pages } from "./pages";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import Products from "./components/Products";
// import Posts from "./components/Posts";

function App() {
  const [activePage, setActivePage] = useState("Home");

  let currentPage = pages.find((page) => page.id === activePage);
  const Page = currentPage.component;
  const [products, setProducts] = useState([]);
  const { i18n } = useTranslation();
  const URL = "https://cfrqgzpqziegxsiygbcv.supabase.co/rest/v1/products";
  const P_KEY = "sb_publishable_02IJBEb4dVK6ogxrBgYNHg_KKfTyq3g";

  // console.log(products);
  useEffect(() => {
    async function getProducts() {
      const requestBody = {
        method: "GET",
        headers: {
          apikey: P_KEY,
        },
        
      };
      const response = await fetch(URL, requestBody);
      const PRODUCTS = await response.json();

      setProducts(PRODUCTS);
    }
    getProducts();
  }, []);
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n.language,i18n]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* <Posts/> */}
      {/* <p className="text-black bg-white dark:text-white dark:bg-black"> this is test</p> */}

      <Header></Header>
      <div className="flex flex-1">
        <Sidebar
          links={pages}
          setActiveLink={setActivePage}
          activeLink={activePage}
        ></Sidebar>

        <Products products={products}></Products>
        {/* {<Page {...currentPage.props} />} */}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
