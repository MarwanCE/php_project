let soutenances = [];

function afficherSoutnance() {
    const table = document.getElementById("Soutenances");

    table.innerHTML = `
        <tr>
            <th>Étudiant</th><th>Filière</th><th>Encadrant</th><th>Date</th><th>Salle</th><th>Président</th>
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