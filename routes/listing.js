const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const { listingSchema } = require('../schema.js');
const Listing = require("../models/listing.js");
const {isLoggedIn, validateListing, isOwner} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage });


router.get("/category/:category", wrapAsync(listingController.filterByCategory));

router
.route("/")
//Index route 
.get(wrapAsync(listingController.index))  
// Create Route (POST)
.post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.createListing)
);


//New route
router.get("/new",isLoggedIn,listingController.renderNewForm);


router.route("/:id")
//Update route
.put(
    isLoggedIn,
    isOwner,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.updateListing)
)
//Show route 
.get(wrapAsync(listingController.showListing)
)
//Delete route
.delete(isLoggedIn,isOwner,wrapAsync (listingController.deleteListing)
)

//edit route
router.get('/:id/edit',isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm)
);

module.exports = router;