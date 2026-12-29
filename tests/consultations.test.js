const assert = require("node:assert/strict");
const { once } = require("node:events");
const test = require("node:test");
const app = require("../backend/src/server");

let server;
let baseUrl;

test.before(async () => {
    server = app.listen(0);
    await once(server, "listening");
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
    if (server) {
        await new Promise((resolve, reject) => {
            server.close((error) => error ? reject(error) : resolve());
        });
    }
});

test("GET /api/consultations returns the catalog with distinct medical specialties", async () => {
    const response = await fetch(`${baseUrl}/api/consultations`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.length, 10);
    assert.equal(body.data.find(({ id }) => id === 2).service, "pédiatrie");
    assert.equal(body.data.find(({ id }) => id === 3).service, "gynécologie");
});

test("GET /api/consultations filters by service", async () => {
    const response = await fetch(
        `${baseUrl}/api/consultations?${new URLSearchParams({ service: "dentaire" })}`
    );
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.ok(body.data.length > 0);
    assert.ok(body.data.every(({ service }) => service === "dentaire"));
});

test("GET /api/consultations rejects an unknown service", async () => {
    const response = await fetch(`${baseUrl}/api/consultations?service=inconnu`);
    const body = await response.json();

    assert.equal(response.status, 400);
    assert.equal(body.success, false);
    assert.ok(body.servicesDisponibles.includes("dentaire"));
});

test("GET /api/praticiens returns demonstration practitioners with weekly slots", async () => {
    const response = await fetch(`${baseUrl}/api/praticiens`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.ok(body.data.length > 0);
    assert.ok(body.data.every((praticien) =>
        praticien.disponibilites.length > 0 &&
        praticien.disponibilites.every(({ creneaux }) => creneaux.length > 0) &&
        praticien.tarifs.length > 0
    ));
    assert.equal(body.data.reduce((total, praticien) => total + praticien.tarifs.length, 0), 10);
});

test("the home, consultations, and practitioners pages are served separately", async () => {
    const [homeResponse, consultationsResponse, praticiensResponse, scriptResponse] = await Promise.all([
        fetch(baseUrl),
        fetch(`${baseUrl}/consultations.html`),
        fetch(`${baseUrl}/praticiens.html`),
        fetch(`${baseUrl}/app.js`)
    ]);
    const home = await homeResponse.text();
    const consultations = await consultationsResponse.text();
    const praticiens = await praticiensResponse.text();

    assert.equal(homeResponse.status, 200);
    assert.equal(consultationsResponse.status, 200);
    assert.equal(praticiensResponse.status, 200);
    assert.match(home, /Nos consultations/);
    assert.match(home, /Tarifs indicatifs en FCFA/);
    assert.match(home, /aria-current="page">Accueil/);
    assert.match(home, /href="\/praticiens\.html"/);
    assert.match(home, /href="\/consultations\.html"/);
    assert.match(consultations, /Consultations et tarifs/);
    assert.match(consultations, /Tarifs indicatifs en FCFA/);
    assert.match(consultations, /id="consultation-grid"/);
    assert.match(praticiens, /Praticiens, tarifs et disponibilités/);
    assert.match(praticiens, /Tarifs indicatifs en FCFA/);
    assert.match(praticiens, /href="\/consultations\.html"/);
    assert.equal(scriptResponse.status, 200);
});
