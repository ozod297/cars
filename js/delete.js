import { BASE_URL } from "./constants.js";
import { getData } from "./main.js";

export async function delete_car(el, id) {
  const card = el.closest(".card");
  const parentElement = card.parentNode;
  const nextSibling = card.nextElementSibling;

  const trashIcon = el.querySelector("#tresh-icon");
  const relodIcon = el.querySelector("#relod-icon");

  const access_token = localStorage.getItem("access_token");
  console.log("so'rov ketdi");

  try {
    trashIcon.classList.add("hidden");
    relodIcon.classList.remove("hidden");

    const response = await fetch(`${BASE_URL}/cars/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    if (response.ok) {
      parentElement.removeChild(card);
    } else {
      const error = new Error();
      error.status = response.status;
      throw error;
    }
  } catch (error) {
    if (nextSibling) {
      parentElement.insertBefore(card, nextSibling);
    } else {
      parentElement.append(card);
    }
  } finally {
    console.log(" so'rov tugadi");
  }
}
