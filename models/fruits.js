const mongoose = require('mongoose')

const fruitSchema = new mongoose.Schema({
    name: String,
    isReadyToEat: Boolean,
})

const Fruit = mongoose.model('Fruit', fruitSchema) // converting the Schema into a model. 'Fruit' is the model's name

module.exports = Fruit // to make the file available on other files

