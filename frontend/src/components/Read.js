import { useJournalContext } from "../hooks/useJournalContext";

const Read = ({entry}) => {
    
    const {dispatch} = useJournalContext()
    
    const handleDelete = async () => { 
        const response = await fetch('/' + entry._id, { 
            method: 'DELETE'
        }) 
        const json = await response.json() 

        if(response.ok) { 
            dispatch({type: 'DELETE_ENTRIES', payload: json})
        }
    } 


    return (  
        <div> 
            <h1>{entry.entry}</h1> 
            <button onClick={handleDelete}>Delete</button>
        </div>
     );
}
 
export default Read;