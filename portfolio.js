
console.log("Page loaded - AVM portfolio");

document.getElementById('view-works-btn').addEventListener('click', function() {
  const projectsSection = document.getElementById('projects');
  if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: 'smooth' });
  }
});

document.getElementById('get-in-touch-btn').addEventListener('click', function() {
  const contactSection = document.getElementById('contact');
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetID = this.getAttribute('href').slice(1);
    const targetElement = document.getElementById(targetID);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

document.querySelectorAll('.view-project-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    const project = button.getAttribute('data-project');
  });
});

const projects = [
  {
    id: "social-media",
    title: "Digital Marketing Graphics",  
    images: [
      { src: "images/One Social Media Post (Instagram OR Facebook. Size_ 1080x1080pixel).png", title: "Social Media Post" },
      { src: "images/One Landing Page Banner (1600x900 pixel).png", title: "Landing Page Banner" },
      { src: "images/One Newsletter Header (600 x 200 pixel).png", title: "Newsletter Header" },
      { src: "images/One Banner Ad (336x280 pixel) (1).png", title: "Banner Advertisement" },
    ],
  },
  {
    id: "typography",
    title: "Typography Designs",
    images: [
      { src: "images/Typography Layout Practice.png", title: "Typography Layout Practice" },
      { src: "images/Font Classification Showcase.png", title: "Font Classification Showcase" },
      { src: "images/Typographic Adjustment Practice.png", title: "Typography Adjustment Practice" },
    ],
  },
  {
    id: "logo-moodboard",
    title: "Logo & Mood Board Designs",
    images: [
      { src: "images/badge.jpg", title: "Logo Design" },
      { src: "images/Screenshot 2025-11-20 130628.png", title: "Mood Board Design" },
    ],
  },
  {
    id: "hand-drawn",
    title: "Hand-Drawn Illustrations",
    images: [
      { src: "images/PRELIM_Magayanes_3-IT7.jpeg", title: "Hand-Drawn Apple" },
    ],
  },
];

const modalOverlay = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalPrevBtn = document.getElementById('modal-prev-btn');
const modalNextBtn = document.getElementById('modal-next-btn');
const modalCounter = document.getElementById('modal-counter');

let currentProjectIndex = 0;
let currentImageIndex = 0;

function updateNavigationVisibility(images) {
  if (images.length <= 1) {
    modalPrevBtn.classList.add('modal-nav-hidden');
    modalNextBtn.classList.add('modal-nav-hidden');
    modalCounter.textContent = `1 / 1`;
  } else {
    modalPrevBtn.classList.remove('modal-nav-hidden');
    modalNextBtn.classList.remove('modal-nav-hidden');
    modalCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
  }
}

function openModal(projectIndex, imageIndex = 0) {
  currentProjectIndex = projectIndex;
  currentImageIndex = imageIndex;

  const project = projects[projectIndex];
  const images = project.images;
  const currentImage = images[imageIndex];
  
  modalTitle.textContent = currentImage.title;  
  modalImage.src = currentImage.src;
  modalImage.alt = currentImage.title;
  
  updateNavigationVisibility(images);

  modalOverlay.classList.remove('hidden');
}

modalCloseBtn.addEventListener('click', () => {
  modalOverlay.classList.add('hidden');
});

modalPrevBtn.addEventListener('click', () => {
  const images = projects[currentProjectIndex].images;
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
  const currentImage = images[currentImageIndex];
  modalTitle.textContent = currentImage.title;
  modalImage.src = currentImage.src;
  modalImage.alt = currentImage.title;
  modalCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
});

modalNextBtn.addEventListener('click', () => {
  const images = projects[currentProjectIndex].images;
  currentImageIndex = (currentImageIndex + 1) % images.length;
  const currentImage = images[currentImageIndex];
  modalTitle.textContent = currentImage.title;
  modalImage.src = currentImage.src;
  modalImage.alt = currentImage.title;
  modalCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
});

modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add('hidden');
  }
});

document.querySelectorAll('.view-project-btn').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    openModal(index, 0);  
  });
});

document.getElementById('view-works-btn').addEventListener('click', () => {
  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('get-in-touch-btn').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  if (name && email && subject && message) {
    
    document.getElementById('success-modal').classList.remove('hidden');
    
    this.reset();
  } else {
    alert('Please fill in all fields.');
  }
});

document.getElementById('success-modal-close-btn').addEventListener('click', () => {
  document.getElementById('success-modal').classList.add('hidden');
});

document.getElementById('success-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('success-modal')) {
    document.getElementById('success-modal').classList.add('hidden');
  }
});