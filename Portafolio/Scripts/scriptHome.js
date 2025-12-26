fetch("headerHome.html")
  .then(res => res.text())
  .then(data => document.getElementById("headerHome").innerHTML = data);

fetch("contenidoHome.html")
  .then(res => res.text())
  .then(data => document.getElementById("contenidoHome").innerHTML = data);

fetch("footerHome.html")
  .then(res => res.text())
  .then(data => document.getElementById("footerHome").innerHTML = data);