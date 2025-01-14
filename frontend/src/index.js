import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'; 
import '../node_modules/bootstrap/dist/js/bootstrap'
import App from './App'; 
import { JournalContextProvider } from './context/JournalContext';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

      <JournalContextProvider>
        <App /> 
      </JournalContextProvider> 

  </React.StrictMode>
);


