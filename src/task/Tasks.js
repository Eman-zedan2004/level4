import Header from "../components/Header";
import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase/Config";
import Footer from "components/Footer";
// @ts-ignore
import "./Tasks.css";
import { doc, setDoc } from "firebase/firestore";
import TaskModel from "./TaskModel";

export default function Tasks() {
  const [user, loading, error] = useAuthState(auth);
  const [showModel, setShowModel] = useState(false);
  const [array, setArray] = useState([]);
  const [subTask, setSubTask] = useState("");
  const [title, setTitle] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const addBTN = (eo) => {
    eo.preventDefault();
    if(!array.includes(subTask)){
      array.push(subTask);
    }
    setSubTask("");
  };

  const titleInput = (eo) => {
    setTitle(eo.target.value);
  };

  const detailsInput = (eo) => {
    setSubTask(eo.target.value);
  };

  const submitBTN = async (eo) => {
    eo.preventDefault();
    setShowLoading(true);
    const idTask = new Date().getTime();
    await setDoc(doc(db, user.uid, `${idTask}`), {
      id: idTask,
      titleTask: title,
      detials: array,
      completed: false,
    });
    setShowLoading(false);
    setArray([]);
    setTitle("");
    setShowModel(false);
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
    console.log("done");
  };

  const closeModel = () => {
    setShowModel(false);
    setTitle("");
    setArray([]);
  };

  let navigate = useNavigate();

  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
    if (user) {
      if (!user.emailVerified) {
        navigate("/");
      }
    }
  });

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

  if (user) {
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>Tasks Page</title>
          </Helmet>
          <Header />
          <main className="task">
            <section className="flex layout">
              {/* filtered data */}
              <section className="flex btns">
                <select id="options">
                  <option value="">All Tasks</option>
                  <option value="">Completed</option>
                  <option value="">Not Completed</option>
                </select>
                <button>Newest first</button>
                <button>Oldest first</button>
                <button
                  onClick={() => {
                    setShowModel(true);
                  }}
                  className="add-button"
                >
                  Add Task <i className="fas fa-plus"></i>
                </button>
                {showModel && (
                  <TaskModel
                    closeModel={closeModel}
                    titleInput={titleInput}
                    detailsInput={detailsInput}
                    addBTN={addBTN}
                    submitBTN={submitBTN}
                    title={title}
                    subTask={subTask}
                    array={array}
                    showLoading={showLoading}
                  />
                )}
                <p
                  className="success-massege"
                  style={{ right: showMessage ? "10vw" : "100vw" }}
                >
                  Task added successfully <i className="fa-solid fa-check"></i>
                </p>
              </section>
              {/* all tasks */}
              <section className="tasks-wrapper">
                <section className="flex all-task">
                  <article dir="auto" className="flex one-task">
                    <Link to="/edit-task">
                      <h2>New Task</h2>
                      <ul>
                        <li>Sub Task1</li>
                        <li>Sub Task2</li>
                      </ul>
                      <p className="time">a day ago</p>
                    </Link>
                  </article>
                  <article dir="auto" className="flex one-task">
                    <h2>New Task</h2>
                    <ul>
                      <li>Sub Task1</li>
                      <li>Sub Task2</li>
                    </ul>
                    <p className="time">a day ago</p>
                  </article>
                  <article dir="auto" className="flex one-task">
                    <h2>New Task</h2>
                    <ul>
                      <li>Sub Task1</li>
                      <li>Sub Task2</li>
                    </ul>
                    <p className="time">a day ago</p>
                  </article>
                  <article dir="auto" className="flex one-task">
                    <h2>New Task</h2>
                    <ul>
                      <li>Sub Task1</li>
                      <li>Sub Task2</li>
                    </ul>
                    <p className="time">a day ago</p>
                  </article>
                  <article dir="auto" className="flex one-task">
                    <h2>تاسك جديدة</h2>
                    <ul>
                      <li>تاسك 1</li>
                      <li>تاسك 2</li>
                    </ul>
                    <p className="time-ar">قبل خمس دقائق</p>
                  </article>
                </section>
              </section>
            </section>
          </main>
          <Footer />
        </>
      );
    }
  }
}
