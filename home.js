// Landing page only: fill in the bestsellers
document.getElementById("bestsellers").innerHTML =
    BESTSELLERS.map(id => cardHTML(byId(id))).join("");