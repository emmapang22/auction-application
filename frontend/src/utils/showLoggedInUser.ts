import { getLoggedInUser } from "../service/loginService";

export const showLoggedInUser = async () => {
  const loginBtn = document.getElementById("loginBtn") as HTMLButtonElement;
  const registerBtn = document.getElementById(
    "registerBtn",
  ) as HTMLButtonElement;
  const createAuctionBtn = document.getElementById(
    "createAuctionBtn",
  ) as HTMLButtonElement;
  const myAuctionsBtn = document.getElementById(
    "myAuctionsBtn",
  ) as HTMLButtonElement;
  const logOutBtn = document.getElementById("logOutBtn") as HTMLButtonElement;

  const app = document.getElementById("app");

  const userId = localStorage.getItem("userId");

  if (userId) {
    const user = await getLoggedInUser(userId);

    const username = document.createElement("p");
    username.textContent = `Hej ${user.username}`;
    app?.appendChild(username);

    loginBtn.classList.toggle("hidden");
    registerBtn.classList.toggle("hidden");
    myAuctionsBtn.classList.toggle("hidden");
    createAuctionBtn.classList.toggle("hidden");
    logOutBtn.classList.toggle("hidden");
  }

  logOutBtn.addEventListener("click", () => {
    localStorage.removeItem("userId");
    location.href = "/";
  });
};
