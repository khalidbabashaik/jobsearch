
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some(user => user.email === email)) {
            alert("Email already registered!");
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");
        window.location.href = "index.html";
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(u =>
            u.email === email && u.password === password
        );

        if (user) {
            localStorage.setItem("loggedInUser", user.name);
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid email or password!");
        }
    });
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
