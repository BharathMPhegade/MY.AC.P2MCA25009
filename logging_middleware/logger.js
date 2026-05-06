const axios = require("axios");
require("dotenv").config();

const TOKEN = process.env.TOKEN;

async function Log(stack, level, packageName, message) {
    try {
        const response = await axios.post(
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack: stack,
                level: level,
                package: packageName,
                message: message
            },
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        console.log("Log Created:", response.data);
    } catch (error) {
        console.error("Logging Failed");

        if (error.response) {
            console.log(error.response.data);
        } else {
            console.log(error.message);
        }
    }
}

module.exports = Log;