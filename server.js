const dotenv = require('dotenv').config() // making .env file available
const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')

const app = express()

// connnect us to MongoDB using connection string in .env
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () => { // This is like a console.log it is for us to know that it is connected
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

const Fruit = require('./models/fruits.js') // to be able to use Fruit

app.use(morgan('dev'))

app.get('/', async (req, res) => {
    res.render('home.ejs')
})

app.get('/fruits', async (req, res) => {
    
})

app.listen(3000, () => {
    console.log('Listening on port 3000 🍇')
})





// CODE GRAVEYARD ========================
    // create a fruit object 
    // const fruitData = {} 
    // fruitData.name = 'Blueberry'
    // fruitData.isReadyToEat = false
    
    // // use a mongoose method to add it to the DB
    // let createdFruit = await Fruit.create(fruitData)

    // //view the created fruit
    // res.send(createdFruit)