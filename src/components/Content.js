import { useTranslation } from "react-i18next";
import "./Content.css";

export default function Content({data}) {
  const { t } = useTranslation();

  return (
    <main className="page-content">
      {t('pageTitle', { pageName: data })}
    </main>
  );
}


