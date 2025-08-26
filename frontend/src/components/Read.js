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
            setEntry('') 
            console.log(json.entry) 
            console.log(newEntry)
        }

    }


    return (  
        <div className="container mb-5 text-center"> 
            <div className="row">  
               <h1>{card.entry}</h1>  
            </div>

            <div className="row justify-content-evenly mt-3"> 
                <button className='btn btn-outline-primary mb-3 col-md-5' data-bs-toggle="modal" data-bs-target="#updateModal" >EDIT</button> 
                <button className='btn btn-outline-danger  mb-3 col-md-5' onClick={handleDelete}>DELETE</button> 
            </div> 

            <div id="updateModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                    <div className="modal-header">
                        <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Entry</h1>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleUpdate}> 
         
                            <div className="input-group">
                            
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
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-outline-danger" data-bs-dismiss="modal">Close</button>
                    </div>
                    </div>
                </div>
            </div>


        </div>
     );
}
 
export default Read;