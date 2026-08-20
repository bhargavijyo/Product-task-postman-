const Contact = require("../models/Contact");

// CREATE CONTACT
const createContact = async (req, res) => {
    try {
        const contact = await Contact.create(req.body);

        res.status(201).json({
            message: "Contact created successfully",
            data: contact
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//GET all contacts 
const getContacts = async(req,res)=>{
    try{
        const contacts = await Contact.find();
        res.status(200).json({
            count: contacts.length,
            data: contacts
        });
    }catch(error){
        res.status(500).json({
            message : error.message
        });
    }
};

//GET ONE CONTACT 
const getContact = async(req,res)=>{
    try{
        const contact = await Contact.findById(req.params.id);
        if(!contact){
            return res.status(404).json({
                message: "Contact not found"
            });
        }
        res.status(200).json({
            data: contact
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

//UPDATE CONTACT DETAILS 

const updateContact = async(req,res)=>{
    try{
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );
        if(!contact){
            return res.status(404).json({
                message: "Contact not found"
            });

        }
        res.status(200).json({
            message: "Contact updated Successfully",
            data: contact
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

//DELETE CONTACT
const deleteContact = async(req,res)=>{
    try{
        const contact = await Contact.findByIdAndDelete(
            req.params.id
        );

        if(!contact){
            return res.status(404).json({
                message: "Contact not found"
            });
        }
        res.status(200).json({
            message: "Contact deleted successfully"
        });
    }catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createContact,
    getContacts,
    getContact,
    updateContact,
    deleteContact
};
