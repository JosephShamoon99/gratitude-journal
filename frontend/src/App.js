import {BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';  
import Login from './components/Login';
import Signup from './components/Signup'; 
import Navbar from './components/Navbar';   
import Home from './components/Home'
import { useAuthContext } from './hooks/useAuthContext';


function App() {
  const {user} = useAuthContext()
  
  
  return (
    <Router> 
      <Navbar />
      <Routes>  

        
            <Route exact path = "/dashboard" element ={user ? <Dashboard />: <Navigate to="/login" />}></Route>  
            <Route exact path = "/" element ={!user ? <Home />: <Navigate to="/dashboard" />}></Route>   
            <Route exact path = "/login" element ={!user ? <Login />: <Navigate to="/dashboard" />}></Route>  
            <Route exact path = "/signup" element ={!user ? <Signup />: <Navigate to="/dashboard" /> }></Route> 
          
      </Routes>

    </Router>
  );
}

export default App;
