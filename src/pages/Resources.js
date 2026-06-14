// import Content from "../components/Content";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import { useTranslation } from "react-i18next";
import "./Resources.css";

export default function Framework() {
  const [user, loading, error] = useAuthState(auth);
  const { t } = useTranslation();
  const sites = [
    {
      name: "Elzero Web School",
      url: "https://elzero.org",
      logo: "💻",
      descKey: "elzero desc",
    },
    {
      name: "W3Schools",
      url: "https://www.w3schools.com",
      logo: "🌐",
      descKey: "w3schools desc",
    },
    {
      name: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      logo: "📚",
      descKey: "mdn desc",
    },
  ];

  let navigate = useNavigate();

  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user) {
      if (!user.emailVerified) {
        navigate("/");
      }
    }
  });

  if (loading) {
    return (
      <div className="page">
        <Header />
        <main className="content">
          <p>Loading...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header />
        <main>
          <p>Error: {error.message}</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (user) {
    if (user.emailVerified) {
      return (
        <div className="page">
          <Helmet>
            <title>Resources Page</title>
          </Helmet>
          <Header />
          {/* <Content data={t('framework')} /> */}
          <div className="resources-container content">
            <h2 className="resources-title">{t("resources title")}</h2>

            <div className="resources-grid">
              {sites.map((site, index) => (
                <div key={index} className="resource-card">
                  <div className="resource-icon">{site.logo}</div>
                  <h3>{site.name}</h3>
                  <p>{t(site.descKey)}</p>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="visit-link"
                  >
                    {t("visit website")}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <Footer />
        </div>
      );
    }
  }
}
