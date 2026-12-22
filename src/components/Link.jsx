import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";

export default function Link({ item }) {
  const { t } = useTranslation();
  return (
    <li>
      <NavLink
      to={item.to}
        className={ ({isActive})=> `flex items-center gap-(--space-1) text-inherit rounded-(--radius) no-underline p-(--space-1) border-none w-full cursor-pointer hover:bg-primary hover:text-primary-foreground
           ${ isActive ? "bg-primary text-primary-foreground font-semibold" :"" }
        `}
        
      >
        <item.icon size={15} strokeWidth={1} /> {t(item.label)}
      </NavLink>
    </li>
  );
}
