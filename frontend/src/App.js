import {BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';  
import Login from './components/Login';
import Signup from './components/Signup'; 
import Navbar from './components/Navbar'; 
import { useAuthContext } from './hooks/useAuthContext';


function App() {
  const {user} = useAuthContext()
  
  
  return (
    <Router> 
      <Navbar />
      <Routes>  

        
          
            <Route exact path = "/" element ={user ? <Dashboard />: <Navigate to="/login" />}></Route>  
            <Route exact path = "/login" element ={!user ? <Login />: <Navigate to="/" />}></Route>  
            <Route exact path = "/signup" element ={!user ? <Signup />: <Navigate to="/" /> }></Route> 
          
      </Routes>

    </Router>
  );
}

export default App;
