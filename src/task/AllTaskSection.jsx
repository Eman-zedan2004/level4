import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";
import Header from "components/Header";
import Footer from "components/Footer";

export default function AllTaskSection ({user}) {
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
  if(value) {
    console.log(value.docs.length);
    return (
      <section className="flex all-task">
        {value.docs.map((item) => {
          return ( 
            <article key={item.id} dir="auto" className="flex one-task">
              <Link to="/edit-task">
                <h2>New Task</h2>
                <ul>
                  <li>Sub Task1</li>
                  <li>Sub Task2</li>
                </ul>
                <p className="time">a day ago</p>
              </Link>
            </article>
          );
        }
        )}
      </section>
    );
  }
}

