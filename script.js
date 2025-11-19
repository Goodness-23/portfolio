// Contact Form Submission with Formspree
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if(contactForm){
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = "Sending...";
    
    const formData = new FormData(contactForm);
    const action = contactForm.action;
    
    try {
      const response = await fetch(action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if(response.ok){
        formStatus.textContent = "Message sent successfully!";
        contactForm.reset();
      } else {
        formStatus.textContent = "Oops! There was a problem sending your message.";
      }
    } catch(err){
      formStatus.textContent = "Oops! There was a problem sending your message.";
    }
  });
}
