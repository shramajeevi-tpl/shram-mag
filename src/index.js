import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import EditionDisplay from './components/EditionDisplay';
import reportWebVitals from './reportWebVitals';
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import LatestEdition from "./routes/LatestEdition";
import {editionsMap} from "./resources/editions/EditionsList";

const router = createBrowserRouter([
    {
        path: "/",
        element: <LatestEdition/>
    },
    {
        path:"/editions/2023/06",
        element:<EditionDisplay filePath={editionsMap["202306"].filePath} />
    },
    {
        path:"/editions/2023/07",
        element:<EditionDisplay filePath={editionsMap["202307"].filePath} />
    }
]);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
