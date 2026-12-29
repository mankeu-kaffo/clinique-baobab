
const consultations = [
    {
        id: 1,
        nom: "Consultation de médecine générale",
        service: "médecine",
        duree: 20,
        prix: 10000
    },
    {
        id: 2,
        nom: "Consultation de pédiatrie",
        service: "pédiatrie",
        duree: 20,
        prix: 12000
    },
    {
        id: 3,
        nom: "Consultation de gynécologie",
        service: "gynécologie",
        duree: 30,
        prix: 15000
    },
    {
        id: 4,
        nom: "Consultation de cardiologie",
        service: "cardiologie",
        duree: 30,
        prix: 20000
    },
    {
        id: 5,
        nom: "Suivi du diabète",
        service: "médecine",
        duree: 20,
        prix: 12000
    },
    {
        id: 6,
        nom: "Certificat médical",
        service: "médecine",
        duree: 10,
        prix: 5000
    },
    {
        id: 7,
        nom: "Consultation dentaire",
        service: "dentaire",
        duree: 20,
        prix: 8000
    },
    {
        id: 8,
        nom: "Détartrage",
        service: "dentaire",
        duree: 30,
        prix: 15000
    },
    {
        id: 9,
        nom: "Soin d'une carie",
        service: "dentaire",
        duree: 30,
        prix: 25000
    },
    {
        id: 10,
        nom: "Extraction d'une dent",
        service: "dentaire",
        duree: 30,
        prix: 20000
    }
];

function obtenirToutesLesConsultations(service) {
    const resultat = service
        ? consultations.filter((consultation) => consultation.service === service)
        : consultations;

    return resultat.map((consultation) => ({ ...consultation }));
}

function obtenirLesServicesDisponibles() {
    return [...new Set(consultations.map((consultation) => consultation.service))];
}

module.exports = {
    obtenirToutesLesConsultations,
    obtenirLesServicesDisponibles
};
