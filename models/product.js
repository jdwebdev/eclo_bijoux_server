const mongoose = require("mongoose");

// const uniqueValidator = require("mongoose-unique-validator");

const productSchema = mongoose.Schema({
    name: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    list_order: { type: Number, required: true }
});

//On rajoute le validateur comme plugin à notre schéma
// productSchema.plugin(uniqueValidator);

module.exports = mongoose.model("product", productSchema); //? À quoi sert le "nom" du modèle (1er arg)