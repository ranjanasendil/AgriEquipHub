function searchEquipment() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    if(input.includes("tractor")){
        window.location.href = "equipment-details.html";
    }
    else if(input.includes("sprayer")){
        window.location.href = "equipment-details.html";
    }
    else if(input.includes("seed")){
        window.location.href = "equipment-details.html";
    }
    else{
        alert("Equipment not found! Try: Tractor, Sprayer or Seed Drill.");
    }

}
// ================= BACK TO TOP =================

// Get the button
let topButton = document.getElementById("topBtn");

// Show button when scrolling
window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
}

// Scroll smoothly to top
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// ================= LIGHTBOX =================

function openImage(imageSrc){

    document.getElementById("lightbox").style.display="flex";

    document.getElementById("lightboxImg").src=imageSrc;

}

function closeImage(){

    document.getElementById("lightbox").style.display="none";

}
// ================= DARK MODE =================

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }

}

// Load saved theme

window.onload = function(){

    if(localStorage.getItem("theme") === "dark"){
        document.body.classList.add("dark-mode");
    }

};
// ================= ANIMATED COUNTERS =================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = Number(counter.dataset.target);
    let count = 0;

    const updateCounter = () => {

        if (count < target) {

            count += Math.max(1, Math.ceil(target / 200));

            if (count > target) {
                count = target;
            }

            counter.innerText = count;

            setTimeout(updateCounter, 40);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});
// ================= FAQ =================

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", function(){

        const answer = this.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        }else{
            answer.style.display = "block";
        }

    });

});
// ================= CONTACT FORM VALIDATION =================

function validateForm(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){

        alert("Please fill in all required fields.");
        return false;

    }

    alert("✅ Message Sent Successfully!");

    return false;

}
// ================= LOADER =================

window.addEventListener("load", function(){

    document.getElementById("loader").style.display = "none";

});