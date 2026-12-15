// ====== À MODIFIER ======
// Votre numéro WhatsApp : indicatif pays + numéro, sans "+" ni espaces (Sénégal = 221)
const NUMERO_WHATSAPP = "777482768";

// Vos produits : ajoutez, supprimez ou modifiez les lignes ci-dessous.
// Les prix et caractéristiques sont des exemples.
const produits = [
  { marque: "Dell", nom: "Precision 7510", cpu: "Intel Core i7", ram: "16 Go", stockage: "SSD 256 Go", etat: "Testé, batterie OK", prix: 285000 },
  { marque: "Dell", nom: "Latitude 5490", cpu: "Intel Core i5", ram: "8 Go", stockage: "SSD 256 Go", etat: "Testé, batterie OK", prix: 180000 },
  { marque: "HP", nom: "EliteBook 840 G5", cpu: "Intel Core i5", ram: "8 Go", stockage: "SSD 256 Go", etat: "Testé, clavier neuf", prix: 195000 },
  { marque: "HP", nom: "ProBook 450 G6", cpu: "Intel Core i3", ram: "4 Go", stockage: "HDD 500 Go", etat: "Testé", prix: 120000 },
  { marque: "Lenovo", nom: "ThinkPad T480", cpu: "Intel Core i5", ram: "16 Go", stockage: "SSD 512 Go", etat: "Testé, batterie OK", prix: 225000 },
  { marque: "Lenovo", nom: "ThinkPad E470", cpu: "Intel Core i3", ram: "8 Go", stockage: "SSD 128 Go", etat: "Testé", prix: 135000 }
];
// ========================

const grille = document.getElementById("grid");
const filtres = document.getElementById("filters");
const formatPrix = n => n.toLocaleString("fr-FR") + " FCFA";

function lienWhatsApp(texte) {
  return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texte);
}

function afficher(marque) {
  grille.innerHTML = "";
  produits
    .filter(p => marque === "Toutes" || p.marque === marque)
    .forEach(p => {
      const carte = document.createElement("article");
      carte.className = "produit";
      carte.innerHTML = `
        <span class="marque">${p.marque}</span>
        <h2>${p.nom}</h2>
        <ul class="specs">
          <li>${p.cpu}</li>
          <li>${p.ram} de RAM</li>
          <li>${p.stockage}</li>
        </ul>
        <span class="etat">${p.etat}</span>
        <span class="prix">${formatPrix(p.prix)}</span>
        <a class="commande" target="_blank" rel="noopener"
           href="${lienWhatsApp("Bonjour, je suis intéressé par le " + p.marque + " " + p.nom + " à " + formatPrix(p.prix) + ".")}">
          Commander sur WhatsApp
        </a>`;
      grille.appendChild(carte);
    });
}

function creerFiltres() {
  const marques = ["Toutes", ...new Set(produits.map(p => p.marque))];
  marques.forEach((m, i) => {
    const b = document.createElement("button");
    b.textContent = m;
    b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      filtres.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      afficher(m);
    });
    filtres.appendChild(b);
  });
}

document.getElementById("contactLink").href = lienWhatsApp("Bonjour, j'ai une question sur vos ordinateurs.");
creerFiltres();
afficher("Toutes");
