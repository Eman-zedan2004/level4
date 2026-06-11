import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import Basic from './pages/Basic';
import Framework from './pages/Framework';
import Tasks from './task/Tasks';
import { useContext, useEffect } from "react";
import Data from './context/Data';
import SignUp from './pages/SignUp';
import Signin from './pages/Signin';
import Error404 from './pages/Error404';
import EditTask from './editTask/EditTask.jsx';
import { useTranslation } from 'react-i18next';

const router = createBrowserRouter([
  {
    path: "/Signin",
    element: <Signin />,
  },
  {
    path: "/Signup",
    element: <SignUp />,
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404 />,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  
  {
    path: "/Tasks",
    element: <Tasks />,
  },
  {
    path: "/edit-task/:stringId",
    element: <EditTask />,
  },
  {
    path: "*",
    element: <Error404 />,
  }
]);

function App() {
  const {theme} = useContext(Data);
  const { i18n } = useTranslation();

  useEffect(() => {
    const currentLang = i18n.language;
    document.documentElement.lang = currentLang;
    if (currentLang === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr'; 
    }
  }, [i18n.language]);

  return (
    <div className={`${theme}`}>
      <RouterProvider router = {router} />
    </div>
  );
}

export default App;
