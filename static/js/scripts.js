// function getCookie(nombre) {
//   let nom = nombre + "=";
//   let decodCookie = decodeURIComponent(document.cookie);
//   let x = decodCookie.split(";");
//   for (let i = 0; i < x.length; i++) {
//     let cookie = x[i].trim();
//     if (cookie.indexOf(nom) === 0) {
//       return cookie.substring(nom.length, cookie.length);
//     }
//   }
//   return "";
// }

// function setCookie(nombre, val) {
//   document.cookie = nombre + "=" + val + ";";
// }

// Crear/establecer una cookie

// Esta función establece una cookie con un nombre, valor y duración opcional en días
function setCookie(name, value, days) {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

// Leer una cookie
function getCookie(name) {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

const select_font = document.getElementById("font");
const text = document.getElementById("text");
const select = document.getElementById("color");
const texto_title = document.getElementById("texto-title");
const button_theme = document.getElementById("theme");

fetch("/getColor")
  .then((res) => res.json())
  .then((data) => {
    text.style.color = data.color;
  });

fetch("/getFont")
  .then((res) => res.json())
  .then((data) => {
    text.style.fontFamily = data.font;
  });

// let colorSelect = getCookie("color");
// if (colorSelect !== "") {
//   text.style.color = colorSelect;
//   select.value = colorSelect;
// }

select.addEventListener("change", function () {
  let col = select.value;
  fetch(`/setColor/${col}`, { method: "POST" })
    .then((res) => res.json)
    .then((data) => {
      text.style.color = col;
      console.log(`Color cambiado a ${col}`);
    });
  // text.style.color = col;
  // setCookie("color", col);
});

select_font.addEventListener("change", function () {
  let font = select_font.value;
  fetch(`/setFont/${font}`, { method: "POST" })
    .then((res) => res.json())
    .then((data) => {
      text.style.fontFamily = font;
      console.log(`Fuente Cambiada a ${font}`);
    });
});

function changeTheme() {
  const body = document.body;
  const isdark = body.classList.contains("dark-theme");

  if (isdark) {
    body.classList.remove("dark-theme");
    setCookie("theme", "light", 365);
  } else {
    body.classList.add("dark-theme");
    setCookie("theme", "dark", 365);
  }
}

function loadTheme() {
  const savedTheme = getCookie("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }
}

document.addEventListener("DOMContentLoaded", loadTheme);

document.querySelectorAll(".urls a").forEach((el) => {
  el.addEventListener("click", function (e) {
    e.preventDefault();
    visited(el);
  });
});

function visited(el) {
  const url = el.href;
  const text = el.innerText.trim();
  const icon = el.querySelector("i")?.className || "";

  fetch("/visited", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, text, icon }),
  }).then(() => {
    window.location.href = url;
  });
}