import React from "react";
import ReactDom from 'react-dom/client';
import  {BrowserRouter} from 'react-router-dom';
import {Provider} from 'react-redux';
import App from "./App";
import {store} from './app/store';
import "./styles/index.css";


ReactDom.createRoot(
  document.getElementById('root')).render(
    <React.StrictMode>
      <Provider store={store}>
        <BrowserRouter>
        <App/>
        </BrowserRouter>
      </Provider>
    </React.StrictMode>
  
);