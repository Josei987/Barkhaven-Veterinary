const form = document.getElementById("signup-form"); // grabbing all form inputs
const errorBox = document.getElementById("signup-error"); // grabbing error

form.addEventListener("submit", async function(event) {
event.preventDefault(); // stops it from getting rid of everything that was input
errorBox.textContent = ''; // clear error message

const data = {
    firstName: form.elements["first-name"].value,
    lastName: form.elements["last-name"].value,
    email: form.elements["email"].value,
    password: form.elements["password"].value,
    phoneNumber: form.elements["phone"].value,
    streetAddress: form.elements["street-address"].value,
    state: form.elements["state"].value,
    city: form.elements["city"].value,
    zipCode: form.elements["zip-code"].value,
    emergencyContactName: form.elements["emergency-name"].value,
    emergencyContactNumber: form.elements["emergency-phone"].value,
};

    try{
        const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    })

    if(response.status === 201){
        window.location.href = "./signup-success.html";
        return;
    }

    const body = await response.json().catch(() => ({}));
    errorBox.textContent = body.message || "Could not create your account";
    } catch(error) {
    errorBox.textContent = "Could not reach the server. Please try again.";
    }
})

// Check for matching passwords
const password = document.getElementById("signup-password");
const confirmPass = document.getElementById("confirm-password");

function checkPasswordsMatch() {
    if (confirmPass.value !== password.value) {
        confirmPass.setCustomValidity("Passwords do not match");
    } else {
        confirmPass.setCustomValidity("");
    }
}

password.addEventListener("input", checkPasswordsMatch);
confirmPass.addEventListener("input", checkPasswordsMatch);
