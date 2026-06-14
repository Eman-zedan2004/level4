// @ts-nocheck
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from "react";
import { useNavigate } from "react-router";
import { updateProfile } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { sendEmailVerification } from "firebase/auth";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function SignUp() {
  const [user, loading, error] = useAuthState(auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [errors, setErrors] = useState(false);
  const [messageError, setMessageError] = useState("");
  const { t } = useTranslation();
  let navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.emailVerified) {
        navigate("/");
      }
    }
  });

  const signUpBTN = (eo) => {
    eo.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        sendEmailVerification(auth.currentUser).then(() => {});
        updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: url,
        })
          .then(() => {})
          .catch((error) => {});
        console.log(user);
        navigate("/");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setErrors(true);
        console.log(errorMessage);
        switch (errorCode) {
          case "auth/invalid-email":
            setMessageError("wrong email");
            break;
          case "auth/invalid-credential":
            setMessageError("wrong password");
            break;
          case "auth/missing-password":
            setMessageError("enter password");
            break;
          case "auth/too-many-requests":
            setMessageError("try later!");
            break;
          case "auth/weak-password":
            setMessageError("weak password");
            break;
          default:
            setMessageError("error");
        }
      });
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
    if (!user.emailVerified) {
      return (
        <div className="page">
          <Header />

          <main className="content">

            <div>
              <p>{t("We Send You an Email to verify your account")}</p>

              <button
                onClick={() => {
                  sendEmailVerification(auth.currentUser).then(() => {
                    console.log("send again");
                  });
                }}
                className="delete"
              >
                Send Again
              </button>

            </div>

          </main>

          <Footer />

        </div>
      );
    }
  }

  if (!user) {
    return (
      <div className="page">

        <Helmet>
          <title>Sign Up Page</title>
        </Helmet>

        <Header />

        <main className="content">

          <form>
            <p>{t("Create a new account")}</p>

            <input
              onChange={(eo) => {
                setName(eo.target.value);
              }}
              type="text"
              required
              placeholder={t('username')}
            />

            <input
              onChange={(eo) => {
                setEmail(eo.target.value);
              }}
              type="email"
              required
              placeholder={t('email')}
            />

            <input
              onChange={(eo) => {
                setPassword(eo.target.value);
              }}
              type="password"
              required
              placeholder={t('pass')}
            />

            <input
              onChange={(eo) => {
                setUrl(eo.target.value);
              }}
              type="url"
              required
              placeholder={t("Put Your Photo url")}
            />

            <button onClick={(eo) => {
              signUpBTN(eo);
            }}>{t('signup')}</button>

            <p className="account">
              {t('If you have account')} <Link to="/Signin">{t('signin')}</Link> {t('now')}
            </p>

            {errors && <p>{messageError}</p>}
          </form>

        </main>

        <Footer />

      </div>
    );
  }
}
