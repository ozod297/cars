import { BASE_URL } from "./constants.js";
import { formEdit, editModal } from "./html-selection.js";
import { getData } from "./main.js";
export function editCar(el, id) {
  const token = localStorage.getItem("access_token");
  const refresh_token = localStorage.getItem("refresh_token");
  let card = el.closest(".card");
  //   boshlangich mashina malumotlari
  const title = card.querySelector(".card-title").textContent;
  const country = card.querySelector("#car-country").textContent;
  const description = card.querySelector("#car-description").textContent;
  let category = card
    .querySelector("#car-country")
    .textContent.trim()
    .toLowerCase();
  console.log(category);
  let color = card.querySelector("#car-color").style.backgroundColor;
  //   const color = card.querySelector("#country").textContent;
  function rgbToHex(rgb) {
    const result = rgb.match(/\d+/g).map((num) => Number(num));
    return "#" + result.map((n) => n.toString(16).padStart(2, "0")).join("");
  }
  // console.log();
  // inputning boshlangich malumotlari
  formEdit["name"].value = title;
  formEdit["country"].value = country;
  formEdit["description"].value = description;
  formEdit.elements["category"].value = category;
  formEdit.elements["color"].value = rgbToHex(color);
  async function editCarData(data, id) {
    console.log(data);
    console.log(id);

    async function editAsk(id) {
      console.log(id);

      return await fetch(`${BASE_URL}/cars/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
    }
    async function getNewAccessToken(refresh_token) {
      try {
        const response = await fetch(`${BASE_URL}/auth/refresh-token`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refresh_token: refresh_token }),
        });
        if (response.ok) {
          let data = await response.json(response);
          localStorage.setItem("token", data.access_token);
          getData();
        } else {
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("token");
          loginButton.textContent = "Login";
        }
      } catch (error) {
        console.log(error);
      }
    }
    try {
      let res = await editAsk(id);
      if (res.ok) {
        location.reload();
        editModal.close();
      } else {
        let error = new Error();
        error.status = res.status;
        throw error;
      }
    } catch (error) {
      if (error.status === 403) {
        getNewAccessToken(refresh_token);
      }
    }
  }

  // update funksiyasi
  formEdit.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(formEdit);
    const dataObj = Object.fromEntries(formData);
    editCarData(dataObj, id);
  });
}
