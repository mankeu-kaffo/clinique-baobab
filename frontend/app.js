const consultationsGrid = document.querySelector("#consultation-grid");
const consultationsStatus = document.querySelector("#consultations-status");
const praticiensGrid = document.querySelector("#practitioner-grid");
const praticiensStatus = document.querySelector("#praticiens-status");

function creerElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function afficherConsultations(consultations) {
    const fragment = document.createDocumentFragment();

    for (const consultation of consultations) {
        const card = creerElement("article", "service-card");
        const service = creerElement("span", "service-label", consultation.service);
        const title = creerElement("h3", "", consultation.nom);
        const duration = creerElement("p", "duration", `${consultation.duree} minutes`);
        const price = creerElement("p", "price");
        const priceLabel = creerElement("span", "price-value");
        priceLabel.textContent = `${Number(consultation.prix).toLocaleString("fr-FR")}`;
        const priceUnit = creerElement("span", "price-unit", "FCFA");
        price.append(priceLabel, document.createTextNode(" "), priceUnit);

        card.append(service, title, duration, price);
        fragment.append(card);
    }

    consultationsGrid.replaceChildren(fragment);
    consultationsGrid.setAttribute("aria-busy", "false");
    consultationsStatus.textContent = `${consultations.length} consultations disponibles.`;
}

function afficherPraticiens(praticiens) {
    const fragment = document.createDocumentFragment();

    for (const praticien of praticiens) {
        const card = creerElement("article", "practitioner-card");
        const header = creerElement("div", "practitioner-header");
        const initial = praticien.nom.replace(/^Dr\s+/i, "").charAt(0).toLocaleUpperCase("fr-FR");
        const avatar = creerElement("span", "practitioner-avatar", initial);
        avatar.setAttribute("aria-hidden", "true");
        const details = creerElement("div");
        const name = creerElement("h3", "", praticien.nom);
        const specialty = creerElement("p", "specialty", praticien.specialite);
        const scheduleHeading = creerElement("h4", "schedule-heading", "Créneaux hebdomadaires");
        const schedule = creerElement("ul", "schedule-list");
        const tariffsHeading = creerElement("h4", "schedule-heading tariffs-heading", "Consultations et tarifs");
        const tariffs = creerElement("ul", "tariff-list");

        details.append(name, specialty);
        header.append(avatar, details);

        for (const disponibilite of praticien.disponibilites) {
            const day = creerElement("li", "schedule-day");
            const dayName = creerElement("strong", "", disponibilite.jour);
            const slots = creerElement("div", "slot-list");

            for (const creneau of disponibilite.creneaux) {
                slots.append(creerElement("span", "slot", creneau));
            }

            day.append(dayName, slots);
            schedule.append(day);
        }

        for (const tarif of praticien.tarifs) {
            const item = creerElement("li", "tariff-item");
            const description = creerElement("span", "tariff-description");
            const serviceName = creerElement("strong", "", tarif.nom);
            const duration = creerElement("small", "", `${tarif.duree} min`);
            const price = creerElement(
                "strong",
                "tariff-price",
                `${Number(tarif.prix).toLocaleString("fr-FR")} FCFA`
            );

            description.append(serviceName, duration);
            item.append(description, price);
            tariffs.append(item);
        }

        card.append(header, scheduleHeading, schedule, tariffsHeading, tariffs);
        fragment.append(card);
    }

    praticiensGrid.replaceChildren(fragment);
    praticiensGrid.setAttribute("aria-busy", "false");
    praticiensStatus.textContent = `${praticiens.length} praticiens de démonstration.`;
}

async function chargerDonnees(endpoint, afficher, status) {
    try {
        const response = await fetch(endpoint);
        const result = await response.json();

        if (!response.ok || !result.success || !Array.isArray(result.data)) {
            throw new Error(result.message || `Réponse invalide pour ${endpoint}`);
        }

        afficher(result.data);
    } catch (error) {
        console.error(`Échec du chargement de ${endpoint}`, error);
        status.textContent = "Impossible de charger ces informations. Veuillez réessayer plus tard.";
    }
}

if (consultationsGrid && consultationsStatus) {
    chargerDonnees("/api/consultations", afficherConsultations, consultationsStatus);
}

if (praticiensGrid && praticiensStatus) {
    chargerDonnees("/api/praticiens", afficherPraticiens, praticiensStatus);
}
