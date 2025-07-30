import { useJournalContext } from "../hooks/useJournalContext"; 
import { useAuthContext } from "../hooks/useAuthContext";

const Read = ({entry}) => {
    
    const {dispatch} = useJournalContext() 
    const {user} =useAuthContext()
    
    const handleDelete = async () => { 
        
        if (!user) {
            return
          }
        
        
        const response = await fetch('/' + entry._id, { 
            method: 'DELETE', 
            headers: { 
                'Authorization': `Bearer ${user.token}`
            }
        }) 
        const json = await response.json() 

        if(response.ok) { 
            dispatch({type: 'DELETE_ENTRIES', payload: json})
        }
    } 


    return (  
        <div className="mb-5 row text-center"> 
            <h1>{entry.entry}</h1> 
            <button className='btn btn-outline-danger ' onClick={handleDelete}>DELETE</button>
        </div>
     );
}
 
export default Read;