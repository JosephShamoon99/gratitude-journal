const express = require('express')  
const { getAllEntries, createEntry, getASingleEntry, deleteEntry, updateEntry} = require('../controllers/journalController')
const requireAuth = require('../middle/requireAuth')




const router = express.Router() 

// require auth for all workout routes
router.use(requireAuth)

//get all entries
router.get('/list', getAllEntries)  

//get a single entry 
router.get('/:id', getASingleEntry)

//create an entry 
router.post('/entry', createEntry)

//delete an entry 
router.delete('/:id', deleteEntry) 

router.patch('/:id', updateEntry)

//exports contents of file to be used in server.js

module.exports = router