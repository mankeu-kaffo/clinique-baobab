const express = require("express");
const { obtenirTousLesPraticiens } = require("../services/praticienService");

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        data: obtenirTousLesPraticiens()
    });
});

module.exports = router;
