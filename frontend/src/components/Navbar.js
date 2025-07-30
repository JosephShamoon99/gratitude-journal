import { useLogout } from "../hooks/useLogout";  
import { useAuthContext } from '../hooks/useAuthContext'; 
import { Link } from 'react-router-dom'


const Navbar = () => {
    
    const {user} = useAuthContext()
  
    const {logout} = useLogout()

    const handleClick = () => { 
        logout()
    }
    
    return (  
    
        <nav className="navbar navbar-expand-lg bg-body-secondary">
          
                <span className="navbar-brand">Gratitude Journal</span>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"> 
                    <span className="navbar-toggler-icon"></span>
                </button> 
                    
                <div className="collapse navbar-collapse justify-content-end" id="menu"> 
                    {user ? <div><button className="btn btn-outline-primary me-1  " onClick={handleClick}>Logout</button><span className="ms-1">{user.email}</span></div> :  
                         
                        <ul className="navbar-nav"> 
                                 <li className="nav-item p-1"> 
                                <Link to="/">Home</Link>
                            </li> 
                             <li className="nav-item p-1"> 
                                <Link to="/login">Login</Link>
                            </li> 
                            <li className="nav-item p-1"> 
                                <Link to="/signup">Signup</Link>
                            </li>
                        </ul> }
                    
                    
                </div> 

         
            
            
            
            
            
            
            
            
        </nav>
    
    );
}
 
export default Navbar;