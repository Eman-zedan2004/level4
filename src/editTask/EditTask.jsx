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
import { arrayRemove, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/Config";
import { deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function EditTask() {
  const [user, loading, error] = useAuthState(auth);
  const [showData, setShowData] = useState(false);
  let { stringId } = useParams();
  let navigate = useNavigate();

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

  const trashIcon = async (item) => {
    await updateDoc(doc(db, user.uid, stringId), {
      detials: arrayRemove(item),
    });
  };

  const deleteBTN = async () => {
    setShowData(true);
    await deleteDoc(doc(db, user.uid, stringId));
    navigate("/Tasks", {replace : true});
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
            <title>Home Page</title>
          </Helmet>
          <Header />
          {showData ? (
            <main className="content">
              <p>Waiting deleting...</p>
            </main>
          ) : (
            <div className="edit-task content">
              {/* title */}
              <TitleSection user={user} id={stringId} titleInput={titleInput} />
              {/* sub task */}
              <SubTaskSection
                user={user}
                id={stringId}
                completeCheckbox={completeCheckbox}
                trashIcon={trashIcon}
              />
              {/* buttons */}
              <ButtonSection user={user} id={stringId} deleteBTN={deleteBTN} />
            </div>
          )}
          <Footer />
        </div>
      );
    }
  }
}
