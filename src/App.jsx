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
  const [error, setError] = useState(null);
const [loading,setLoading]=useState(true);
  const { i18n } = useTranslation();
  const URL = import.meta.env.VITE_SUPABASE_URL;
  const P_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  // console.log(products);
  useEffect(() => {
    async function getProducts() {
      const requestBody = {
        method: "GET",
        headers: {
          apikey: P_KEY,
        },
      };
      try {
        const response = await fetch(`${URL}/products`, requestBody);
        // const response = "hello"
        const PRODUCTS = await response.json();
        console.log(PRODUCTS);
        setProducts(PRODUCTS);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false)
      }}
    
    getProducts();
  }, []);
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n.language, i18n]);

  // if (error) return <p className="ps-2 text-red-500">{error}</p>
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
        {loading && <p>is loading</p>}
        {error ? (
          <p className="ps-2 text-red-500">{error}</p>
        ) : (
          <Products products={products}></Products>
        )}

        {/* {<Page {...currentPage.props} />} */}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
