import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";
import Header from "components/Header";
import Footer from "components/Footer";

export default function TitleSection({user, id}) {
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
    <section className="title center">
      <h1>
        <input value={"React.js"} className="title-input center" type="text" />
        <i className="fas fa-edit"></i>
      </h1>
    </section>
  );
}
