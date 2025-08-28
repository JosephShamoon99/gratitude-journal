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

    const handleUpdate = async (e, id) => {  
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
            setEntry('')
            console.log(json) 
            console.log(newEntry) 
            console.log(card._id) 
        }

    }  

    




    return (  
        <div className="container mb-5 text-center"> 
        
        
            <div className="row mb-3 justify-content-center">  
               <h1>{card.entry}</h1>    
            </div>
            
            
            <form onSubmit={handleUpdate} className="row"> 
                        
            
                
                    <input    
                        className="form-control"
                        required
                        type="text"   
                        onChange={(e) => setEntry(e.target.value)} 
                        value = {entry}    
                        
                    />  
                    
               <button className="btn btn-outline-primary mt-3 col-md-4">EDIT</button>
    
                            
            </form>  
            

 
            <div className="row justify-content-start mt-3">  
             
                <button className='btn btn-outline-danger col-md-4' onClick={handleDelete}>ERASE</button> 
            </div>

            

           
            

        </div>
     );
}
 
export default Read;