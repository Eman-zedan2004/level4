import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../firebase/Config";
import { useTranslation } from "react-i18next";

export default function ButtonSection({ user, id, deleteBTN }) {
  const [value, loading, error] = useCollection(collection(db, user.uid));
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
      <div className="center mtt">
        <div>
          <button
            className="delete-btn"
            onClick={() => {
              deleteBTN();
            }}
          >
            {t('deletetask')}
          </button>
        </div>
      </div>
    );
  }
}
