const form = document.querySelector(".form");
const input = document.querySelector(".input");
const list = document.querySelector(".list");
const search = document.querySelector(".search");

const API_URL = "http://localhost:8080/api/v1";
let token = "";

async function loginOl() {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: "admin",
      password: "123456"
    })
  });

  const data = await response.json();
  token = data.token;
}

async function listeyiGoster() {
  list.innerHTML = "";

  const response = await fetch(`${API_URL}/todos`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const listArray = await response.json();

  listArray.forEach(function (gorev) {
    const li = document.createElement("li");
    li.innerText = gorev.title;

    if (gorev.completed === true) {
      li.classList.add("secildi");
    }

    const checkIcon = document.createElement("i");
    checkIcon.classList.add("fa-regular", "fa-circle-check");

    const editIcon = document.createElement("i");
    editIcon.classList.add("fa-solid", "fa-pen-to-square");

    const trashIcon = document.createElement("i");
    trashIcon.classList.add("fa-solid", "fa-trash-can");

    li.appendChild(checkIcon);
    li.appendChild(editIcon);
    li.appendChild(trashIcon);
    list.appendChild(li);

    checkIcon.addEventListener("click", async function () {
      await fetch(`${API_URL}/todos/${gorev.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          title: gorev.title,
          completed: !gorev.completed
        })
      });

      listeyiGoster();
    });

    editIcon.addEventListener("click", async function () {
      const yeniMetin = prompt("Görevi düzenleyin:", gorev.title);

      if (yeniMetin !== null && yeniMetin.trim() !== "") {
        await fetch(`${API_URL}/todos/${gorev.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            title: yeniMetin.trim(),
            completed: gorev.completed
          })
        });

        listeyiGoster();
      }
    });

    trashIcon.addEventListener("click", async function () {
      await fetch(`${API_URL}/todos/${gorev.id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      listeyiGoster();
    });
  });

  filtrele();
}

async function gorevEkle() {
  if (input.value.trim() === "") {
    return;
  }

  await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({
      title: input.value.trim(),
      completed: false
    })
  });

  input.value = "";
  listeyiGoster();
}

function filtrele() {
  const arananKelime = search.value.toLowerCase();
  const tumLiElemanlari = document.querySelectorAll(".list li");

  tumLiElemanlari.forEach(function (li) {
    const gorevMetni = li.childNodes[0].textContent.toLowerCase().trim();

    if (gorevMetni.includes(arananKelime)) {
      li.style.display = "block";
    } else {
      li.style.display = "none";
    }
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  gorevEkle();
});

search.addEventListener("input", function () {
  filtrele();
});

async function baslat() {
  await loginOl();
  await listeyiGoster();
}

baslat();