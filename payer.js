
const nom = document.getElementById("btq");
const montantInput = document.getElementById("mntbtn");
const payerbtn = document.getElementById("btnpayer");

const user = JSON.parse(sessionStorage.getItem("current"));

payerbtn.addEventListener("click", payer);


function payer() {

  const montant = Number(montantInput.value);
  checkUser(user)
    .then(() => checkSolde(montant))
    .then((nvSolde) => updateSolde(nvSolde, montant))
    .then(() => {
      alert("paiement effectue ");
      window.location.href = "/src/view/dashboard.html";
    })
    .catch((error) =>{alert(error);
window.location.href = "/src/view/dashboard.html"});
}

function checkUser(user) {
  return new Promise((resolve, reject) => {
    if (user) {
      resolve(" user ok");
    } else {
      reject("Erreur : utilisateur non trouvé");
    }
  });
}
function checkSolde(montant) {
  return new Promise((resolve, reject) => {
    if (user.balance < montant) {
      reject("Solde insuffisant");
    } else {
      resolve(user.balance - montant);
    }
  });
}
function updateSolde(nvSolde, montant) {
  return new Promise((resolve) => {
    user.balance = nvSolde;
    user.transition.push({
      date: new Date().toLocaleDateString(),
      title: nom.value,
      type: "-",
      amount: montant
    });

    sessionStorage.setItem("current", JSON.stringify(user));
    resolve();
  });
}

