// ahmed111@!#$(
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Footer from "./components/Footer";
import { Routes, Route } from "react-router";

import { useState } from "react";
import { pages } from "./pages";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import Products from "./components/Products";
import Home from "./components/Home";
import About from "./components/About";
import Posts from "./components/Posts";
import Contactus from "./components/Contactus";
import Settings from "./components/Settings";
import { getProductsCount } from "./api/getProductsCount";
// import Products from "./components/Products";
function App() {
  // const [activePage, setActivePage] = useState("Home");

  // let currentPage = pages.find((page) => page.id === activePage);
  // const Page = currentPage.component;

  const { i18n } = useTranslation();
 

  

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n.language, i18n]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header></Header>
      <div className="flex flex-1">
        <Sidebar
          links={pages}
          
          // setActiveLink={setActivePage}
          // activeLink={activePage}
        ></Sidebar>
         
            
          



        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/contactus" element={<Contactus />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        {/* {<Page />}  */}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
