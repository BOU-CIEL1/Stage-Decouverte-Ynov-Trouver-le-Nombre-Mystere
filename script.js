function getRandomInt(max)
{
  return Math.floor(Math.random() * max);
}

let nombreMystere = getRandomInt(100);
let essais = 0;

function verifier()
{
  const input = document.getElementById("guess-input");
  const number = input.value;
  input.value = "";
  
  if (number > nombreMystere)
  {
    essais++;
    document.getElementById("message").innerText = "Trop grand. Réésaie!"
  }
  else if (number < nombreMystere)
  {
    essais++;
    document.getElementById("message").innerText = "Trop petit. Réésaie!"
  }
  else
  {
    document.getElementById("message").innerText = "Bravo t'as gagné!"
  }
  document.getElementById("compteur").innerText = essais;
}

function reset()
{
  essais = 0;
  document.getElementById("message").innerText = "Nouvelle Partie!"
  document.getElementById("compteur").innerText = essais;
}
