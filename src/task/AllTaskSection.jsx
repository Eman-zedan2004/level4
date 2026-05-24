import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";

export default function AllTaskSection ({user}) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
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
  if(value) {
    console.log(value.docs.length);
    return (
      <section className="flex all-task">
        {value.docs.map((item) => {
          return ( 
            <article key={item.id} dir="auto" className="flex one-task">
              <Link to="/edit-task">
                <h2>{item.data().titleTask}</h2>
                <ul>
                  {item.data().detials.map((item, index) => {
                    if (index < 2) {
                      return(
                        <li>{item}</li>
                    )
                    }
                    else {
                      return false;
                    }

                  })}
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

