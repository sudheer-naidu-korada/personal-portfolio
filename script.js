// A Feature that enables the user to click a link on the navbar to smoothly navigate to the desired section
const sectionLinks = document.querySelectorAll("nav a");
sectionLinks.forEach(sectionLink => {
    sectionLink.addEventListener("click", (event)=>{
        event.preventDefault();
        const targetSection = document.querySelector(sectionLink.getAttribute("href"));
        targetSection.scrollIntoView({behavior: "smooth"});
    });
});

// A Feature that highlights the navigation bar when the section is active/opened on the window
const sections = document.querySelectorAll("#about, #projects, #skills, #contact");
window.addEventListener("scroll", ()=>{
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
    });
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top <= (window.innerHeight)/2 && rect.bottom > 200){
            document.querySelector(`nav a[href="#${section.id}"]`).classList.add("active");
        }
    });
});

// A Feature that enables the heading to pop out like a typing animation instead of just appearing all at once
const heading = document.querySelector("#hero h2").textContent;
document.querySelector("#hero h2").textContent = "";
let count = 0;
const myInterval = setInterval(()=>{
    document.querySelector("#hero h2").textContent += heading[count];
    count++;
    if(count==heading.length){ 
        clearInterval(myInterval);
    }
},100);

// A Feature that enables the form submission and validation and displays either a success message or the alternative
emailjs.init({
  publicKey: "B96ZljF78JtzlYdc7",
});

document.getElementById("form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const output = document.querySelector("#form-submission");

  // Remove old error styles
  [name, email, message].forEach(input => {
    input.classList.remove("incorrect");
  });

  let valid = true;

  if (name.value.trim() === "") {
    name.classList.add("incorrect");
    valid = false;
  }

  if (!email.checkValidity()) {
  email.classList.add("incorrect");
  valid = false;
    }

  if (message.value.trim() === "") {
    message.classList.add("incorrect");
    valid = false;
  }

  if (!valid) {
    output.textContent = "Please check all the fields again.";
    return;
  }

  emailjs.sendForm(
    "service_mwod1lm",
    "template_2hwrp1s",
    this
  )
  .then(() => {
    output.textContent = "Message sent successfully!";
    this.reset();
  })
  .catch(error => {
    console.error("EmailJS Error:", error);
    output.textContent = "Failed to send message. Please try again later.";
  });
});