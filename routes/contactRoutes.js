const express = require("express");

const {
    createContact,
    getContacts,
    getContact,
    updateContact,
    deleteContact
} = require("../controllers/contactController");

const router = express.Router();
//create 
router.post("/",createContact);
//read all
router.get("/", getContacts);
//read only one 
router.get("/:id", getContact);
//update 
router.get("/:id", updateContact);
//delete 
router.get("/:id", deleteContact);

module.exports = router;