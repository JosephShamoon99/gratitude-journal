const express = require('express')  
const { getAllEntries, createEntry, getASingleEntry, deleteEntry, updateEntry} = require('../controllers/journalController')

const router = express.Router()

//get all entries
router.get('/', getAllEntries)  

//get a single entry 
router.get('/:id', getASingleEntry)

//create an entry 
router.post('/', createEntry)

//delete an entry 
router.delete('/:id', deleteEntry) 

router.patch('/:id', updateEntry)

//exports contents of file to be used in server.js

module.exports = router