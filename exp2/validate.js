function validateForm() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "") {
        alert("Username must be filled out");
        return false;
    }
    if (password === "") {
        alert("Password must be filled out");
        return false;
    }

    return true;
}