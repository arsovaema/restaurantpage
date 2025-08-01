import "./styles.css";
import sushi from "./sushi.png";
import hamburger from "./hamburger.png";
import salad from "./salad.png";
const content = document.getElementById("content");

function setContent(html) {
  content.innerHTML = html;
}
function loadHome() {
  setContent(`<p>Welcome to our ALLUCANEAT restaurant</p>
      <p>The rules are simple:</p>
      <p>1. You pay 15 euros to get in and you eat as much as you want</p>
      <p>2. If you can't finish eating what u ordered you have to pay a fine.</p>`);
  const img1 = document.createElement("img");
  const img2 = document.createElement("img");
  const img3 = document.createElement("img");
  img1.src = sushi;
  img1.classList.add("img1");
  document.getElementById("content").appendChild(img1);
  img2.src = hamburger;
  img2.classList.add("img2");
  document.getElementById("content").appendChild(img2);
  img3.src = salad;
  img3.classList.add("img3");
  document.getElementById("content").appendChild(img3);
}

function loadMenu() {
  setContent(`
        <h2>Menu</h2>
        <ul>
        <li>Sushi</li>
        <li>Hamburger</li>
        <li>Salad</li>
        </ul>
        
        `);
}
function loadAbout() {
  setContent(`
        <p>Reserve your table now!</p>
        <p>Call us on 072529952</p>
        <p>Or text us on instagram:allucaneatyay</p>`);
}
document.getElementById("homeBtn").addEventListener("click", loadHome);
document.getElementById("menuBtn").addEventListener("click", loadMenu);
document.getElementById("aboutBtn").addEventListener("click", loadAbout);
loadHome();
