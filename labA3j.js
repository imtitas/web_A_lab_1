// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from reloading

    // Get some important values
    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const amount = document.getElementById("amount").value.trim();

    // Basic form validation
    if (!firstName || !lastName || !email) {
      alert("Please fill in all required fields.");
      return;
    }

    // Basic donation check
    if (amount && isNaN(amount)) {
      alert("Please enter a valid number for the amount.");
      return;
    }

    // Success message
    alert(`Thank you ${firstName} ${lastName} for your donation!`);
    form.reset();
  });
});
