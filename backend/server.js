require('dotenv').config()  
const express = require('express') 
const mongoose = require('mongoose') 
const journalRoutes = require('./routes/journalRoutes') 
const userRoutes = require('./routes/userRoutes')

// express app created
const app = express() 

// allows POST data to be accessed from req object
app.use(express.json())

// displays request info to the console
app.use((req, res, next) => { 
    console.log(req.path, req.method) 
    next()
})

//routes 
app.use('/users', userRoutes)
app.use('/', journalRoutes)  



//connects to db
mongoose.connect(process.env.MONGO_URI) 
    .then(() => { 
        //app listens for request on port 
        app.listen(process.env.PORT, () => { 
            console.log('listening on port', process.env.PORT)
        })
    }) 
    .catch((error) => { 
        console.log(error)
    })