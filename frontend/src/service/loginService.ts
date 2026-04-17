export const loginUser = async (username: string, password: string) => {
  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, password }),
      credentials: "include",
    });

    const data = await response.json();

    if (data.userId) {
      localStorage.setItem("userId", data.userId.toString());
    }

    return data;
  } catch (error) {
    console.error("Kunde inte logga in", error);

    return;
  }
};

export const checkLoginCookie = async () => {
  try {
    const response = await fetch("http://localhost:3000/login/verify", {
      method: "GET",
      credentials: "include",
    });

    const data = await response.json();
    return data.authenticated === true;
  } catch (error) {
    console.error("Finns ingen login cookie:", error);
    return false;
  }
};
