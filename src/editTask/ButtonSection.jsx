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
    <div className="center mtt">
      <div>
        <button className="delete-btn">Delete Task</button>
      </div>
    </div>
  );
}
