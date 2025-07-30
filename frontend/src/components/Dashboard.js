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
       <div className="container mt-5"> 
            <div className="row justify-content-center mb-5"> 
                <div className="col-12">
                <Write /> 
                </div>
            </div> 
            
            <div className="row justify-content-center"> 
                <div className="col-4">
                {entries && entries.map(entry => ( 
                    <Read entry={entry} key={entry._id} />
                ))} 
                </div>
             
            </div>
       </div> 
    
     );
}
 
export default Dashboard;