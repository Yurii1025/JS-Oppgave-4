/*=======================We get access to page elements==========================*/
let inNum = document.getElementById('input');
let btn = document.getElementById('inpt-btn');
let lngth = document.getElementById('length');
let vol = document.getElementById('volume');
let mass = document.getElementById('mass');
let res = document.getElementById("res-btn");
let butn = document.getElementById("toggle-btn");
let box = document.getElementById("box");
let icon = document.getElementById("icon");
let buttn = document.getElementById("theme_switch");

/*=======================Show/Hide converter (change button text)==========================*/
butn.addEventListener("click", () => {
  box.classList.toggle("fade");
  butn.textContent = butn.textContent === "Show converter" ? "Hide converter" : "Show converter";
  });

/*=======================Add resultat to HTML==========================*/
btn.addEventListener('click', function convert () {
    lngth.innerHTML += `<p class="p-t">${inNum.value} meters = ${(inNum.value * 3.281).toFixed(3)} feets | ${inNum.value} feets = ${(inNum.value / 3.281).toFixed(3)} meters</p>`;
    vol.innerHTML += `<p class="p-t">${inNum.value} liters = ${(inNum.value * 0.264).toFixed(3)} gallons | ${inNum.value} gallons = ${(inNum.value * 3.7854).toFixed(3)} liters</p>`;
    mass.innerHTML += `<p class="p-t">${inNum.value} kilos = ${(inNum.value * 2.204).toFixed(3)} pounds | ${inNum.value} pounds = ${(inNum.value / 2.204).toFixed(3)} kilos</p>`;
    console.log(inNum.value);
})
res.addEventListener('click', function () {
    // Delete all <p> with class "p-t"
    const paragraphs = document.querySelectorAll('.p-t');
    paragraphs.forEach(p => p.remove());
    inNum.value = null;
});

/*=======================Dark mode==========================*/
buttn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  // Save choise
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}