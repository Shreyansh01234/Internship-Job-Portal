const Application = require("../models/Application");

// Submit Application
const submitApplication = async(req, res) => {
    try {
        const application = await Application.create(req.body);

        res.status(201).json({
            message: "Application Submitted Successfully",
            application,
        });
    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

// Get All Applications (Admin)
const getApplications = async(req, res) => {
    try {
        const applications = await Application.find().populate(
            "opportunityId"
        );

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    submitApplication,
    getApplications,
};