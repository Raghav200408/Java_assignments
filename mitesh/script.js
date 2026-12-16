// API URLs

const LOGIN_API = "https://dummyjson.com/auth/login";

const USERS_API = "https://dummyjson.com/users";

// =====================================
// LOGIN PAGE
// =====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  const message = document.getElementById("message");

  const loginButton = document.getElementById("loginButton");

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;

    const password = document.getElementById("password").value;

    try {
      loginButton.disabled = true;

      loginButton.textContent = "Logging in...";

      message.textContent = "Please wait...";

      // Send Login POST Request

      const response = await fetch(LOGIN_API, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username: username,

          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login Failed");
      }

      // Store User Details

      sessionStorage.setItem("userDetails", JSON.stringify(data));

      sessionStorage.setItem("accessToken", data.accessToken);

      // Display Success Message

      message.textContent = "Login Successful!";

      message.style.color = "black";

      // Navigate to Dashboard

      setTimeout(function () {
        window.location.href = "dashboard.html";
      }, 1000);
    } catch (error) {
      message.textContent = error.message;

      message.style.color = "red";

      console.log("Login Error:", error);
    } finally {
      loginButton.disabled = false;

      loginButton.textContent = "Login";
    }
  });
}

// =====================================
// DASHBOARD PAGE
// =====================================

const getButton = document.getElementById("getButton");

if (getButton) {
  // Get Logged-in User Details

  const userDetails = JSON.parse(
    sessionStorage.getItem("userDetails") || "null",
  );

  // Check Login Status

  if (!userDetails) {
    window.location.href = "index.html";
  }

  // Display User Details

  if (userDetails) {
    document.getElementById("firstName").textContent = userDetails.firstName;

    document.getElementById("lastName").textContent = userDetails.lastName;

    document.getElementById("userName").textContent = userDetails.username;

    document.getElementById("email").textContent = userDetails.email;

    document.getElementById("gender").textContent = userDetails.gender;

    document.getElementById("profileImage").src = userDetails.image;
  }

  // Display API Response

  function displayResponse(message, data) {
    document.getElementById("apiMessage").textContent = message;

    document.getElementById("apiResponse").textContent = JSON.stringify(
      data,
      null,
      4,
    );
  }

  // GET METHOD

  getButton.addEventListener("click", async function () {
    try {
      const response = await fetch(USERS_API + "/1");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "GET Failed");
      }

      displayResponse("User Updated Successfully using GET!", {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        email: data.email,
      });
    } catch (error) {
      displayResponse("GET Failed!", {
        error: error.message,
      });
    }
  });

  // POST METHOD

  const postButton = document.getElementById("postButton");

  postButton.addEventListener("click", async function () {
    try {
      const response = await fetch(USERS_API + "/add", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          firstName: "Rahul",

          lastName: "Sharma",

          age: 25,

          email: "rahul@gmail.com",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "POST Failed");
      }

      displayResponse("User Updated Successfully using POST!", {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        email: data.email,
      });
    } catch (error) {
      displayResponse("POST Failed!", {
        error: error.message,
      });
    }
  });

  // PUT METHOD

  const putButton = document.getElementById("putButton");

  putButton.addEventListener("click", async function () {
    try {
      const response = await fetch(USERS_API + "/1", {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          firstName: "Rahul",

          lastName: "Kumar",

          age: 26,

          email: "rahul@gmail.com",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "PUT Failed");
      }

      displayResponse("User Updated Successfully using PUT!", {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        email: data.email,
      });
    } catch (error) {
      displayResponse("PUT Failed!", {
        error: error.message,
      });
    }
  });

  // PATCH METHOD

  const patchButton = document.getElementById("patchButton");

  patchButton.addEventListener("click", async function () {
    try {
      const response = await fetch(USERS_API + "/1", {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          firstName: "Rahul",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "PATCH Failed");
      }

      displayResponse("User Updated Successfully using PATCH!", {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        email: data.email,
      });
    } catch (error) {
      displayResponse("PATCH Failed!", {
        error: error.message,
      });
    }
  });

  // DELETE METHOD

  const deleteButton = document.getElementById("deleteButton");

  deleteButton.addEventListener("click", async function () {
    try {
      const response = await fetch(USERS_API + "/1", {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "DELETE Failed");
      }

      displayResponse("User Updated Successfully using DELETE!", {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        age: data.age,
        email: data.email,
      });
    } catch (error) {
      displayResponse("DELETE Failed!", {
        error: error.message,
      });
    }
  });

  // LOGOUT METHOD

  const logoutButton = document.getElementById("logoutButton");

  logoutButton.addEventListener("click", function () {
    sessionStorage.clear();

    window.location.href = "index.html";
  });
}
