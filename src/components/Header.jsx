import "./Header.css";
import { useTranslation } from "react-i18next";
import { Moon, Sun, Menu,X } from "lucide-react";
import { useEffect, useState } from "react";
export default function Header() {
  const { t, i18n } = useTranslation();
  const [dark, setDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      return savedTheme === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [sideBarIsOpened,setSideBarIsOpened]= useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <header className="header">
      {sideBarIsOpened ? <X className="md:hidden"/> : <Menu className="md:hidden"/>}
      <h1 className="header-logo">Brand</h1>

      <nav className="header-nav">
        <a href="">{t("home")}</a>
        <a href="">{t("about")}</a>
        <a href="">{t("contactus")}</a>
      </nav>
      <div className="header-buttons ">
        <div className="langueges">
          <select
            className="rounded border cursor-pointer  ps-2 me-2 "
            onChange={(event) => {
              i18n.changeLanguage(event.target.value);
            }}
          >
            <option value="en">en</option>
            <option value="ar">ar</option>
            <option value="tr">tr</option>
          </select>
          <button
            onClick={() => setDark((p) => !p)}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded border border-border me-2"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <button className="header-btn">Sign up</button>
      </div>
    </header>
  );
}
