const mongoose = require("mongoose");

// const uniqueValidator = require("mongoose-unique-validator");

const saleSchema = mongoose.Schema({
	date: { type: Date, required: true },
    time: { type: Date, required: true },
    quantity: { type: Number, required: true },
    total: { type: Number, required: true },
    cash: { type: Boolean, required: true },
	event: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'event'
    },
	event_product: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'eventproduct'
	}
});

//On rajoute le validateur comme plugin à notre schéma
// saleSchema.plugin(uniqueValidator);

module.exports = mongoose.model("sale", saleSchema);