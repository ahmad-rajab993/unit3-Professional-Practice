import { useTranslation } from "react-i18next";

export default function Contactus() {
  const { t } = useTranslation();
  return <p>{t("pages.contactusPage")}</p>;
}
