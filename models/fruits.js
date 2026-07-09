const mongoose = require('mongoose')

const fruitSchema = new mongoose.Schema({
    name: String,
    isReadytoEat: Boolean,
})

const Fruit = mongoose.model('Fruit', fruitSchema) // converting the Schema into a model

module.exports = Fruit // to make the file available on other files

