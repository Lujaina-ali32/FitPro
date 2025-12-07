const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
});

/* ✅ Close on link click */
document.querySelectorAll(".mLink").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active");
  });
});

/* ✅ Navbar shrink */
window.addEventListener("scroll", () => {
  navbar.classList.toggle("shrink", window.scrollY > 80);
},{ passive:true });

// ===============================
// ✅ SOFT SCROLL REVEAL (NOT FLASHY)
// ===============================
const faders = document.querySelectorAll('.fade');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
},{ threshold: 0.15 });

faders.forEach(el => observer.observe(el));


// ===============================
// ✅ COUNTER (SMOOTH + SLOWER)
// ===============================
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const counter = entry.target;
      let value = 0;
      const target = +counter.dataset.target;
      const speed = 140;

      const update = ()=>{
        value += target / speed;
        if(value < target){
          counter.innerText = Math.floor(value);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target + "+";
        }
      };
      update();
      counterObserver.unobserve(counter);
    }
  });
},{ threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));





// ===============================
// ✅ BACK TO TOP
// ===============================
function topFunction(){
  window.scrollTo({ top:0, behavior:"smooth" });
}


// ===============================
// ✅ MAGNETIC BUTTON (VERY SOFT)
// ===============================
document.querySelectorAll(".btn").forEach(btn=>{
  btn.addEventListener("mousemove", e=>{
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top  - rect.height/2;

    btn.style.transform = `translate(${x/30}px,${y/30}px)`;
  });

  btn.addEventListener("mouseleave", ()=>{
    btn.style.transform = "translate(0,0)";
  });
});


// ===============================
// ✅ BMI SAFE CALC
// ===============================
function calcBMI(){
  let h = document.getElementById("height").value / 100;
  let w = document.getElementById("weight").value;
  let out = document.getElementById("bmiResult");

  if(!h || !w){
    out.innerText = "Enter valid values";
    return;
  }

  let bmi = (w / (h * h)).toFixed(1);
  let type = "";

  if(bmi < 18.5) type = "Underweight";
  else if(bmi < 25) type = "Normal";
  else if(bmi < 30) type = "Overweight";
  else type = "Obese";

  out.innerText = bmi + " — " + type;
}


// ===============================
// ✅ TESTIMONIAL (FADE ONLY)
// ===============================
let testIndex = 0;
const testiCards = document.querySelectorAll(".testi-card");
const dots = document.querySelectorAll(".dot");

setInterval(() => {
  testiCards.forEach(c => c.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  testIndex = (testIndex + 1) % testiCards.length;
  testiCards[testIndex].classList.add("active");
  dots[testIndex].classList.add("active");
}, 4500);


// ===============================
// ✅ FAQ (CLEAN ACCORDION)
// ===============================
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const answer = item.querySelector(".faq-answer");

    if(item.classList.contains("open")){
      item.classList.remove("open");
      answer.style.maxHeight = null;
    } else {
      document.querySelectorAll(".faq-item").forEach(i=>{
        i.classList.remove("open");
        i.querySelector(".faq-answer").style.maxHeight = null;
      });

      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});
document.getElementById("newsletterForm").addEventListener("submit", function(e){
  e.preventDefault(); // ✅ Page refresh band

  const emailInput = document.getElementById("newsletterEmail");

  // ✅ Input clear
  emailInput.value = "";

  // ✅ Smooth scroll to HOME section
  document.getElementById("home").scrollIntoView({
    behavior: "smooth"
  });
});


  document.querySelectorAll(".program-flip").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("active");
    });
  });

