import { loginBtn, loginForm } from "./html-selection.js";
import { BASE_URL } from "./constants.js";

async function login(data) {
  try {
    let response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      let erorr = new Error();
      erorr.status = response.status;
      throw erorr;
    } else {
    }
    let userData = await response.json();
    console.log(userData);

    localStorage.setItem("access_token", userData.access_token);
    localStorage.setItem("refresh_token", userData.refresh_token);
    location.href = "/";
  } catch (error) {
    console.log(error);
    if (error.status === 400) {
      alert("Login yoki Parol noto'g'ril iltimos qayta ro'yhatdan o'ting!");
    }
  }
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let userName = loginForm["username"].value.trim();
  let password = loginForm["password"].value.trim();
  if (userName && password) {
    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    login(data);
  } else {
    alert(`Mlumotni to'ldiring!`);
  }
  loginForm.reset();
});
