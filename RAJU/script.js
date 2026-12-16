
// ==================================
// STEP 1: POST METHOD
// ==================================

async function postData(url, data, token = null) {

    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "POST failed");
    }

    return result;
}


// ==================================
// STEP 2: GET METHOD
// ==================================

async function getData(url, token = null) {

    const headers = {};

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        method: "GET",
        headers: headers
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "GET failed");
    }

    return result;
}


// ==================================
// STEP 3: PUT METHOD
// ==================================

async function putData(url, data, token = null) {

    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        method: "PUT",
        headers: headers,
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "PUT failed");
    }

    return result;
}


// ==================================
// STEP 4: PATCH METHOD
// ==================================

async function patchData(url, data, token = null) {

    const headers = {
        "Content-Type": "application/json"
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        method: "PATCH",
        headers: headers,
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "PATCH failed");
    }

    return result;
}


// ==================================
// STEP 5: DELETE METHOD
// ==================================

async function deleteData(url, token = null) {

    const headers = {};

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        method: "DELETE",
        headers: headers
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "DELETE failed");
    }

    return result;
}



// ==================================
// STEP 6: LOGIN PAGE
// ==================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        try {

            message.innerText = "Logging in...";

            // POST METHOD: LOGIN

            const loginData = await postData(
                "https://dummyjson.com/auth/login",
                {
                    username: username,
                    password: password
                }
            );

            // GET TOKEN

            const authToken = loginData.accessToken;

            if (!authToken) {
                throw new Error("Token not found");
            }

            // STORE TOKEN

            sessionStorage.setItem("authToken", authToken);

            // GO TO DASHBOARD

            window.location.href = "dashboard.html";

        } catch (error) {

            console.log(error.message);

            message.innerText = error.message;

        }

    });

}



// ==================================
// STEP 7: DASHBOARD PAGE
// ==================================

const userDetails = document.getElementById("userDetails");

if (userDetails) {

    const authToken = sessionStorage.getItem("authToken");

    const message = document.getElementById("message");

    if (!authToken) {

        window.location.href = "index.html";

    } else {

        getUserDetails();

    }


    // ==================================
    // STEP 8: GET USER DETAILS
    // ==================================

    async function getUserDetails() {

        try {

            message.innerText = "Loading user details...";

            const userData = await getData(
                "https://dummyjson.com/auth/me",
                authToken
            );

            message.innerText = "Login Successful!";

            userDetails.innerHTML = `

                <h3>User Information</h3>

                <table border="1" width="100%" cellpadding="12">

                    <tr>
                        <th>Field</th>
                        <th>User Details</th>
                    </tr>

                    <tr>
                        <td>User ID</td>
                        <td>${userData.id}</td>
                    </tr>

                    <tr>
                        <td>First Name</td>
                        <td>${userData.firstName}</td>
                    </tr>

                    <tr>
                        <td>Last Name</td>
                        <td>${userData.lastName}</td>
                    </tr>

                    <tr>
                        <td>Username</td>
                        <td>${userData.username}</td>
                    </tr>

                    <tr>
                        <td>Email</td>
                        <td>${userData.email}</td>
                    </tr>

                    <tr>
                        <td>Gender</td>
                        <td>${userData.gender}</td>
                    </tr>

                </table>

            `;

            console.log("User Details:", userData);

        } catch (error) {

            console.log(error.message);

            message.innerText = error.message;

            sessionStorage.removeItem("authToken");

            setTimeout(function() {
                window.location.href = "index.html";
            }, 2000);

        }

    }


    // ==================================
    // STEP 9: LOGOUT
    // ==================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function() {

            sessionStorage.removeItem("authToken");

            window.location.href = "index.html";

        });

    }

}



// ==================================
// STEP 10: DISPLAY API RESPONSE
// ==================================

async function showAPIResult(method, apiFunction) {

    const output = document.getElementById("apiResult");

    output.innerText = method + " request loading...";

    try {

        const result = await apiFunction();

        console.log(method + " Response:", result);

        output.innerText = JSON.stringify(result, null, 4);

    } catch (error) {

        console.log(method + " Error:", error.message);

        output.innerText = method + " Error: " + error.message;

    }

}



// ==================================
// STEP 11: TEST POST
// ==================================

async function testPOST() {

    showAPIResult("POST", function() {

        return postData(
            "https://dummyjson.com/posts/add",
            {
                title: "My First Post",
                body: "This is my first API test",
                userId: 1
            }
        );

    });

}



// ==================================
// STEP 12: TEST GET
// ==================================

async function testGET() {

    showAPIResult("GET", function() {

        return getData(
            "https://dummyjson.com/posts/1"
        );

    });

}



// ==================================
// STEP 13: TEST PUT
// ==================================

async function testPUT() {

    showAPIResult("PUT", function() {

        return putData(
            "https://dummyjson.com/posts/1",
            {
                title: "My Updated Title",
                body: "My Updated Content",
                userId: 1
            }
        );

    });

}



// ==================================
// STEP 14: TEST PATCH
// ==================================

async function testPATCH() {

    showAPIResult("PATCH", function() {

        return patchData(
            "https://dummyjson.com/posts/1",
            {
                title: "My Changed Title"
            }
        );

    });

}



// ==================================
// STEP 15: TEST DELETE
// ==================================

async function testDELETE() {

    showAPIResult("DELETE", function() {

        return deleteData(
            "https://dummyjson.com/posts/1"
        );

    });

}

