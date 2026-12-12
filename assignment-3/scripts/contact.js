// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const submitbutton = document.getElementById("submit-button");
const contactpage = document.getElementById("contact-page");

function submit(event) {
  event.preventDefault();
  contactpage.innerHTML = "<p>Thank you for your message</p>";
  contactpage.style.fontSize = "24px";
}

submitbutton.addEventListener("click", submit);
