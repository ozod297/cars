import "./filter.js";

import { checkAuth } from "./checkAuth.js";
import { BASE_URL } from "./constants.js";
import { delete_car } from "./delete.js";
import { editCar } from "./editCar.js";
import { editModal, modal, modalDesc, registerBtn } from "./html-selection.js";
import { renderUI } from "./renderUI.js";
import { skleton } from "./skleton.js";

if (checkAuth()) {
  registerBtn.textContent = "Logout";
} else {
  registerBtn.textContent = "Login";
}

export async function getData() {
  try {
    skleton(true);
    const response = await fetch(`${BASE_URL}/cars`);
    if (!response.ok) {
      const err = new Error(`HTTP error ${response.status}`);
      err.status = response.status;
      throw err;
    }
    const { data } = await response.json();
    console.log(data);

    renderUI(data);
  } catch (error) {
    if (error && error.status === 404) {
      alert("Something went wrong, please try again.");
    } else {
      console.error(error);
    }
  } finally {
    skleton(false);
  }
}

getData();

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-icon")) {
    if (checkAuth()) {
      delete_car(e.target, e.target.id);
    } else {
      modalDesc.textContent = "o'chirish uchun ro'yxatdan o'tin";
      modal.showModal();
    }
  }
  if (e.target.classList.contains("edit-icon")) {
    if (checkAuth()) {
      editCar(e.target, e.target.id);
      editModal.showModal();
    } else {
      modalDesc.textContent = "o'zgartirish uchun ro'yxatdan o'tin";
      modal.showModal();
    }
  }
  if (e.target.classList.contains("info")) {
    // console.log("bu info");
    const id = e.target.id;
    location.href = `/pages/info.html?id=${id}`;
  }
});
registerBtn.addEventListener(`click`, () => {
  if (checkAuth()) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    registerBtn.textContent = "Login";
  } else {
    location.href = "/pages/login.html";
  }
});
