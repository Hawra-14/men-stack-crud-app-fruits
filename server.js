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

app.use(express.urlencoded({ extended: false })) // Need it for update and delete
app.use(morgan('dev'))

// HOME PAGE
app.get('/', async (req, res) => {
    res.render('home.ejs')
})

// GET /fruits/new (form for creating fruit)
app.get('/fruits/new', async (req, res) => {    
    res.render('new.ejs')
})

// POST /fruits/new (displays form for creating fruit)
app.post('/fruits', async (req, res) => {
    // fruitData object should match Fruit model
    const fruitData = {}
    fruitData.name = req.body.name // Take the value from the user

    if (req.body.isReadyToEat === 'on'){
        fruitData.isReadyToEat = true
    } else {
        fruitData.isReadyToEat = false
    }

    let createdFruit = await Fruit.create(fruitData)
    res.send(createdFruit) // Show the form data (inputs)
})

app.listen(3000, () => {
    console.log('Listening on port 3000 🍇')
})



// CODE GRAVEYARD ========================
// CREATE ONE FRUIT
    // create a fruit object 
    // const fruitData = {} 
    // fruitData.name = 'Blueberry'
    // fruitData.isReadyToEat = false
    
    // // use a mongoose method to add it to the DB
    // let createdFruit = await Fruit.create(fruitData)

    // //view the created fruit
    // res.send(createdFruit)

// FIND ALL FRUITS
    // // use a mongoose method to find all the Fruits
    // let allFruits = await Fruit.find()

// FIND ALL FRUITS WITH name OF Banana
    // // use a mongoose method to find all the Bananas
    // let allBananas = await Fruit.find({ name: 'Banana'})

// FIND ALL FRUITS WHERE isReadyToEat IS false
    // // use a mongoose method to find all fruits where isReadyToEat is false
    // let notReady = await Fruit.find({ isReadyToEat: false})

// FIND ONE FRUIT AND UPDATE IT
    // let updatedFruit = await Fruit.findOneAndUpdate({ name: 'Mango'}, { name: 'Pineapple'}, { new: true }) // new is important to show the data to user

// FIND ONE FRUIT BY ITS ID AND UPDATE IT
    // let updatedFruit = await Fruit.findByIdAndUpdate('6a4f6c517474be0d52c7418e', { name: 'Green Apple'}, { new: true })

// FIND BY ID AND DELETE A FRUIT 
    // let deletedFruit = await Fruit.findByIdAndDelete('6a4f6c517474be0d52c7418e')

// FIND A FRUIT BY IT'S ID
    // use a mongoose method to find a single Fruit by it's ID
    // let foundFruit = await Fruit.findById("6a4f6c517474be0d52c7418e")

