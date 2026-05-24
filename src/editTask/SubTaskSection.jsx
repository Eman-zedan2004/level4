import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";
import Header from "components/Header";
import Footer from "components/Footer";

export default function SubTaskSection({user, id}) {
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
    <section className="sub-task mtt">
      <div className="parent-time">
        <p className="time">Created: 10 days ago</p>
        <div>
          <input id="checkbox" type="checkbox" />
          <label htmlFor="checkbox">Completed</label>
        </div>
      </div>

      <ul>
        <li className="card-task flex">
          <p>Sub Task 1</p>
          <i className="fas fa-trash"></i>
        </li>
        <li className="card-task flex">
          <p>Sub Task 2</p>
          <i className="fas fa-trash"></i>
        </li>
      </ul>
    </section>
  );
}
