

const express = require("express");
const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const Application = require("./models/Application");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Placement Tracker Backend is Running!");
});

app.post("/api/applications", async (req, res) => {
    try {
        const application = new Application(req.body);
        const savedApplication = await application.save();
        res.status(201).json(savedApplication);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.get("/api/applications", async (req, res) => {
    try {
        const applications = await Application.find();
        res.status(200).json(applications);
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

app.put("/api/applications/:id", async (req, res) => {
    try {
        const updateApplication = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
        if (!updateApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }
        res.status(200).json(updateApplication);
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.delete("/api/applications/:id", async (req, res) => {
    try {
        const deletedApplication = await Application.findByIdAndDelete(
            req.params.id
        )
        if (!deletedApplication) {
            return res.status(404).json({
                message: "Application not found"
            });
        }
        res.status(200).json({
            message: "Application deleted successfully"
        });
    }
    catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });
