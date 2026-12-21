import { useTranslation } from "react-i18next";

export default function Link({ item, setActiveLink, activeLink }) {
  const { t } = useTranslation();
  return (
    <li>
      <button
        className={`flex items-center gap-(--space-1) text-inherit rounded-(--radius) no-underline p-(--space-1) border-none w-full cursor-pointer hover:bg-primary hover:text-primary-foreground ${
          activeLink
            ? "bg-primary text-primary-foreground font-semibold"
            : "bg-transparent"
        }`}
        href=""
        onClick={() => setActiveLink(item.id)}
      >
        <item.icon size={15} strokeWidth={1} /> {t(item.label)}
      </button>
    </li>
  );
}
