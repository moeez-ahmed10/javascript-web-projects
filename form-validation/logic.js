function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirm_password").value.trim();

    // Clear old errors
    let name_err = document.getElementById("name_err")
    let email_err = document.getElementById("email_err")
    let phone_err = document.getElementById("phone_err")
    let password_err = document.getElementById("pass_err")
    let confirm_password_err = document.getElementById("confirm_err")

    let flag = true;

    // ----------- NAME -----------
    if (name === "") {
       name_err.textContent = "Name is required.";
        flag = false;
    }

    // ----------- EMAIL (very simple validation) -----------
    if (email === "") {
        email_err.textContent = "Email is required.";
        flag = false;
    } else if (!email.includes("@")) {
        email_err.textContent =  "Email must include '@'.";
        flag = false;
    }

    // ----------- PHONE (only check length and digits) -----------
    if (phone.length !== 10) {
        phone_err.textContent = "Phone must be 10 digits.";
        flag = false;
    } else {
        for (let i = 0; i < phone.length; i++) {
            if (!(phone[i] >= '0' && phone[i] <= '9')) {
                phone_err.textContent = "Phone must contain only numbers.";
                flag = false;
                break;
            }
        }
    }

    // ----------- PASSWORD -----------
    if (password.length < 6) {
        password_err.textContent = "Password must be at least 6 characters.";
        flag = false;
    }

    // ----------- CONFIRM PASSWORD -----------
    if (password !== confirmPassword) {
        confirm_password_err.textContent = "Passwords do not match.";
        flag = false;
    }

    if (flag) {
        alert("Form submitted!");
        return true;
    }

    return false;
}
