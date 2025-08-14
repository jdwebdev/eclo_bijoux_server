const mongoose = require("mongoose");

// const uniqueValidator = require("mongoose-unique-validator");

const eventProductSchema = mongoose.Schema({
    id_event: { type: String, required: true },
    id_product: { type: String, required: true },
    name: { type: String, required: true },
    event_price: { type: Number, required: true },
    event_list_order: { type: Number, required: true }
});

//On rajoute le validateur comme plugin à notre schéma
// eventProductSchema.plugin(uniqueValidator);

module.exports = mongoose.model("eventproduct", eventProductSchema); //? À quoi sert le "nom" du modèle (1er arg)