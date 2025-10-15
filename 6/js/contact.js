const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {    
    event.preventDefault(); // Отменяем стандартное поведение отправки формы (перезагрузку страницы)   
    const firstName = document.getElementById("firstName").value;    
    const email = document.getElementById("email").value;    
    const message = document.getElementById("bio").value;     
    alert("Форма отправлена");   
});