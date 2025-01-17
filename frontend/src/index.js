import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'; 
import '../node_modules/bootstrap/dist/js/bootstrap'
import App from './App'; 
import { JournalContextProvider } from './context/JournalContext';
import {AuthContextProvider} from './context/AuthContext'


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthContextProvider>
      <JournalContextProvider>
        <App /> 
      </JournalContextProvider> 
    </AuthContextProvider>

  </React.StrictMode>
);


