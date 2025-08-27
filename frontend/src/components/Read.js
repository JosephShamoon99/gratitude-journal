import { useJournalContext } from "../hooks/useJournalContext"; 
import { useAuthContext } from "../hooks/useAuthContext";  
import { useState } from "react"; 

const Read = ({card}) => {
    
    const {dispatch} = useJournalContext() 
    const {user} =useAuthContext() 

    const [entry, setEntry] = useState('')   
    const [error, setError] = useState(null) 
    
    
                                        
    const handleDelete = async () => { 
        
        if (!user) {
            return
          }
        
        
        const response = await fetch('/' + card._id, { 
            method: 'DELETE', 
            headers: { 
                'Authorization': `Bearer ${user.token}`
            }
        }) 
        const json = await response.json() 

        if(response.ok) { 
            dispatch({type: 'DELETE_ENTRIES', payload: json}) 
            console.log(card._id)
        }
    }  

    const handleUpdate = async (e) => {  
        e.preventDefault();  
        
        if (!user) {
            setError('You must be logged in')  
            console.log(error)
            return
          } 

         const newEntry = {entry} 

        const response = await fetch('/' + card._id, { 
            method: 'PATCH', 
            headers: { 
                'Content-Type': `application/json`, 
                'Authorization': `Bearer ${user.token}`
            },
            body:JSON.stringify(newEntry)
        }) 

        const json = await response.json()
        
        if (!response.ok) { 
            setError(json.error) 
            console.log(error)
        }  

        if (response.ok) {  
            dispatch({type: 'UPDATE_ENTRIES', payload: json}) 
            console.log(json) 
            console.log(newEntry) 
            console.log(card._id)
        }

    } 




    return (  
        <div className="container mb-5 text-center"> 
            <div className="row">  
               <h1>{card.entry}</h1>   
            </div>

            <div className="row col-12">
            <form onSubmit={handleUpdate} className="col-12"> 
         
                    <div className="input-group">
                    
                        <input   
                            className="form-control"
                            required
                            type="text"  
                            placeholder="Edit Entry Here"
                            onChange={(e) => setEntry(e.target.value)} 
                            value = {entry}    
                            
                        /> 
                        <button className="btn btn-outline-primary">Edit</button>  
                

                    </div>
                            
            </form>  
            </div>
            
            
            
            <div className="row justify-content-evenly mt-3"> 

                <button className='btn btn-outline-danger  mb-3 col-md-5' onClick={handleDelete}>DELETE</button> 
            </div> 

            
      
            

        </div>
     );
}
 
export default Read;