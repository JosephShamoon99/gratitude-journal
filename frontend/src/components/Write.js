import { useState } from "react";  
import { useJournalContext } from "../hooks/useJournalContext";
import { useAuthContext } from "../hooks/useAuthContext";



const Write = () => {
    
    const {dispatch} = useJournalContext() 
    const {user} = useAuthContext()
    
    
    
    const [entry, setEntry] = useState('')   
    const [error, setError] = useState(null)
  

    const handleSubmit = async (e) => { 
        e.preventDefault(); 

        if (!user) {
            setError('You must be logged in')
            return
          }

        const newEntry = {entry} 

        const response = await fetch('/entry', { 
            method: 'POST', 
            headers: { 
                'Content-Type': `application/json`, 
                'Authorization': `Bearer ${user.token}`
            },
            body: JSON.stringify(newEntry), 
   
        }) 

        const json = await response.json()
        
        if (!response.ok) { 
            setError(json.error)
        }
        
        
        if (response.ok) { 
            setEntry('')
            dispatch({type: 'CREATE_ENTRIES', payload: json})
        }
 

        console.log(newEntry)

        
    }

    return (  

        <form onSubmit={handleSubmit}> 
         
            <div className="input-group">
            
                <span className="input-group-text">I am grateful for:</span> 
                <input   
                    className="form-control"
                    required
                    type="text" 
                    onChange={(e) => setEntry(e.target.value)} 
                    value = {entry}   
                /> 
                <button className="btn btn-outline-primary">Enter</button> 

            </div>
            
        </form>

    );
}
 
export default Write;