import { useTranslation } from "react-i18next";
import { Moon, Sun, Menu, X } from "lucide-react";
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
  const [sideBarIsOpened, setSideBarIsOpened] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <header className="bg-card flex items-center justify-between py-(--space-2) px-(--space-3) border-b border-border">
      {sideBarIsOpened ? <X className="md:hidden" /> : <Menu className="md:hidden" />}
      <h1 className="text-primary">Brand</h1>

      <nav className="flex gap-(--space-3)">
        <a href="/Home" className="text-inherit no-underline hover:text-primary">{t("home")}</a>
        <a href="" className="text-inherit no-underline hover:text-primary">{t("about")}</a>
        <a href="" className="text-inherit no-underline hover:text-primary">{t("contactus")}</a>
      </nav>
      <div className="flex items-center">
        <div className="flex gap-(--space-3)">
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
        <button className="cursor-pointer bg-primary text-primary-foreground py-(--space-1) px-(--space-2) rounded-(--radius) border-none">
          Sign up
        </button>
      </div>
    </header>
  );
}
