let allCars = document.querySelector("#all-cars");
let carsTemplate = document.querySelector("#cars-template");
let skeletonList = document.querySelector("#skeleton-list");
let carsSkleton = document.querySelector("#car-skleton");
let modal = document.querySelector(".modal");
let modalDesc = document.querySelector("#modal-desc");
let registerBtn = document.querySelector("#register");
let loginForm = document.querySelector("#login-form");
let loginBtn = document.querySelector("#login-btn");
let editIcon = document.querySelector(".edit-icon");
let editModal = document.querySelector("#modal-edit");
let formEdit = document.querySelector("#edit-form");

// info varibels
const infoName = document.querySelector("#name-info");
const year = document.querySelector("#year-info");
const color = document.querySelector("#color-info");
const category = document.querySelector("#category-info");
const doorCaunt = document.querySelector("#door_Caunt-info");
const seatCount = document.querySelector("#seat_count-info");
const HorsePower = document.querySelector("#Horse_power-info");
const maxSpeed = document.querySelector("#max_speed-info");
const fule = document.querySelector("#fule-info");
const counytry = document.querySelector("#fule-info");
const engine = document.querySelector("#engine-info");

// info list

const infoList = document.querySelector("#info-list");
const infoSkleton = document.querySelector("#info-skleton");

// filter

const filterForm = document.querySelector("#filter-form");
const clearBtn = document.querySelector("#clearBtn");
const selectForOption = document.querySelector("#selectForOption");

export {
  allCars,
  carsTemplate,
  skeletonList,
  carsSkleton,
  modal,
  modalDesc,
  registerBtn,
  loginForm,
  loginBtn,
  editModal,
  formEdit,
  infoName,
  year,
  color,
  category,
  doorCaunt,
  seatCount,
  HorsePower,
  maxSpeed,
  fule,
  counytry,
  engine,
  infoList,
  infoSkleton,
  filterForm,
  clearBtn,
};
