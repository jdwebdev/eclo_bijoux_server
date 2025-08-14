const EventProduct = require("../models/eventProduct");
const sanitize = require("mongo-sanitize");

exports.getAllEventProducts = (req, res, next) => {
    EventProduct.find()
        .then(eventProducts => {
            res.status(200).json(eventProducts);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.getOneEventProducts = (req, res, next) => {
	console.log("getOneEventProducts !!!");
	console.log(req.params['id']);
    EventProduct.find({ id_event: req.params['id'] })
		.sort("event_list_order")
        .then(eventProducts => {
            res.status(200).json(eventProducts);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.newEventProduct = (req, res, next) => {
	const eventProduct = new EventProduct({
		id_event: req.body.id_event,
		id_product: req.body.id_product,
		name: req.body.name,
		event_price: req.body.event_price,
		event_list_order: req.body.event_list_order
	});
	eventProduct.save()
		.then((newEventProduct) => {
			return res.status(201).json({
				eventProductId: newEventProduct.id,
				eventProductId_event: newEventProduct.id_event,
				eventProductId_product: newEventProduct.id_product,
				eventProductName: newEventProduct.name,
				eventProductEvent_price: newEventProduct.event_price,
				eventProductEvent_list_order: newEventProduct.event_list_order
			});
		})
		.catch(() => res.status(500).json({'error': 'Impossible de créer un nouveau eventProduct' }));
}

exports.updateEventProduct = (req, res, _) => {
    let eventProduct = {};
    const body = sanitize(req.body);
    eventProduct = { ...body };

	console.log("eventProduct:");
	console.log(eventProduct);
        
    EventProduct.updateOne({ _id: req.body.id }, {
		name: eventProduct.name,
		price: eventProduct.price,
		list_order: eventProduct.list_order
	})
        .then((updatedEventProduct) => { 
            res.status(200).json({ 
				message: "OK",
				name: updatedEventProduct.name,
				price: updatedEventProduct.price,
				list_order: updatedEventProduct.list_order,
				_id: updatedEventProduct._id
			})
        })
        .catch(error => res.status(400).json({ error }));
};