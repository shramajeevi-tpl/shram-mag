import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import EditionDisplay from './components/EditionDisplay';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter, Route, Routes} from 'react-router-dom';

import LatestEdition from "./routes/LatestEdition";
import {editionsMap} from "./resources/editions/EditionsList";
import UnknownPage from "./UnknownPage";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route index element={<LatestEdition/>}/>
                <Route path={"editions/2023-06"}
                       element={<EditionDisplay filePath={editionsMap["202306"].filePath}/>}/>
                <Route path={"editions/2023-07"}
                       element={<EditionDisplay filePath={editionsMap["202307"].filePath}/>}/>
                <Route path={"editions/2023-08"}
                       element={<EditionDisplay filePath={editionsMap["202308"].filePath}/>}/>
                <Route path={"editions/2023-09"}
                       element={<EditionDisplay filePath={editionsMap["202309"].filePath}/>}/>
                <Route path={"editions/2023-10"}
                       element={<EditionDisplay filePath={editionsMap["202310"].filePath}/>}/>
                <Route path={"editions/2023-11"}
                       element={<EditionDisplay filePath={editionsMap["202311"].filePath}/>}/>
                <Route path="*" element={<UnknownPage/>}/>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
