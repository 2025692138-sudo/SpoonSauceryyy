
/* =====================================
   CONTACT FORM - WHATSAPP
===================================== */

// WhatsApp Number
// Tukar kepada nombor WhatsApp bisnes kau
// Format: 60123456789 (tanpa + atau -)

const whatsappNumber = "601116567308";


// Get Contact Form

const orderForm = document.getElementById("orderForm");


// Submit Form

orderForm.addEventListener("submit", function(event) {

    // Prevent normal form submission
    event.preventDefault();


    // Get Customer Information

    const name = document.getElementById("name").value.trim();

    const order = document.getElementById("order").value.trim();

    const college = document.getElementById("college").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check Empty Fields

    if (!name || !order || !college || !message) {

        alert("Please fill in all the information!");

        return;

    }


    // Create WhatsApp Message

    const whatsappMessage =
        "HELLO SPOONSAUCERY! 🍰" + "\n\n" +

        "I would like to place an order." + "\n\n" +

        "Name: " + name + "\n" +

        "Order: " + order + "\n" +

        "College: " + college + "\n\n" +

        "Message: " + message + "\n\n" +

        "Thank you!";


    // Convert Message to URL Format

    const encodedMessage = encodeURIComponent(whatsappMessage);


    // WhatsApp URL

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodedMessage;


    // Open WhatsApp

    window.open(whatsappURL, "_blank");

});
