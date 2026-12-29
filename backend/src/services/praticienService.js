const { obtenirToutesLesConsultations } = require("./consultationService");

const praticiens = [
    {
        id: 1,
        nom: "Dr Awa Koné",
        specialite: "Médecine générale",
        service: "médecine",
        disponibilites: [
            { jour: "Lundi", creneaux: ["09:00", "10:30", "14:00"] },
            { jour: "Mercredi", creneaux: ["09:00", "11:00"] }
        ]
    },
    {
        id: 2,
        nom: "Dr Karim Diallo",
        specialite: "Pédiatrie",
        service: "pédiatrie",
        disponibilites: [
            { jour: "Mardi", creneaux: ["09:00", "10:30", "14:00"] },
            { jour: "Jeudi", creneaux: ["09:30", "11:00"] }
        ]
    },
    {
        id: 3,
        nom: "Dr Mariam Traoré",
        specialite: "Gynécologie",
        service: "gynécologie",
        disponibilites: [
            { jour: "Lundi", creneaux: ["10:00", "11:30"] },
            { jour: "Vendredi", creneaux: ["09:00", "13:30", "15:00"] }
        ]
    },
    {
        id: 4,
        nom: "Dr Moussa Ndiaye",
        specialite: "Cardiologie",
        service: "cardiologie",
        disponibilites: [
            { jour: "Mardi", creneaux: ["09:30", "11:00"] },
            { jour: "Jeudi", creneaux: ["10:00", "14:00", "15:30"] }
        ]
    },
    {
        id: 5,
        nom: "Dr Fatou Sarr",
        specialite: "Chirurgie dentaire",
        service: "dentaire",
        disponibilites: [
            { jour: "Mercredi", creneaux: ["09:00", "10:30", "14:00"] },
            { jour: "Vendredi", creneaux: ["09:30", "11:00"] }
        ]
    }
];

function obtenirTousLesPraticiens() {
    return praticiens.map((praticien) => {
        const { service, ...profil } = praticien;

        return {
            ...profil,
            disponibilites: praticien.disponibilites.map((disponibilite) => ({
                ...disponibilite,
                creneaux: [...disponibilite.creneaux]
            })),
            tarifs: obtenirToutesLesConsultations(service)
        };
    });
}

module.exports = {
    obtenirTousLesPraticiens
};
