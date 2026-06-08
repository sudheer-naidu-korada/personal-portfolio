// A Feature that enables the user to click a link on the navbar to smoothly navigate to the desired section
sectionLinks = document.querySelectorAll("nav a");
sectionLinks.forEach(sectionLink => {
    sectionLink.addEventListener("click", (event)=>{
        event.preventDefault();
        const targetSection = document.querySelector(sectionLink.getAttribute("href"));
        targetSection.scrollIntoView({behavior: "smooth"});
    });
});

// A Feature that highlights the navigation bar when the section is active/opened on the window
sections = document.querySelectorAll("#about, #projects, #skills, #contact");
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
document.querySelector("form").addEventListener("submit", (event)=>{
    event.preventDefault();
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;
    document.querySelectorAll("#name, #email, #message").forEach(element => element.classList.remove("incorrect"));

    if(name.trim() != "" && email.includes("@") && message.trim() != ""){
        document.querySelector("#form-submission").textContent = "Got the message! We will reach you soon!!!";
    } else {
        document.querySelector("#form-submission").textContent = "Please check all the contents again...";
        if(name.trim() == ""){
            document.querySelector("#name").classList.add("incorrect");
        }
        if(!email.includes("@")){
            document.querySelector("#email").classList.add("incorrect");
        }
        if(message.trim() == ""){
            document.querySelector("#message").classList.add("incorrect");
        }
    }
});