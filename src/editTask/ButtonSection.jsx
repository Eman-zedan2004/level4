import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";
import Header from "components/Header";
import Footer from "components/Footer";

// @ts-ignore
export default function ButtonSection({user, id}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));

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

  return (
    <section className="center mtt">
      <button className="add-more-btn">
        Add more <i className="fas fa-plus"></i>
      </button>
      <div>
        <button className="delete-btn">Delete Task</button>
      </div>
    </section>
  );
}
