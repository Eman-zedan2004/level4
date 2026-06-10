// @ts-nocheck
import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/Config";
import Moment from "react-moment";

export default function AllTaskSection({ user }) {
  const [value, loading, error] = useCollection(
    query(collection(db, user.uid), orderBy("id")),
  );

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
      <div>
        <section className="flex btns">
          <select id="options">
            <option value="">All Tasks</option>
            <option value="">Completed</option>
            <option value="">Not Completed</option>
          </select>
          <button>Newest first</button>
          <button>Oldest first</button>
        </section>

        <section className="flex all-task">
          {value.docs.length === 0 && (
            <h1>Congratulation! You have completed your Tasks</h1>
          )}
          {value.docs.map((item) => {
            return (
              <article key={item.id} dir="auto" className="flex one-task">
                <Link className="task-link" to={`/edit-task/${item.data().id}`}>
                  <h2>{item.data().titleTask}</h2>
                  <ul>
                    {item.data().detials.map((item, index) => {
                      if (index < 2) {
                        return <li>{item}</li>;
                      } else {
                        return false;
                      }
                    })}
                  </ul>
                  <p className="time">
                    <Moment className="moment" fromNow date={item.data().id} />
                  </p>
                </Link>
              </article>
            );
          })}
        </section>
      </div>
    );
  }
}
