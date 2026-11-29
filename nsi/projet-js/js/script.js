data = [
  {"name": "Framework Laptop 13 Pro", "price": 2200, "image_path": "products/produit1.jpg" },
  {"name": "Airpods Pro 2", "price": 200, "image_path": "products/produit2.jpg" },
  {"name": "Calculatrice Numworks", "price": 80, "image_path": "products/produit3.jpg" },
  {"name": "RTX 5090", "price": 7500, "image_path": "products/produit4.jpg" },
  {"name": "Flipper Zero", "price": 169, "image_path": "products/produit5.jpg" },
  {"name": "Raspberry Pi Pico", "price": 5, "image_path": "products/produit6.jpg" },
  {"name": "Google Pixel 7a", "price": 300, "image_path": "products/produit7.jpg" },
  {"name": "Cruicial 128GB RAM", "price": 5000, "image_path": "products/produit8.jpg" },
  {"name": "Super t-shirt", "price": 17, "image_path": "products/produit9.jpg" },
  {"name": "triscut originals", "price": 4, "image_path": "products/produit10.jpg" },
  {"name": "GTA6 Ultimate Edition", "price": 100, "image_path": "products/produit11.jpg" },
];

function random_products() {
  const uniqueNumbers = new Set(); // nouveau dictionaire

  while (uniqueNumbers.size < 4) { // repeter 4 fois
    const randomNumber = Math.floor(Math.random() * data.length); // choisir un nombre entre 0 et 10
    uniqueNumbers.add(data[randomNumber]); // ajouter ce nombre au dictionaire
  }

  var produits_choisis = Array.from(uniqueNumbers); // creer le array
  return produits_choisis; // retourner la valeur
}

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let essais = 20;
let serie = [];
let solved = [0, 0, 0, 0];

let last_guess=[-1,-1,-1,-1];

let startTime = 0;
let timerInterval = null;

const inputs = document.querySelectorAll('.text_price');

function startTimer() {
  startTime = performance.now();
  timerInterval = setInterval(() => {
    const elapsed = (performance.now() - startTime) / 1000;
    document.getElementById("timer").textContent = elapsed.toFixed(2) + "s";
  }, 30);
}

function stopTimer() {
  clearInterval(timerInterval);
  return ((performance.now() - startTime) / 1000).toFixed(2);
}

function focusNextInput() {
  const nextInput = Array.from(inputs).find(input => !input.disabled);
  if (nextInput) {
    nextInput.focus();
  }
}

function animateInput(correct, input_id) {
  if (correct) {
    input_id.classList.remove("pop")
    void input_id.offsetWidth;
    input_id.classList.add("pop")
  } else {
    input_id.classList.remove("shake")
    void input_id.offsetWidth;
    input_id.classList.add("shake")
  }
}

async function pick_random() { // fonction asynchrone
  document.getElementById("reload").disabled = true;
  serie = random_products(); // utilise la fonction d'avant

  for (var i = 0; i < 4; i++) { // repeter 4 fois
    const imgId = "img" + (i + 1); // variable pour l'element html de l'image
    const imgPath = serie[i]["image_path"]; // chemin d'access pour l'image
    const imgTitle = serie[i]["name"]; // titre pour l'image

    const labelId = "product_name" + (i + 1); // variable pour l'element du nom

    document.getElementById(imgId).src = imgPath; // remplace mystere par l'image
    document.getElementById(imgId).title = imgTitle; // ajoute le titre
    document.getElementById(labelId).textContent = imgTitle; // texte du titre
    document.getElementById(labelId).style.visibility = "visible"; // visibilite du titre
    await wait(750); // attente de 3/5 de seconde (750ms)
  }
  document.getElementById("inputs").style.visibility = "visible"; // montrer les boites d'entree
  document.getElementById("buttons_row").style.visibility = "visible"; // montrer les boutons
  focusNextInput(); // mettre le curseur sur la premiere boite d'entree
  startTimer(); // commencer le timer speedrun
}

function check_price(product_number, price) {
  var real_price = serie[product_number].price;
  var element = document.getElementById("answer" + (product_number + 1));
  var input = document.getElementById("input" + (product_number + 1));

  if (last_guess[product_number] == price) {
    animateInput(false, input);
    element.style.visibility = "visible";
    element.textContent = "Déjà deviné...";
    element.style.color = "black";
    input.select();
    return;
  };
  last_guess[product_number] = price;

  essais--;
  document.getElementById("lives").innerHTML = `<b>${essais}</b> essais restants...`;

  if (price == real_price) {
    animateInput(true, input);
    solved[product_number] = 1;
    element.textContent = "C'est le juste prix !!!!";
    element.style.color = "green";
    input.style.borderColor = "green";
    input.disabled = true;
    document.querySelectorAll(".check_btn")[product_number].disabled = true;
    focusNextInput();
  } else if (price > real_price) {
    animateInput(false, input);
    element.textContent = "C'est moins !";
    element.style.color = "red";
    input.select();
  } else {
    animateInput(false, input);
    element.textContent = "C'est plus !";
    element.style.color = "red";
    input.select();
  }
  element.style.visibility = "visible";
  if (JSON.stringify(solved) === '[1,1,1,1]') {
    endgame(true);
  } else if (essais <= 0) {
    endgame(false);
    return
  }
}

async function endgame(win) {
  const finalTime = stopTimer();
  if (win) {
    document.getElementById("big-text-content").style.color = "#328d26";
    document.getElementById("big-text-content").textContent = `VOUS AVEZ GAGNÉ EN ${finalTime}s!!!`;
  } else {
    document.getElementById("big-text-content").style.color = "#b42c2cff";
    document.getElementById("big-text-content").textContent = "VOUS AVEZ PERDU...";
  }
  inputs.forEach(input => input.disabled = true);
  document.querySelectorAll(".check_btn").forEach(btn => btn.disabled = true);
  document.getElementById("big-text").style.display = "flex";
  await wait(3000)
  document.getElementById("big-text").style.display = "none";

  essais = 20
  startTime = 0
  document.getElementById("lives").innerHTML = `<b>${essais}</b> essais restants...`;

  solved = [0, 0, 0, 0];
  last_guess = [-1, -1, -1, -1];

  document.getElementById("reload").disabled = false;
  document.getElementById("timer").textContent = "00:00.00";
  document.getElementById("inputs").style.visibility = "hidden";
  document.getElementById("buttons_row").style.visibility = "hidden";
  inputs.forEach(input => {
    input.value = "";
    input.disabled = false;
    input.style.borderColor = "";
    input.classList.remove("pop", "shake");
  });
  document.querySelectorAll(".answer").forEach((el) => { el.style.visibility = "hidden"; });
  document.querySelectorAll(".check_btn").forEach((el) => { el.disabled = false; });
  document.querySelectorAll(".product_name").forEach((el) => { el.style.visibility = "hidden"; });
  document.querySelectorAll(".products").forEach((el) => { el.src = "mystere.gif"; });
}

function check_answer(product_number) {
  const input = document.getElementById("input" + (product_number + 1));
  const guess = parseFloat(input.value);
  if (input.disabled || essais <= 0 || isNaN(guess) || guess <= 0) {
    return;
  };
  check_price(product_number, guess);
}

inputs.forEach((input) => {
  input.addEventListener('keydown', function (event) { // attend l'appui de "entree" sur la boite input
    if (event.key === 'Enter') {
      event.preventDefault(); // ignore l'utilisation normale du bouton entree
      const guess = parseFloat(this.value); // comme la fonction int() en python
      if (essais <= 0 || isNaN(guess) || guess <= 0) return; // ignore les essais invalides
      check_price(this.dataset.param - 1, guess); // execute la fonction principale
    }
  });
});

// super texte dans la console
const _3d = (color, shadow) => `font-family: 'JetBrains Mono', 'SF Mono', 'Roboto Mono', 'Cascadia Code', monospace; font-size: 3em; font-weight: 700; color: ${color}; text-shadow: 1px 1px 1px ${shadow}, 1px 2px 1px ${shadow}, 1px 3px 1px ${shadow}, 1px 4px 1px ${shadow}, 1px 5px 1px ${shadow}, 1px 13px 6px rgba(16,16,16,0.4), 1px 22px 10px rgba(16,16,16,0.2), 1px 25px 35px rgba(16,16,16,0.2), 1px 30px 60px rgba(16,16,16,0.4); padding: 10px 0`
console.log("%cbienvenue au %cj%cu%cs%ct%ce %cp%cr%ci%cx%c  \n%cet les dev tools", _3d("#4680ff", "#1c50be"), _3d("#ff6b6b", "#8b2e2e"), _3d("#ffa94d", "#7a4e1a"), _3d("#ffd43b", "#7a6010"), _3d("#69db7c", "#2a6b38"), _3d("#4dabf7", "#1a5a8a"), _3d("#748ffc", "#2a3a8a"), _3d("#9775fa", "#3d2a7a"), _3d("#da77f2", "#6a2a7a"), _3d("#f783ac", "#7a2a4a"), _3d("#ff6b6b", "#8b2e2e"), "position: absolute; top: 50%; right: 50%; transform: translate(50%,-50%); font-family: 'JetBrains Mono', 'SF Mono', 'Roboto Mono', 'Cascadia Code', monospace; font-size: 2em; font-weight: 700; font-style: italic; color: #f59e0b; text-shadow: 1px 1px 1px #72582a, 1px 2px 1px #72582a, 1px 3px 1px #72582a, 1px 4px 1px #72582a, 1px 5px 1px #72582a, 1px 13px 6px rgba(16,16,16,0.4), 1px 22px 10px rgba(16,16,16,0.2), 1px 25px 35px rgba(16,16,16,0.2), 1px 30px 60px rgba(16,16,16,0.4);padding:10px",);
