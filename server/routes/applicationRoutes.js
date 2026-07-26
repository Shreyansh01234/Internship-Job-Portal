const express = require("express");

const router = express.Router();

const {
    submitApplication,
    getApplications,
} = require("../controllers/applicationController");

router.post("/", submitApplication);

router.get("/", getApplications);

module.exports = router;