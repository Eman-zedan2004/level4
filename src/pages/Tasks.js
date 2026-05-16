import Header from "../components/Header";
import { Helmet } from 'react-helmet-async';
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Config';
import Footer from "components/Footer";

export default function Tasks() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();

  useEffect(() => {
    if(!user && !loading){
    navigate("/")
    }
    if (user) {
      if (!user.emailVerified) {
        navigate("/");
      }
    }
  });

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

  if (user) {
    if (user.emailVerified) {
      return (
        <>
        <Helmet>
          <title>Tasks Page</title>
        </Helmet>
        <Header />
        <main>

        </main>
        <Footer />
        </>
      );
    }
  }
}

