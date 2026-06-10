// @ts-nocheck
import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection, orderBy, query, where } from "firebase/firestore";
import { db } from "../firebase/Config";
import Moment from "react-moment";
import { useState } from "react";

export default function AllTaskSection({ user }) {
  // const [order, setOrder] = useState("asc");
  const [data, setData] = useState(
    query(collection(db, user.uid), orderBy("id")),
  );
  const [value, loading, error] = useCollection(data);
  const [fullOpacity, setFullOpacity] = useState(false);
  const [selectedValue, setSelectedValue] = useState("a");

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
          <select
            value={selectedValue}
            onChange={(eo) => {
              if (eo.target.value === "a") {
                setSelectedValue("a");
                setData(query(collection(db, user.uid), orderBy("id", "desc")));
              } else if (eo.target.value === "b") {
                setSelectedValue("b");
                setData(
                  query(
                    collection(db, user.uid),
                    where("completed", "==", true),
                  ),
                );
              } else if (eo.target.value === "c") {
                setSelectedValue("c");
                setData(
                  query(
                    collection(db, user.uid),
                    where("completed", "==", false),
                  ),
                );
              }
            }}
            id="options"
          >
            <option value="a">All Tasks</option>
            <option value="b">Completed</option>
            <option value="c">Not Completed</option>
          </select>
          {selectedValue === "a" && (
            <div className="btn">
              <button
                style={{ opacity: fullOpacity ? 1 : 0.5 }}
                onClick={() => {
                  setFullOpacity(true);
                  setData(
                    query(collection(db, user.uid), orderBy("id", "desc")),
                  );
                }}
              >
                Newest first
              </button>
              <button
                style={{ opacity: fullOpacity ? 0.5 : 1 }}
                onClick={() => {
                  setFullOpacity(false);
                  setData(
                    query(collection(db, user.uid), orderBy("id", "asc")),
                  );
                }}
              >
                Oldest first
              </button>
            </div>
          )}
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
