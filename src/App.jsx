

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Footer from "./components/Footer";
import "./components/Card.css";
import { House, Trash } from "lucide-react";

import { useState } from "react";
import { pages } from "./pages";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import Posts from "./components/Posts";

function App() {
  const [activePage, setActivePage] = useState("Home");

  let currentPage = pages.find((page) => page.id === activePage);
  const Page = currentPage.component;

  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n.language]);

  return (
    <div className="app">
      <Posts/>
      {/* <p className="text-black bg-white dark:text-white dark:bg-black"> this is test</p> */}

      
      {/* <Header></Header>
      <div className="layout">
        <Sidebar
          links={pages}
          setActiveLink={setActivePage}
          activeLink={activePage}
        ></Sidebar>

        {<Page {...currentPage.props} />}
      </div>
      <Footer></Footer> */}
    </div>
  );
}

export default App;
