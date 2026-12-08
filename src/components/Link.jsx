import { useTranslation } from "react-i18next";

export default function Link({ item, setActiveLink, activeLink }) {
  const { t } = useTranslation();
  return (
    <li>
      <button
        className={`sidebar-link ${activeLink ? "active-link" : ""}`}
        href=""
        onClick={() => setActiveLink(item.id)}
      >
        <item.icon size={15} strokeWidth={1} /> {t(item.label)}
      </button>
    </li>
  );
}
