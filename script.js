function openLetter() {
  document.getElementById("flap").style.transform = "rotateX(180deg)";
  document.getElementById("letter").style.transform = "translateY(-40px)";
  document.getElementById("letter").style.opacity = "1";
}

function closeLetter() {
  document.getElementById("flap").style.transform = "rotateX(0deg)";
  document.getElementById("letter").style.transform = "translateY(70px)";
  document.getElementById("letter").style.opacity = "0";
}