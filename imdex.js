const elform = document.querySelector(".form");
const elha = document.querySelector(".spanha");
const elyoq = document.querySelector(".spanyoq");
const elharorat = document.querySelector(".harorat");
const elrain = document.querySelector(".yomgir");
const elzal = document.querySelector(".zal");
const elnatija = document.querySelector(".h1");

function tekshir() {
  const haroratValue = elharorat.value.trim();

  if (haroratValue === "") {
    elnatija.textContent = "Iltimos, harorat kiriting!";
    elnatija.style.color = "gray";
    return;
  }

  const havoinput = Number(elharorat.value);
  const yomgirbor = elrain.checked;
  const zalochiq = elzal.checked;
  
  let result = "";

  if (havoinput < 5) {
    result = "Yo'q";
    elnatija.style.color = "red";
  } else if (havoinput >= 5 && havoinput <= 30) {
    if (!yomgirbor) {
      result = "Ha";
      elnatija.style.color = "green";
    } else if (zalochiq) {
      result = "Ha";
      elnatija.style.color = "green";
    } else {
      result = "Yo'q";
      elnatija.style.color = "red";
    }
  } else {
    result = "Yo'q";
    elnatija.style.color = "red";
  }
  elnatija.textContent = result;
}
elharorat.addEventListener("input", tekshir);
elrain.addEventListener("change", tekshir);
elzal.addEventListener("change", tekshir);
