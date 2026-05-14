// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenuWrapper = document.getElementById('navMenuWrapper');
const navLinksAnchors = document.querySelectorAll('.nav-links a, .nav-cta, .nav-contact');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenuWrapper.classList.toggle('active');
  });

  // Close menu when clicking a link
  navLinksAnchors.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navMenuWrapper.classList.remove('active');
    });
  });
}

// Scroll Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-up');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.scroll-anim').forEach((element) => {
  observer.observe(element);
});

// Testimonial Carousel
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-item');
const dots = document.querySelectorAll('.dot');
let slideInterval;

function showSlide(index) {
  // Hide all slides and deactivate dots
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  // Show target slide and activate dot
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
  
  // Reset interval
  resetInterval();
}

function nextSlide() {
  let next = currentSlide + 1;
  if (next >= slides.length) next = 0;
  showSlide(next);
}

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

// Start auto-scroll
if (slides.length > 0) {
  resetInterval();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Custom Video Player Logic
const video = document.getElementById('promoVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');
const currentTimeDisplay = document.getElementById('currentTime');
const durationTimeDisplay = document.getElementById('durationTime');

if (video) {
  const iconPlay = playPauseBtn.querySelector('.icon-play');
  const iconPause = playPauseBtn.querySelector('.icon-pause');
  const iconMuted = muteBtn.querySelector('.icon-muted');
  const iconUnmuted = muteBtn.querySelector('.icon-unmuted');

  function togglePlay() {
    if (video.paused) {
      video.play();
      iconPlay.style.display = 'none';
      iconPause.style.display = 'block';
    } else {
      video.pause();
      iconPlay.style.display = 'block';
      iconPause.style.display = 'none';
    }
  }

  function toggleMute() {
    video.muted = !video.muted;
    if (video.muted) {
      iconMuted.style.display = 'block';
      iconUnmuted.style.display = 'none';
    } else {
      iconMuted.style.display = 'none';
      iconUnmuted.style.display = 'block';
    }
  }

  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  }

  video.addEventListener('loadedmetadata', () => {
    durationTimeDisplay.textContent = formatTime(video.duration);
  });

  video.addEventListener('timeupdate', () => {
    currentTimeDisplay.textContent = formatTime(video.currentTime);
    const progress = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${progress}%`;
  });

  progressContainer.addEventListener('click', (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  });

  playPauseBtn.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);
  muteBtn.addEventListener('click', toggleMute);
}

// Testimonials Language Logic
const testimonialsData = {
  en: [
    "\"Just by looking at the website, I got to know that Opera Ville is trustworthy. I really like the website design and everything.\"",
    "\"The 6 Planets theme and the massive 24,800 sq.m of open space is exactly the peaceful, pollution-free environment we wanted to build our custom villa.\"",
    "\"The seamless connectivity to Solapur Airport and highways makes this not just a great home, but a brilliant long-term asset.\""
  ],
  hi: [
    "\"वेबसाइट देखकर ही मुझे पता चल गया कि ओपेरा विले भरोसेमंद है। मुझे वेबसाइट का डिज़ाइन और सब कुछ बहुत पसंद आया।\"",
    "\"6 प्लैनेट्स थीम और 24,800 वर्ग मीटर की विशाल खुली जगह बिल्कुल वैसा ही शांतिपूर्ण, प्रदूषण मुक्त वातावरण है जैसा हम अपना कस्टम विला बनाने के लिए चाहते थे।\"",
    "\"सोलापुर हवाई अड्डे और राजमार्गों से शानदार कनेक्टिविटी इसे न केवल एक बेहतरीन घर बनाती है, बल्कि एक शानदार दीर्घकालिक संपत्ति भी बनाती है।\""
  ],
  mr: [
    "\"वेबसाइट पाहूनच मला समजले की ऑपेरा व्हिले विश्वासार्ह आहे. मला वेबसाइटचे डिझाइन आणि सर्व काही खूप आवडले.\"",
    "\"6 प्लॅनेट्स थीम आणि 24,800 चौ.मी.ची विस्तीर्ण मोकळी जागा, आमचा कस्टम व्हिला बांधण्यासाठी आम्हाला अगदी असेच शांत आणि प्रदूषणमुक्त वातावरण हवे होते.\"",
    "\"सोलापूर विमानतळ आणि महामार्गांशी असलेली उत्तम कनेक्टिव्हिटी यामुळे हे फक्त एक उत्तम घरच नाही, तर एक उत्कृष्ट दीर्घकालीन मालमत्ता देखील बनते.\""
  ]
};

window.setTestimonialLang = function(lang) {
  const quotes = document.querySelectorAll('.test-quote');
  quotes.forEach((q, index) => {
    q.style.opacity = '0';
    setTimeout(() => {
      q.textContent = testimonialsData[lang][index];
      q.style.opacity = '1';
    }, 300);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.querySelector(`.lang-btn[onclick="setTestimonialLang('${lang}')"]`);
  if(activeBtn) activeBtn.classList.add('active');
};
