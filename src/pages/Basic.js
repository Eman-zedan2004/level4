import { useEffect } from "react";
// import Content from "../components/Content";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import Moment from "react-moment";
import { deleteUser } from "firebase/auth";
import { useTranslation } from "react-i18next";

export default function Basic() {
  const [user, loading, error] = useAuthState(auth);
  const { t } = useTranslation();
  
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

  const deleteBTN = () => {
    if(user){
      deleteUser(user)
        .then(() => {
          console.log("User deleted");
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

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
            <title>Profile Page</title>
            <meta name="description" content="Basic Page" />
          </Helmet>

          <Header />

          <main className="content">
            <div className="basic-page">
              <p>{t('username')}: {user.displayName}</p>

              <p>{t('email')}: {user.email}</p>

              <p>
                {t('accountcreated')}:{" "}
                <Moment
                  className="moment"
                  fromNow
                  date={user.metadata.creationTime}
                />
              </p>

              <p>
                {t('lastsignin')}:{" "}
                <Moment
                  className="moment"
                  fromNow
                  date={user.metadata.lastSignInTime}
                />
              </p>

              <button
                onClick={() => {
                  deleteBTN();
                }}
                className="delete"
              >
                {t('deleteaccount')}
              </button>
            </div>
          </main>

          {/* <Content data="Basic"/> */}
          <Footer />
        </div>
      );
    }
  }
}
