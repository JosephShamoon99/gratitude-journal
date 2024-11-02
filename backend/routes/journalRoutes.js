const express = require('express') 

const router = express.Router()

router.get('/', (req, res) => { 
    res.json({mssg: 'welcome to the app'})
})  

router.post('/', (req, res) => { 
    res.json({mssg: 'entry added'})
}) 

router.delete('/', (req, res) => { 
    res.json({mssg: 'entry deleted'})
}) 

router.put('/', (req, res) => { 
    res.json({mssg: 'entry updated'})
})

//exports contents of file to be used in server.js

module.exports = router