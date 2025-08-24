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
        <div className="container mb-5 text-center"> 
            <div className="row">  
               <h1>{entry.entry}</h1> 
            </div>

            <div className="row justify-content-evenly mt-3"> 
                <button className='btn btn-outline-primary col-md-5' >EDIT</button> 
                <button className='btn btn-outline-danger  col-md-5' onClick={handleDelete}>DELETE</button> 
            </div>

        </div>
     );
}
 
export default Read;