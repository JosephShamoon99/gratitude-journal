const journal = require('../models/journalModels') 
const mongoose = require('mongoose') 



const getAllEntries = async (req, res) => { 
    const user_id = req.user._id 

    
    const entries = await journal.find({user_id}).sort({createdAt: -1}) 

    res.status(200).json(entries)
}  


const createEntry = async (req, res) => { 
    const {entry} = req.body 

    if (!entry) { 
        return res.status(400).json({error:'please complete enetry'})
    } 

    try {  
        const user_id = req.user._id
        const entries = await journal.create({entry, user_id}) 
        res.status(200).json(entries)
    } 
    catch(error) { 
        res.status(400).json({error: error.message})
    }
} 

const getASingleEntry = async (req, res) => { 
   const {id} = req.params  

   if(!mongoose.Types.ObjectId.isValid(id)) { 
    return res.status(400).json({error: "no such URL"})
   } 

   const entry = await journal.findById(id) 

   if(!entry) { 
    return res.status(400).json({error: "no such entry"}) 
   } 

   res.status(200).json(entry)
    

} 

const deleteEntry = async (req, res) => { 
    const {id} = req.params  

    if(!mongoose.Types.ObjectId.isValid(id)) { 
       return res.status(400).json({error: 'no such URL'})
    } 

    const entry = await journal.findOneAndDelete({_id: id})

    if(!entry) { 
        return res.json({error: 'no such entry'})
    } 

    res.status(200).json(entry)
} 


const updateEntry = async (req, res) => { 
    const {id} = req.params 
    


    if(!mongoose.Types.ObjectId.isValid(id)) { 
        return res.status(400).json({error: 'no such URL'})
    }  

    const entry = await journal.findByIdAndUpdate({_id: id}, {...req.body})   
    const newEntry = await journal.findById(id) 


    if(!entry) { 
        return res.json({error: 'no such entry'})
    }  

    res.status(200).json(newEntry)  

    console.log(newEntry)

}






module.exports ={ 
    getAllEntries, 
    createEntry, 
    getASingleEntry, 
    deleteEntry, 
    updateEntry
}