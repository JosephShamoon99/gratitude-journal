import Write from "./Write"; 
import { useJournalContext } from "../hooks/useJournalContext"; 
import { useAuthContext } from "../hooks/useAuthContext"; 
import { useEffect } from "react"; 
import Read from "./Read";




const Dashboard = () => {
    const {entries, dispatch} = useJournalContext() 
    const {user} = useAuthContext()  


   
   
 
    useEffect(() => {
        const fetchEntries = async () => {
          const response = await fetch('/list', { 
            headers: {'Authorization': `Bearer ${user.token}`},
          })
          
          const json = await response.json()
          
          if (response.ok) {
            dispatch({type: 'SET_ENTRIES', payload: json})
          }
        }
    
       
        if (user) { 
          fetchEntries()
        }
      
      }, [dispatch, user])
    


    return (  
       <div> 
            <div> 
                <Write />
            </div> 
            <div> 
                
                {entries && entries.map(entry => ( 
                    <Read entry={entry} key={entry._id} />
                ))}
            
            </div>
       </div> 
    
     );
}
 
export default Dashboard;