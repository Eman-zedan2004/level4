import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Config';
import { Link } from "react-router-dom";
import { sendEmailVerification } from "firebase/auth";
import { useTranslation } from "react-i18next";

export default function Home() {
  const [user, loading, error] = useAuthState(auth);
  const { t } = useTranslation();

  if (loading) {
    return (
      <div>
        <Header />
        <main><p>Loading...</p></main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header />
        <main><p>Error: {error.message}</p></main>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <Header />
        <main className="auth">
          <p><Link to="/Signin">{t("signin")} </Link> {t("to continue")}</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (user) {
    if (!user.emailVerified) {
      return(
        <div>
          <Header />
          <main>
            <div>
              <p>We Send You an Email to verify your account</p>
              <button onClick={() => {
                // @ts-ignore
                sendEmailVerification(auth.currentUser)
                .then(() => {
                console.log("send again");
                });
              }} className="delete">Send Again</button>
            </div>
          </main>
          <Footer />
        </div>
      )
    }
    
    if (user.emailVerified) {
      return (
        <div>
        <Helmet>
          <title>Home Page</title>
        </Helmet>
        <Header />
        <main className="hero-section">
          <div className="hero-text">
            <h2>{t('startjourney')}</h2>
            <p>{t('learn')}</p>
            <a href="www" className="hero-btn">
              {t('start')}
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="hero-img"
          />
        </main>
        <Footer />
        </div>
      );
    }
  }
}