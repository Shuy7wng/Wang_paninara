const panini = [
  { nome: "Classico", descrizione: "Pane, hamburger, lattuga e pomodoro.", img: "https://via.placeholder.com/230x150?text=Classico", prezzo: 9.50 },
  { nome: "Vegano", descrizione: "Burger vegetale, insalata e maionese vegan.", img: "https://via.placeholder.com/230x150?text=Vegano", prezzo: 9.00 },
  { nome: "Doppio", descrizione: "Due hamburger e doppio formaggio.", img: "https://via.placeholder.com/230x150?text=Doppio", prezzo: 10.00 },
  { nome: "Piccante", descrizione: "Hamburger con salsa piccante e jalapeños.", img: "https://via.placeholder.com/230x150?text=Piccante", prezzo: 10.00 },
  { nome: "BBQ", descrizione: "Burger con bacon croccante e salsa BBQ.", img: "https://via.placeholder.com/230x150?text=BBQ", prezzo: 10.00 },
  { nome: "Gourmet", descrizione: "Pane artigianale e ingredienti premium.", img: "https://via.placeholder.com/230x150?text=Gourmet", prezzo: 12.00 },
  { nome: "Fish Burger", descrizione: "Filetto di pesce croccante e salsa tartara.", img: "https://via.placeholder.com/230x150?text=Fish", prezzo: 11.00 }
];

const extraPrezzi = {
  "Formaggio": 1.50,
  "Bacon": 1.50,
  "Salsa BBQ": 1.00,
  "Cipolla Caramellata": 1.00
};

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("paniniContainer");
  const modal = document.getElementById("paninoModal");
  const nomeEl = document.getElementById("modalNome");
  const descrEl = document.getElementById("modalDescrizione");
  const extraContainer = modal.querySelector(".extra-options");
  const addToCartBtn = document.getElementById("addToCart");
  const nomeInput = document.getElementById("nome");
  const dataInput = document.getElementById("data_ora");
  const cartCount = document.getElementById("cart-count");

  let paninoSelezionato = null;

  panini.forEach(p => {
    const card = document.createElement("div");
    card.className = "panino-card";
    card.innerHTML = `<img src="${p.img}" alt="${p.nome}"><h3>${p.nome}</h3>`;
    card.addEventListener("click", () => {
      paninoSelezionato = p;
      nomeEl.textContent = p.nome;
      descrEl.textContent = `${p.descrizione}\nPrezzo base: €${p.prezzo.toFixed(2)}`;

      extraContainer.innerHTML = '';
      for (let extra in extraPrezzi) {
        const label = document.createElement('label');
        label.innerHTML = `<input type="checkbox" value="${extra}"> ${extra} (€${extraPrezzi[extra].toFixed(2)})`;
        extraContainer.appendChild(label);
      }

      modal.style.display = "block";
    });
    container.appendChild(card);
  });

  window.chiudiDettagli = () => { modal.style.display = "none"; };
  window.addEventListener("click", e => { if(e.target === modal) chiudiDettagli(); });

  addToCartBtn.addEventListener("click", () => {
    const nomeUtente = nomeInput.value.trim();
    const dataOrdine = dataInput.value.trim();

    if(nomeUtente.length < 3){ alert("Inserisci un nome valido."); return; }
    if(!dataOrdine){ alert("Inserisci data e ora dell'ordine."); return; }
    if(!paninoSelezionato) return;

    const extraSelezionati = Array.from(extraContainer.querySelectorAll("input:checked")).map(cb => cb.value);
    let prezzoExtra = extraSelezionati.reduce((acc, val) => acc + (extraPrezzi[val] || 0), 0);
    const prezzoTotale = paninoSelezionato.prezzo + prezzoExtra;

    fetch("carrello.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: paninoSelezionato.nome,
        extra: extraSelezionati,
        prezzo: prezzoTotale,
        nomeUtente: nomeUtente,
        dataOrdine: dataOrdine
      })
    })
    .then(()=> {
      cartCount.textContent = parseInt(cartCount.textContent)+1;
      chiudiDettagli();
    })
    .catch(err => console.error(err));
  });

  cartCount.textContent = 0;
});
