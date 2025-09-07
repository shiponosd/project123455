import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Root from './assets/Components/Root/Root.jsx';
import Home from './assets/Components/Home/Home.jsx';
import UpdateProfile from './assets/Components/Root/UpdateProfile/UpdateProfile.jsx';
import UserProfile from './assets/Components/UserProfile/UserProfile.jsx';
import UserItemRegister from './assets/Components/UserProfile/UserItemRegister.jsx';
import LoginItem from './assets/Components/LoginItem.jsx';
import UserDetails from './assets/Components/UserDetails.jsx';
import PrivetRout from './assets/Components/PrivetRout.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "",        // default / এ Home দেখাবে
        element: <Home></Home>,
      },
      {
        path: "home",    // /home
        element: <Home></Home>,
      },
      {
        path: "update",  // /update
        element: <UpdateProfile></UpdateProfile>,
      },
      {
        path: "user",    // /user
        element: <UserProfile></UserProfile>,
      },
      {
        path: "user1",    // /user
        element: <UserItemRegister></UserItemRegister>,
      },
      {
        path: "login",    // /user
        element: <LoginItem></LoginItem>,
      },
      {
        path: "user12/:id",    // /user
        element: <PrivetRout><UserDetails></UserDetails></PrivetRout>,
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
