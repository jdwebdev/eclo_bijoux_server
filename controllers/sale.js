const Sale = require("../models/sale");
// const Event = require("../models/event");
const sanitize = require("mongo-sanitize");

exports.getAllSales = (req, res, next) => {
    Sale.find()
		.populate({
			path: "event_product",
			model: "eventproduct"			
		})
		.sort("-time")
        .then(sales => {
            res.status(200).json(sales);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.newSale = (req, res, next) => {

	let sales = req.body.map(sale => {
		return {
			date: sale.date,
			time: sale.time,
			quantity: sale.quantity,
			total: sale.total,
			cash: sale.cash,
			event: sale.event,
			event_product: sale.event_product
		}
	});
	console.log(sales);

	Sale.insertMany(sales)
	.then(newSales => {

		return res.status(201).json(newSales);
	})
	.catch((e) => res.status(500).json({'error': e }));

	// res.status(200).json({msg: "OK TEST"});
	// return;

	// const sale = new Sale({
	// 	date: req.body.date,
	// 	time: req.body.time,
	// 	quantity: req.body.quantity,
	// 	total: req.body.total,
	// 	cash: req.body.cash,
	// 	event: req.body.event,
	// 	event_product: req.body.event_product
	// });
	// sale.save()
	// 	.then((newSale) => {
	// 		return res.status(201).json({
	// 			saleId: newSale.id,
	// 			saleDate: newSale.date,
	// 			saleTime: newSale.time,
	// 			saleQuantity: newSale.quantity,
	// 			saleTotal: newSale.total,
	// 			saleCash: newSale.cash,
	// 			saleEvent: newSale.event,
	// 			saleEvent_product: newSale.event_product
	// 		});
	// 	})
	// 	.catch(() => res.status(500).json({'error': 'Impossible de créer un nouveau sale' }));
}

exports.updateSale = (req, res, _) => {
    let sale = {};
    const body = sanitize(req.body);
    sale = { ...body };

	console.log("sale:");
	console.log(sale);
        
    Sale.updateOne({ _id: req.body.id }, {
		date: sale.date,
		time: sale.time,
		total: sale.total,
		cash: sale.cash,
		event: sale.event,
		event_product: sale.event_product
	})
        .then((updatedSale) => { 
            res.status(200).json({ 
				message: "OkkK",
				date: updatedSale.date,
				time: updatedSale.time,
				total: updatedSale.total,
				cash: updatedSale.cash,
				event: updatedSale.event,
				event_product: updatedSale.event_product,
				_id: updatedSale._id
			})
        })
        .catch(error => res.status(400).json({ error }));
};

exports.deleteEventSales = (req, res, _) => {
	console.log("deleteEventSales()");
	console.log("event id: " + req.params['id']);


	Sale.deleteMany({ event: req.params['id'] })
		.then((result) => {
			console.log(result);
			res.status(200).json("OK");
		})
		.catch(error => res.status(400).json({ error }));
};