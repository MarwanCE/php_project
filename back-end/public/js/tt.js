
let professeurs = [
    { id: 1, nom: "Pr. Ahmed", specialite: "Informatique" },
    { id: 2, nom: "Pr. Salma", specialite: "Réseaux" }
];

let etudiants = [
    { id: 1, nom: "Ali", prenom: "Samawi", email: "azed@gmail.com", filiere: "Informatique", prof: "" },
    { id: 2, nom: "Sara", prenom: "Benali", email: "sara@gmail.com", filiere: "Réseaux", prof: "" }
];

let soutenances = [];


function sauvegarderDonnees() {
    localStorage.setItem("professeurs", JSON.stringify(professeurs));
    localStorage.setItem("etudiants", JSON.stringify(etudiants));
    localStorage.setItem("soutenances", JSON.stringify(soutenances));
}

function chargerDonnees() {
    professeurs = JSON.parse(localStorage.getItem("professeurs")) || professeurs;
    etudiants = JSON.parse(localStorage.getItem("etudiants")) || etudiants;
    soutenances = JSON.parse(localStorage.getItem("soutenances")) || [];
}

function sauvegarderJury(jury) {
    localStorage.setItem("juryValide", JSON.stringify(jury));
}

function chargerJury() {
    return JSON.parse(localStorage.getItem("juryValide"));
}


function ajouterProf() {
    const nom = prompt("Nom du professeur :");
    const specialite = prompt("Spécialité :");
    if (!nom || !specialite) return;

    professeurs.push({ id: Date.now(), nom, specialite });
    sauvegarderDonnees();
    afficherProfesseurs();
}

function afficherProfesseurs() {
    const table = document.getElementById("tableProfesseurs");
    if (!table) return;

    table.innerHTML = `
        <tr>
            <th>Nom</th><th>Spécialité</th><th>Actions</th>
        </tr>
    `;

    professeurs.forEach(p => {
        table.innerHTML += `
            <tr>
                <td>${p.nom}</td>
                <td>${p.specialite}</td>
                <td>
                    <button onclick="modifierProf(${p.id})">Modifier</button>
                    <button onclick="supprimerProf(${p.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });
}

function modifierProf(id) {
    const p = professeurs.find(p => p.id === id);
    p.nom = prompt("Nom :");
    p.specialite = prompt("Spécialité :");
    sauvegarderDonnees();
    afficherProfesseurs();
}

function supprimerProf(id) {
    professeurs = professeurs.filter(p => p.id !== id);
    sauvegarderDonnees();
    afficherProfesseurs();
}


function affecterProfesseurs() {
    etudiants.forEach(e => {
        const prof = professeurs.find(p => p.specialite === e.filiere);
        e.prof = prof ? prof.nom : "Non affecté";
    });
}

function ajouterEtudiant() {
    const nom = prompt("Nom :");
    const prenom = prompt("Prénom :");
    const email = prompt("Email :");
    const filiere = prompt("Filière :");
    if (!nom || !filiere) return;

    etudiants.push({ id: Date.now(), nom, prenom, email, filiere, prof: "" });
    sauvegarderDonnees();
    afficherEtudiants();
}

function afficherEtudiants() {
    affecterProfesseurs();
    const table = document.getElementById("tableEtudiants");
    if (!table) return;

    table.innerHTML = `
        <tr>
            <th>Nom</th><th>Prénom</th><th>Email</th><th>Filière</th><th>Prof</th><th>Actions</th>
        </tr>
    `;

    etudiants.forEach(e => {
        table.innerHTML += `
            <tr>
                <td>${e.nom}</td>
                <td>${e.prenom}</td>
                <td>${e.email}</td>
                <td>${e.filiere}</td>
                <td>${e.prof}</td>
                <td>
                    <button onclick="modifierEtudiant(${e.id})">Modifier</button>
                    <button onclick="supprimerEtudiant(${e.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });
}

function modifierEtudiant(id) {
    const e = etudiants.find(x => x.id === id);
    e.nom = prompt("Nom :");
    e.prenom = prompt("Prénom :");
    e.email = prompt("Email :");
    e.filiere = prompt("Filière :");
    sauvegarderDonnees();
    afficherEtudiants();
}

function supprimerEtudiant(id) {
    etudiants = etudiants.filter(e => e.id !== id);
    sauvegarderDonnees();
    afficherEtudiants();
}


function validerJury() {
    const jury = {
        encadrant: document.getElementById("encadrant").value,
        rapporteur: document.getElementById("rapporteur").value,
        examinateur: document.getElementById("examinateur").value,
        president: document.getElementById("president").value
    };
    sauvegarderJury(jury);
    alert("Jury validé avec succès.");
}


function planifierSoutenance() {
    const jury = chargerJury();
    if (!jury) { alert("Veuillez valider le jury."); return; }

    const etudiantNom = document.getElementById("etudiant").value;
    const date = document.getElementById("date").value;
    const heure = document.getElementById("heure").value;
    const salle = document.getElementById("salle").value;

    const etu = etudiants.find(e => e.nom === etudiantNom);
    if (!etu) { alert("Étudiant inexistant !"); return; }

    const conflit = soutenances.find(s => s.date === date && s.heure === heure && s.salle === salle);
    if (conflit) { alert("Salle déjà occupée !"); return; }

    soutenances.push({ etudiant: etu.nom, filiere: etu.filiere, encadrant: etu.prof, date, heure, salle, jury });
    localStorage.removeItem("juryValide");
    sauvegarderDonnees();

    alert("Soutenance planifiée !");
    afficherSoutenancesPlanning();
    afficherDashboard();
}

function afficherDashboard() {
    const table = document.getElementById("tableDashboard");
    if (!table) return;

    table.innerHTML = `
        <tr>
            <th>Étudiant</th><th>Filière</th><th>Encadrant</th><th>Date</th><th>Salle</th><th>Jury</th>
        </tr>
    `;


    soutenances.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.etudiant}</td>
                <td>${s.filiere}</td>
                <td>${s.encadrant}</td>
                <td>${s.date}</td>
                <td>${s.salle}</td>
                <td>${s.jury.president}</td>
            </tr>
        `;
    });
}

function afficherSoutenancesPlanning() {
    const table = document.getElementById("tablePlanningSoutenances");
    if (!table) return;

    table.innerHTML = `
        <tr>
            <th>Étudiant</th><th>Filière</th><th>Encadrant</th><th>Date</th><th>Heure</th><th>Salle</th><th>Président</th><th>Actions</th>
        </tr>
    `;

    soutenances.forEach((s, index) => {
        table.innerHTML += `
            <tr>
                <td>${s.etudiant}</td>
                <td>${s.filiere}</td>
                <td>${s.encadrant}</td>
                <td>${s.date}</td>
                <td>${s.heure}</td>
                <td>${s.salle}</td>
                <td>${s.jury.president}</td>
                <td><button onclick="supprimerSoutenancePlanning(${index})">Supprimer</button></td>
            </tr>
        `;
    });
}

function supprimerSoutenancePlanning(index) {
    if (confirm("Voulez-vous vraiment supprimer cette soutenance ?")) {
        soutenances.splice(index, 1);
        sauvegarderDonnees();
        afficherSoutenancesPlanning();
        afficherDashboard();
    }
}

chargerDonnees();
affecterProfesseurs();
