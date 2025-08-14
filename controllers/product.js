const Product = require("../models/product");
const sanitize = require("mongo-sanitize");

exports.getAllProducts = (req, res, next) => {
    Product.find()
		.sort("list_order")
        .then(products => {
            res.status(200).json(products);
        })
        .catch(error => res.status(400).json({ error }));
};

exports.newProduct = (req, res, next) => {
	const product = new Product({
		name: req.body.name,
		price: req.body.price,
		list_order: req.body.list_order
	});
	product.save()
		.then((newProduct) => {
			return res.status(201).json({
				productId: newProduct.id,
				productName: newProduct.name,
				productPrice: newProduct.price,
				productListOrder: newProduct.list_order
			});
		})
		.catch(() => res.status(500).json({'error': 'Impossible de créer un nouveau product' }));
}

exports.updateProduct = (req, res, _) => {
    let product = {};
    const body = sanitize(req.body);
    product = { ...body };

	console.log("product:");
	console.log(product);
        
    Product.updateOne({ _id: req.body.id }, {
		name: product.name,
		price: product.price,
		list_order: product.list_order,
		_id: product.id
	})
        .then((updatedProduct) => { 
            res.status(200).json({ 
				message: "OK",
				name: updatedProduct.name,
				price: updatedProduct.price,
				list_order: updatedProduct.list_order
			})
        })
        .catch(error => res.status(400).json({ error }));
};