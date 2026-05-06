process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");

const knapsack = require("./knapsack");

dotenv.config();

const app = express();

const TOKEN = process.env.TOKEN;

app.get("/schedule", async (req, res) => {

    try {

        const depotResponse = await axios.get(
            "https://20.207.122.201/evaluation-service/depots",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        const vehicleResponse = await axios.get(
            "https://20.207.122.201/evaluation-service/vehicles",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        const depots = depotResponse.data.depots;
        const vehicles = vehicleResponse.data.vehicles;

        const results = [];

        for (const depot of depots) {

            const bestImpact = knapsack(
                vehicles,
                depot.MechanicHours
            );

            results.push({
                depotID: depot.ID,
                maxImpact: bestImpact
            });
        }

        res.json(results);

    } catch (error) {

        console.log("FULL ERROR:");

if (error.response) {
    console.log(error.response.data);
} else {
    console.log(error.message);
}

res.status(500).json({
    error: "Something went wrong"
});
    }
});

app.listen(3001, () => {
    console.log("Vehicle Scheduler Running");
});
