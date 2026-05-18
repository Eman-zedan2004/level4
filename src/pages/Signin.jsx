import Footer from "../components/Footer";
import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/Config";
import { useState } from "react";
import { useNavigate } from "react-router";
import { sendPasswordResetEmail } from "firebase/auth";
import "./Signin.css";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [messageError, setMessageError] = useState("");
  const [reset, setReset] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [resetPassword, setResetPassword] = useState("");
  let navigate = useNavigate();

  const signInBTN = (eo) => {
    eo.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        navigate("/");
        console.log(user);
      })

      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setError(true);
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
          default:
            setMessageError("error");
        }
      });
  };

  const resetPassBTN = (eo) => {
    eo.preventDefault();

    sendPasswordResetEmail(auth, resetPassword)
      .then(() => {
        setReset(true);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error(errorMessage);
        console.log(errorCode);
      });
  };

  return (
    <div>

      <Helmet>
        <title>Sign In Page</title>
      </Helmet>

      <Header />

      <main>

        <form>
          <input
            onChange={(eo) => {
              setEmail(eo.target.value);
            }}
            type="email"
            required
            placeholder="Enter Your Email"
          />

          <input
            onChange={(eo) => {
              setPassword(eo.target.value);
            }}
            type="password"
            required
            placeholder="Password"
          />

          <button
            onClick={(eo) => {
              signInBTN(eo);
            }}>
            Sign in
          </button>

          <p className="account">
            If you don't have account<Link to="/Signup">Sign up</Link> now
          </p>

          {error && <p>{messageError}</p>}

          <p
            className="reset-pass"
            onClick={() => {
              setShowModel(true);
            }}>
            reset password
          </p>
        </form>

        {showModel &&         
        <div className="parent-model">
          <form className={`model`}>
            <div
              className="close"
              onClick={() => {
                setShowModel(false);
              }}>X</div>
  
            <input
              onChange={(eo) => {
                setResetPassword(eo.target.value);
              }}
              type="email"
              placeholder="Email"
              required/>
  
            <button
              onClick={(eo) => {
                resetPassBTN(eo);
              }}>
              Reset Password
            </button>
  
            {reset && (
              <p className="reset-email">
                please check your email to reset password
              </p>
            )}
          </form>
        </div>  
        }

      </main>

      <Footer />

    </div>
  );
}
