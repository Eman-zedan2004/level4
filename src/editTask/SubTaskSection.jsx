// @ts-nocheck
import { useDocument } from "react-firebase-hooks/firestore";
import { db } from "../firebase/Config";
import Moment from "react-moment";
import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";
import { useTranslation } from "react-i18next";

export default function SubTaskSection({
  user,
  id,
  completeCheckbox,
  trashIcon,
}) {
  const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
  const [subTask, setSubTask] = useState("");
  const { t } = useTranslation();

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
            {t('created')}:{" "}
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
            <label htmlFor="checkbox">{t('completed')}</label>
          </div>
        </div>

        <ul>
          {value.data().detials.map((item, index) => {
            return (
              <li key={index} className="card-task flex">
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

        {showAddTask && (
          <form style={{flexDirection: "row"}} className="add-new-task">
            <input
              onChange={(eo) => {
                setSubTask(eo.target.value);
              }}
              className="add-task"
              type="text"
              value={subTask}
            />
            <button
              className="add"
              onClick={async (eo) => {
                eo.preventDefault();
                const subTasks = subTask;
                setSubTask("");
                if (subTasks.trim() === "") return;
                await updateDoc(doc(db, user.uid, id), {
                  detials: arrayUnion(subTasks),
                });
                setShowAddTask(false);
              }}
            >
              {t('add')}
            </button>
            <button
              className="cancel"
              onClick={(eo) => {
                eo.preventDefault();
                setShowAddTask(false);
              }}
            >
              {t('cancel')}
            </button>
          </form>
        )}

        <div className="center mtt">
          <button
            className="add-more-btn"
            onClick={() => {
              setShowAddTask(true);
            }}
          >
            {t('addmore')} <i className="fas fa-plus"></i>
          </button>
        </div>
      </section>
    );
  }
}
