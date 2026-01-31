import { clearBtn, counytry, filterForm } from "./html-selection.js";
import { BASE_URL, count } from "./constants.js";
import { renderUI } from "./renderUI.js";

function relodURL(filter) {
  const parames = new URLSearchParams(filter);

  const qs = parames.toString();
  return qs;
}

function saveURL(filter) {
  const parames = new URLSearchParams(filter);

  const qs = parames.toString();

  history.replaceState({}, "", `${qs ? `${qs}` : location.pathname}`);
}

function getFilterFormForm() {
  const formData = new FormData(filterForm);
  const filter = Object.fromEntries(formData.entries());
  return filter;
}
getFilterFormForm();

async function filterCar(filter) {
  const parames = new URLSearchParams(filter);
  const qs = parames.toString();
  console.log(qs);

  try {
    const response = await fetch(`${BASE_URL}/cars${qs ? `?${qs}` : ""}`);
    if (!response.ok) {
      throw new Error("nimadir xatolik bor ");
    }
    const result = await response.json();
    return result;
  } catch (error) {}
}
// filterCar({ country: "germaniya" });

async function aplayFilter(filter) {
  try {
    let response = await filterCar(filter);
    // if (! response. ok ){
    //   throw new Error("Xatolik")
    // }
    renderUI(response.data);
  } catch (error) {
    console.log(error.message);
  }
}

filterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let filters = getFilterFormForm();
  aplayFilter(filters);
});

clearBtn.addEventListener("click", () => {
  aplayFilter({});
});
// uy ishi Refresh bo'lsaham filter holatini saqalab qolish.

const select = document.getElementById("selectForOption");

select.addEventListener("change", () => {
  localStorage.setItem("country", select.value);
});
////////////////////////////
const savedCategory = localStorage.getItem("country");

if (savedCategory) {
  select.value = savedCategory;
}

/////////////////////////
function filterItems(category) {
  console.log("Filter:", category);
}

filterItems(select.value);

// function ffff() {
//   window.location.href = `country: ${savedCategory}`;
// }
// ffff();

// Window.addEventListener("domcontentload", () => {
//   window.location.href = `country: ${savedCategory}`;
// });
