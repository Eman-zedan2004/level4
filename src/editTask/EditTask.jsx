import Footer from "components/Footer";
import Header from "components/Header";
import { Helmet } from "react-helmet-async";
// @ts-ignore
import './EditTask.css';
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonSection from "./ButtonSection";
import { useParams } from "react-router";

export default function EditTask () {
  const [user, loading, error] = useAuthState(auth);
  let {stringId} = useParams();

  if (loading) {
    return (
      <div>
        <Header />
        <main>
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
        <div>
          <Helmet>
            <title>Home Page</title>
          </Helmet>
          <Header />
          <div className="edit-task">
            {/* title */}
              <TitleSection user={user} id={stringId} />
            {/* sub task */}
              <SubTaskSection user={user} id={stringId} />
            {/* buttons */}
              <ButtonSection user={user} id={stringId} />
          </div>
          <Footer />
        </div>
      );
    }
  }
}


