

const State = {
    solde: 25000,
    dernierRevenu: 5000,
    historique: [
        { date: "18/12/2025", type: "Salaire", montant: 5000, isNegative: false }
    ]
};


function updateUI() {
    
    document.getElementById('solde-montant').textContent = `${State.solde} FCFA`;
    document.getElementById('dernier-revenu').textContent = `+ ${State.dernierRevenu} FCFA`;

    // Mettons a jour la table d'historique

    const listElement = document.getElementById('liste-historique');
    listElement.innerHTML = ""; 

    State.historique.forEach(item => {
        const row = document.createElement('tr');
        row.style.borderBottom = "1px solid #eee";
        
        const color = item.isNegative ? "#d63031" : "#28a745";
        const prefix = item.isNegative ? "-" : "+";

        row.innerHTML = `
            <td style="padding: 12px;">${item.date}</td>
            <td style="padding: 12px;">${item.type}</td>
            <td style="padding: 12px; font-weight: bold; color: ${color};">
                ${prefix} ${Math.abs(item.montant)} FCFA
            </td>
        `;
        listElement.appendChild(row);
    });
}

// Pour les transfert
document.getElementById('form-transfert').addEventListener('submit', function(e) {
    e.preventDefault();
    const montant = parseInt(document.getElementById('t-montant').value);
    const nom = document.getElementById('t-nom').value;

    if (montant > State.solde) {
        alert("Solde insuffisant pour ce virement !");
        return;
    }

    // Gerons les etats des soldes et montant
    State.solde -= montant;
    State.historique.unshift({
        date: new Date().toLocaleDateString(),
        type: `Virement vers ${nom}`,
        montant: montant,
        isNegative: true
    });

    updateUI();
    this.reset();
});

// Retrait
document.getElementById('form-retrait').addEventListener('submit', function(e) {
    e.preventDefault();
    const montant = parseInt(document.getElementById('r-montant').value);

    if (montant > State.solde) {
        alert("Action impossible : fonds insuffisants.");
        return;
    }

    State.solde -= montant;
    State.historique.unshift({
        date: new Date().toLocaleDateString(),
        type: "Retrait Guichet",
        montant: montant,
        isNegative: true
    });

    updateUI();
    this.reset();
});

// Lancement initial
updateUI();