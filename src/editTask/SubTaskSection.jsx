// @ts-nocheck
import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore";
import { db } from "../firebase/Config";
import Moment from "react-moment";

export default function SubTaskSection({
  user,
  id,
  completeCheckbox,
  trashIcon,
}) {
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
      <section className="sub-task mtt">
        <div className="parent-time">
          <p className="time">
            Created:{" "}
            <Moment className="moment-time" fromNow date={value.data().id} />
          </p>
          <div>
            <input
              onChange={async (eo) => {
                completeCheckbox(eo);
              }}
              id="checkbox"
              checked={value.data().completed}
              type="checkbox"
            />
            <label htmlFor="checkbox">Completed</label>
          </div>
        </div>

        <ul>
          {value.data().detials.map((item) => {
            return (
              <li className="card-task flex">
                <p>{item}</p>
                <i
                  onClick={() => {
                    trashIcon(item);
                  }}
                  className="fas fa-trash"
                ></i>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }
}
