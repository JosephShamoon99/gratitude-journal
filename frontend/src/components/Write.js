import { useState } from "react";  
import { useJournalContext } from "../hooks/useJournalContext";



const Write = () => {
    
    const {dispatch} = useJournalContext()
    const [entry, setEntry] = useState('') 
  

    const handleSubmit = async (e) => { 
        e.preventDefault();

        const newEntry = {entry} 

        const response = await fetch('/entry', { 
            method: 'POST', 
            headers: {"Content-type": "application/json"}, 
            body: JSON.stringify(newEntry), 
        }) 

        const json = await response.json()
        
        setEntry('')
        dispatch({type: 'CREATE_ENTRIES', payload: json})

        console.log(newEntry)

        
    }

    return (  

        <form onSubmit={handleSubmit}> 
         
            <label>I am grateful for:</label> 
            <input  
                required
                type="text" 
                onChange={(e) => setEntry(e.target.value)} 
                value = {entry}   
            /> 
            <button>Enter</button>
            
        </form>

    );
}
 
export default Write;