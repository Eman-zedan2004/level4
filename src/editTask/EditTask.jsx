// @ts-nocheck
import Footer from "components/Footer";
import Header from "components/Header";
import { Helmet } from "react-helmet-async";
import "./EditTask.css";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/Config";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonSection from "./ButtonSection";
import { useParams } from "react-router";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/Config";

export default function EditTask() {
  const [user, loading, error] = useAuthState(auth);
  let { stringId } = useParams();

  const titleInput = async (eo) => {
    await updateDoc(doc(db, user.uid, stringId), {
      titleTask: eo.target.value,
    });
  };

  const completeCheckbox = async (eo) => {
    if (eo.target.checked) {
      await updateDoc(doc(db, user.uid, stringId), {
        completed: true,
      });
    } else {
      await updateDoc(doc(db, user.uid, stringId), {
        completed: false,
      });
    }
  };

  const trashIcon = (eo) => {};

  const addMoreBTN = (eo) => {};

  const deleteBTN = (eo) => {};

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
            <TitleSection user={user} id={stringId} titleInput={titleInput} />
            {/* sub task */}
            <SubTaskSection
              user={user}
              id={stringId}
              completeCheckbox={completeCheckbox}
            />
            {/* buttons */}
            <ButtonSection user={user} id={stringId} />
          </div>
          <Footer />
        </div>
      );
    }
  }
}
