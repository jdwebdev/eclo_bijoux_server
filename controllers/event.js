const Event = require("../models/event");
const sanitize = require("mongo-sanitize");

exports.getAllEvents = (req, res, next) => {
    Event.find()
        .then(events => {
            res.status(200).json(events);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.getAllEventsWithTotal= (req, res, next) => {
	const EventList = [];
    Event.find()
        .then(events => {
			console.log("----- events for each:");
			
			events.forEach(e => {
				console.log(e);
				e.totalSales = 0;
				Sale.find({ id_event: e.id })
					.then(sales => {
						console.log("----- sales for each:");
						sales.forEach(s => {
							e.totalSales += parseInt(s.total);
						});
						EventList.push(e);
					})
    				.catch(error => res.status(400).json({ error }));
			});
			console.log("after forEach");
			console.log(EventList);
            // res.status(200).json(events);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.getAllEventsPopulate = (req, res, next) => {

		Event.find()
			// .populate("sales")
			.populate({
				path: "sales",
				model: "sale",
				populate: {
					path: "event_product",
					model: "eventproduct"
				},

			})
			.sort("-start_date")
			.sort("-time")
			.then(events => {
				console.log(events);
				res.status(200).json(events);
			})
			.catch(error=>console.log(error));

    // Event.find()
    //     .then(events => {
	// 		console.log("OK : ")
	// 		console.log(events);
	// 		// console.log("after forEach");
	// 		// console.log(EventList);
    //         res.status(200).json(events);
    //     })
    //     .catch(error => res.status(400).json({ error }));
};

exports.newEvent = (req, res, next) => {
	const event = new Event({
		name: req.body.name,
		start_date: req.body.start_date,
		end_date: req.body.end_date,
		finished: req.body.finished
	});
	event.save()
		.then((newEvent) => {
			return res.status(201).json({
				eventId: newEvent.id,
				eventName: newEvent.name,
				eventStart_date: newEvent.start_date,
				eventEnd_date: newEvent.end_date,
				eventFinished: newEvent.finished
			});
		})
		.catch(() => res.status(500).json({'error': 'Impossible de créer un nouveau event' }));
}

exports.updateEvent = (req, res, _) => {
    let event = {};
    const body = sanitize(req.body);
    event = { ...body };

	console.log("UPDATE EVENT");
	console.log("EVENT before update:");
	console.log(event);
        
    Event.updateOne({ _id: req.body._id }, {
		name: event.name,
		start_date: event.start_date,
		end_date: event.end_date,
		finished: event.finished,
		sales: event.sales
	})
        .then((updatedEvent) => { 

			console.log("UPDATED EVENT: ");
			console.log(updatedEvent);

            res.status(200).json({ 
				message: "OK",
				name: updatedEvent.name,
				start_date: updatedEvent.start_date,
				end_date: updatedEvent.end_date,
				finished: updatedEvent.finished,
				sales: updatedEvent.sales,
				_id: updatedEvent._id
			})
        })
        .catch(error => res.status(400).json({ error }));
};