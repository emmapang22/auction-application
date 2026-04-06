import "./style.css";

document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = (
    document.getElementById("username") as HTMLInputElement
  ).value.trim();

  const password = (
    document.getElementById("password") as HTMLInputElement
  ).value.trim();

  const loginErrorMsg = document.getElementById("loginErrorMsg");

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ username, password }),
    credentials: "include",
  });

  if (!response.ok) {
    console.error("Could not login");

    if (loginErrorMsg) {
      loginErrorMsg.textContent =
        "Felaktigt användarnamn eller lösenord. Vänligen försök igen eller skapa nytt konto.";
    }

    return;
  } else {
    location.href = "../index.html";
  }
});
