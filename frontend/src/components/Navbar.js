import { useLogout } from "../hooks/useLogout"; 


const Navbar = () => {
    const {logout} = useLogout()

    const handleClick = () => { 
        logout()
    }
    
    return (  
    
    <div>
        Hello World  
        <button onClick={handleClick}>Logout</button>
    </div>   
    
    );
}
 
export default Navbar;