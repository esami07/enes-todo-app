const form = document.querySelector(".form");
const input = document.querySelector(".input");
const list = document.querySelector(".list");
const search = document.querySelector(".search");

let listArray = JSON.parse(localStorage.getItem("listArray")) || [];

listeyiGoster();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  gorevEkle();
});

search.addEventListener("input", function () {
  filtrele();
});

function gorevEkle() {
  if (input.value.trim() === "") {
    return;
  }

  const yeniGorev = {
    text: input.value,
    completed: false
  };

  listArray.push(yeniGorev);

  localStorageKaydet();
  listeyiGoster();

  input.value = "";
}

function listeyiGoster() {
  list.innerHTML = "";

  listArray.forEach(function (gorev, index) {
    const li = document.createElement("li");
    li.innerText = gorev.text;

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

    checkIcon.addEventListener("click", function () {
      listArray[index].completed = !listArray[index].completed;
      localStorageKaydet();
      listeyiGoster();
    });

    editIcon.addEventListener("click", function () {
      const yeniMetin = prompt("Görevi düzenleyin:", listArray[index].text);

      if (yeniMetin !== null && yeniMetin.trim() !== "") {
        listArray[index].text = yeniMetin.trim();
        localStorageKaydet();
        listeyiGoster();
      }
    });

    trashIcon.addEventListener("click", function () {
      listArray.splice(index, 1);
      localStorageKaydet();
      listeyiGoster();
    });
  });

  filtrele();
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

function localStorageKaydet() {
  localStorage.setItem("listArray", JSON.stringify(listArray));
}