
const express = require("express");
const path = require("node:path");
const consultationsRouter = require("./routes/consultations");
const praticiensRouter = require("./routes/praticiens");

const app = express();
const PORT = Number(process.env.PORT || 3000);

// Permet au serveur de recevoir des données JSON
app.use(express.json());
app.use("/api/consultations", consultationsRouter);
app.use("/api/praticiens", praticiensRouter);
app.use(express.static(path.join(__dirname, "../../frontend")));

// Route de vérification du serveur
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Le serveur Clinique Baobab fonctionne correctement.",
        status: "OK"
    });
});

if (require.main === module) {
    if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
        throw new Error("La variable PORT doit être un entier compris entre 1 et 65535.");
    }

    app.listen(PORT, () => {
        console.log(`Serveur Clinique Baobab démarré sur http://localhost:${PORT}`);
    });
}

module.exports = app;
