import { BASE_URL } from "./constants.js";
import {
  category,
  color,
  counytry,
  doorCaunt,
  engine,
  fule,
  HorsePower,
  infoList,
  infoName,
  infoSkleton,
  maxSpeed,
  seatCount,
  year,
} from "./html-selection.js";

const parms = new URLSearchParams(location.search);
const id = parms.get(`id`);

async function getOneCar(id) {
  try {
    const res = await fetch(`${BASE_URL}/cars/${id}`);
    if (!res.ok) {
      const error = new Error();
      error.status = res.status;
      throw error;
    }
    const data = await res.json();
    infoRender(data);
  } catch (error) {
  } finally {
    infoSkleton.classList.add("hidden");
    infoList.classList.remove("hidden");
  }
}

getOneCar(id);

function infoRender(data) {
  infoName.textContent = data.name;
  year.textContent = data.year;
  color.textContent = data.colorName;
  category.textContent = data.country;
  doorCaunt.textContent = data.doorCount;
  seatCount.textContent = data.seatCount;
  HorsePower.textContent = data.horsepower;
  maxSpeed.textContent = data.maxSpeed;
  fule.textContent = data.fuelType;
  counytry.textContent = data.country;
  engine.textContent = data.engine;
}
