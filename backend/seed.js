
const mongoose = require("mongoose");
require("dotenv").config();

const Coffee = require("./models/Coffee");
const coffeeData = require("../coffee_seed.json");

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        const operations = coffeeData.map(coffee => ({
            updateOne: {
                filter: { id: coffee.id },
                update: { $setOnInsert: coffee },
                upsert: true
            }
        }));

        await Coffee.bulkWrite(operations);

        console.log("60 Coffee Records Added Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.error("Seed Error:", error);
        process.exit(1);
    }
}

seedDatabase();

