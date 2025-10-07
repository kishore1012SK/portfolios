// Contact form
const form = document.getElementById('contact-form');
const msg = document.getElementById('msg');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  msg.textContent = "Thank you! Your message has been sent.";
  form.reset();
});

// Animate skill bars
window.addEventListener('scroll', function() {
  const skills = document.querySelectorAll('.skill-bar div');
  const skillsSection = document.getElementById('skills');
  const rect = skillsSection.getBoundingClientRect();

  if (rect.top < window.innerHeight) {
    skills.forEach(skill => {
      skill.style.width = skill.getAttribute('style').match(/\d+%/)[0];
    });
  }
});
