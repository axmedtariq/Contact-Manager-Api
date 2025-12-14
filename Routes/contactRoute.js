const express = require("express");
const router = express.Router();
const {getContact, getSingleContact, CreateContact, UpdateContact, DeleteContact} = require("../Controllers/ContactController");


// Geting All Contacts 
router.route("/").get(getContact);

// Getting Single Contact
router.route("/:id").get(getSingleContact)

// Creating New Contact
router.route("/").post(CreateContact)

// Updating Existing Contact 
router.route("/:id").put(UpdateContact)
// Delete Contact
router.route("/:id").delete(DeleteContact)
module.exports = router;
