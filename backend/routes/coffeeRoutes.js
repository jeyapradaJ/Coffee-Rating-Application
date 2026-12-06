
const express = require("express");
const router = express.Router();
const Coffee = require("../models/Coffee");

// Get all coffees
router.get("/", async (req, res) => {
    try {
        const coffees = await Coffee.find().sort({ rating: -1 });
        res.json(coffees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Vote for coffee
router.post("/:id/vote", async (req, res) => {
    try {
        const coffee = await Coffee.findOne({
            id: Number(req.params.id)
        });

        if (!coffee) {
            return res.status(404).json({
                message: "Coffee not found"
            });
        }

        const newVotes = coffee.votes + 1;

        coffee.rating = (
            (coffee.rating * coffee.votes + 5) / newVotes
        );

        coffee.votes = newVotes;

        await coffee.save();

        res.json(coffee);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
