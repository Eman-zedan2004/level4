// @ts-nocheck
import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../firebase/Config";
import { doc, updateDoc, deleteField } from "firebase/firestore";

export default function TitleSection({ user, id, titleInput }) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));

  if (loading) {
    return (
      <div>
        <main>
          <p>Loading...</p>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <main>
          <p>Error: {error.message}</p>
        </main>
      </div>
    );
  }

  if (value) {
    return (
      <section className="title center">
        <h1>
          <input
            value={value.data().titleTask}
            className="title-input center"
            type="text"
            onChange={async (eo) => {
              titleInput(eo);
            }}
          />
          <i className="fas fa-edit"></i>
        </h1>
        <div className="center">
          <button
            className="delete-btn"
            onClick={async () => {
              console.log("delete waiting");
              await updateDoc(doc(db, user.uid, id), {
                titleTask: deleteField(),
              });
              console.log("delete done");
            }}
          >
            Delete title
          </button>
        </div>
      </section>
    );
  }
}
