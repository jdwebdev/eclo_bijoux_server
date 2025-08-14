const express = require("express");
const cors = require("cors");
const router = express.Router();
const auth = require("../middleware/auth");

const testCtrl = require("../controllers/test");
const productCtrl = require("../controllers/product");
const eventCtrl = require("../controllers/event");
const eventProductCtrl = require("../controllers/eventProduct");
const saleCtrl = require("../controllers/sale");
// const soldProductCtrl = require("../controllers/soldProduct");

router.get("/", cors(), testCtrl.home);
router.get("/test", testCtrl.testFunc);

router.get("/product", cors(), productCtrl.getAllProducts); //? to add "auth"
router.post("/product", cors(), productCtrl.newProduct); //? to add "auth"
router.put("/product", cors(), productCtrl.updateProduct); //? to add "auth"

// router.get("/event", eventCtrl.getAllEvents); //? to add "auth"
router.get("/event", cors(), eventCtrl.getAllEventsPopulate);
router.post("/event", cors(), eventCtrl.newEvent); //? to add "auth"
router.put("/event", cors(), eventCtrl.updateEvent); //? to add "auth"

router.get("/event_products", cors(), eventProductCtrl.getAllEventProducts); //? to add "auth"
router.get("/one_event_products/:id", cors(), eventProductCtrl.getOneEventProducts); //? to add "auth"
router.post("/event_product", cors(), eventProductCtrl.newEventProduct); //? to add "auth"
router.put("/event_product", cors(), eventProductCtrl.updateEventProduct); //? to add "auth"

router.get("/sale", cors(), saleCtrl.getAllSales); //? to add "auth"
router.post("/sale", cors(), saleCtrl.newSale); //? to add "auth"
router.put("/sale", cors(), saleCtrl.updateSale); //? to add "auth"
router.delete("/event_sales/:id", cors(), saleCtrl.deleteEventSales); //? to add "auth"

// router.post("/signup", cors(), testCtrl.signup);
// router.post("/login", cors(), testCtrl.login);
// router.put("/save", cors(), auth, testCtrl.save);

router.post("/log_temp", cors(), testCtrl.logTemp);

module.exports = router;