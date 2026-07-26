const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
    },

    phone: {
        type: String,
        required: true,
    },

    resumeLink: {
        type: String,
        required: true,
    },

    opportunityId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Opportunity",
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model("Application", applicationSchema);