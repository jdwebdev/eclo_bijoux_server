const mongoose = require("mongoose");
// const uniqueValidator = require("mongoose-unique-validator");

const eventSchema = mongoose.Schema({
    name: { type: String, required: true, unique: true },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    finished: { type: Boolean },
	sales: [{
		type: mongoose.Schema.Types.ObjectId,
		ref: 'sale'
	}]
});

//On rajoute le validateur comme plugin à notre schéma
// eventSchema.plugin(uniqueValidator);

module.exports = mongoose.model("event", eventSchema); //? À quoi sert le "nom" du modèle (1er arg)