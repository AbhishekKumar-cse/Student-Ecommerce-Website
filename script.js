document.getElementById("signupForm").addEventListener("submit", function(e) {
e.preventDefault();
const email = document.getElementById("email").value;
const message = document.getElementById("message");
if(email) {
message.textContent = `Thank you! Early access link will be sent to ${email}`;
message.style.color = "#d1fae5";
} else {
message.textContent = "Please enter a valid email.";
message.style.color = "#fee2e2";
}
});