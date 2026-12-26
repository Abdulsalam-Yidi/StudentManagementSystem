const studentCredentials = {
    username: "student1",
    password: "12345"
};

function loginStudent(username, password) {
    if (
        username === studentCredentials.username &&
        password === studentCredentials.password
    ) {
        return "Login successful. Welcome student!";
    } else {
        return "Invalid username or password.";
    }
}

module.exports = { loginStudent };