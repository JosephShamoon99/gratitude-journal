import Write from "./Write"; 
import { useJournalContext } from "../hooks/useJournalContext"; 
import { useEffect } from "react"; 
import Read from "./Read";




const Dashboard = () => {
    const {entries, dispatch} = useJournalContext() 

    useEffect(() => { 
        const fetchEntries = async () => { 
            const response = await fetch('/list')  
            const json = await response.json() 
            console.log(json) 

            if(response.ok) { 
                dispatch({type: 'SET_ENTRIES', payload: json}) 
            } 

        } 
        fetchEntries()
    }, [dispatch]) 

    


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