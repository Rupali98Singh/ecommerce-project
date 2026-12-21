const Contacts = require('../model/contactModel')

const createContact = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ success: false, message: "Name, email, subject and message are required" })
        }

        const contact = await Contacts.create({ name, email, phone, subject, message })
        res.status(201).json({ success: true, message: "Message sent successfully", contact })
    } catch (error) {
        console.log("Create Contact Error:", error)
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const getAllContacts = async (req, res) => {
    try {
        const contacts = await Contacts.find().sort({ createdAt: -1 })
        res.status(200).json({ success: true, contacts })
    } catch (error) {
        console.log("Get Contacts Error:", error)
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

const deleteContact = async (req, res) => {
    try {
        const { id } = req.params
        const deleted = await Contacts.findByIdAndDelete(id)
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Contact not found" })
        }
        res.status(200).json({ success: true, message: "Contact deleted successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error", error: error.message })
    }
}

module.exports = { createContact, getAllContacts, deleteContact }
