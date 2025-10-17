const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const USER = {
  email: "olowoyoemmanuel12@gmail.com",
  name: "Olowoyo Emmanuel Segun",
  stack: "Node.js/Express"
};

app.get("/me", async (req, res) => {
  try {
    const response = await axios.get("https://catfact.ninja/fact", { timeout: 5000 });
    const catFact = response.data.fact;
    const timestamp = new Date().toISOString();

    res.status(200).json({
      status: "success",
      user: USER,
      timestamp,
      fact: catFact
    });
  } catch (error) {
    console.error("Cat Fact API error:", error.message);
    res.status(200).json({
      status: "success",
      user: USER,
      timestamp: new Date().toISOString(),
      fact: "Could not fetch a cat fact at the moment. Please try again later."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
