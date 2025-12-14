// contactController.js

const getContact = async (req, res, next) => {
    try {
        // Future: const contacts = await Contact.find();
        res.status(200).json({ message: "Get All Contacts List" });
    } catch (err) {
        next(err);
    }
};

const getSingleContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Future: const contact = await Contact.findById(id);
        res.status(200).json({ message: `Get Contact for ${id}` });
    } catch (err) {
        next(err);
    }
};

const CreateContact = async (req, res, next) => {
    try {
        console.log("The request body is:", req.body);
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            res.status(400);
            throw new Error("All fields are mandatory!");
        }

        // Future: const contact = await Contact.create({ name, email, phone });
        res.status(201).json({ message: "Contact Created Successfully" });
    } catch (err) {
        next(err);
    }
};

const UpdateContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Future: const updatedContact = await Contact.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ message: `Update Contact for ${id}` });
    } catch (err) {
        next(err);
    }
};

const DeleteContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Future: await Contact.findByIdAndDelete(id);
        res.status(200).json({ message: `Delete Contact for ${id}` });
    } catch (err) {
        next(err);
    }
};

module.exports = { getContact, getSingleContact, CreateContact, UpdateContact, DeleteContact };
