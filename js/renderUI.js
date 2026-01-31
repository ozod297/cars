import { allCars, carsTemplate } from "./html-selection.js";

// console.log(allCars);

export function renderUI(cars) {
  console.log(cars);

  // cars.forEach((element) => {
  //   console.log(element);
  // });

  allCars.innerHTML = "";

  cars.forEach((car) => {
    let clone = carsTemplate.content.cloneNode(true);
    let carsName = clone.querySelector("#cars-name");
    let country = clone.querySelector("#car-country");
    let category = clone.querySelector("#car-catrgory");
    let horsepower = clone.querySelector("#car-horsepower");
    let color = clone.querySelector("#car-color");
    let nameColor = clone.querySelector("#car-color__name");
    let deleteIcon = clone.querySelector(".delete-icon");
    let editIcon = clone.querySelector(".edit-icon");
    let elInfo = clone.querySelector(".info");

    carsName.textContent = car.name;
    country.textContent = car.country;
    category.textContent = car.category;
    horsepower.textContent = car.horsepower;
    color.style.backgroundColor = car.color;
    nameColor.textContent = car.colorName;
    deleteIcon.id = car.id;
    editIcon.id = car.id;
    elInfo.id = car.id;

    allCars.append(clone);
  });
}
