import "./Header.css";
import { useTranslation } from "react-i18next";
export default function Header() {
  const { t, i18n } = useTranslation();

  return (
    <header className="header">
      <h1 className="header-logo">Brand</h1>

      <nav className="header-nav">
        <a href="">{t("home")}</a>
        <a href="">{t("about")}</a>
        <a href="">{t("contactus")}</a>
      </nav>
      <div className="header-buttons ">
        <div className="langueges">
          <button
            className="header-btn"
            onClick={() => i18n.changeLanguage("ar")}
          >
            Arabic
          </button>
          <button
            className="header-btn"
            onClick={() => i18n.changeLanguage("en")}
          >
            English
          </button>
        </div>
        <button className="header-btn">Sign up</button>
      </div>
    </header>
  );
}
