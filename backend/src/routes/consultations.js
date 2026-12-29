const express = require("express");
const {
    obtenirToutesLesConsultations,
    obtenirLesServicesDisponibles
} = require("../services/consultationService");

const router = express.Router();

router.get("/", (req, res) => {
    const { service } = req.query;
    const servicesDisponibles = obtenirLesServicesDisponibles();

    if (service !== undefined &&
        (typeof service !== "string" || !servicesDisponibles.includes(service))) {
        return res.status(400).json({
            success: false,
            message: "Le service demandé est invalide.",
            servicesDisponibles
        });
    }

    return res.status(200).json({
        success: true,
        data: obtenirToutesLesConsultations(service)
    });
});

module.exports = router;
