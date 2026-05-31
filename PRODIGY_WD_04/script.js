const navLinks =
document.querySelectorAll(".nav-links a");

navLinks.forEach((link)=>{

    link.addEventListener("click", ()=>{

        navLinks.forEach((nav)=>{

            nav.classList.remove("active");

        });

        link.classList.add("active");

    });

});

const sections =
document.querySelectorAll("section");

window.addEventListener("scroll", ()=>{

    let current = "";

    sections.forEach((section)=>{

        const sectionTop =
        section.offsetTop;

        if(pageYOffset >= sectionTop - 200){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach((link)=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === `#${current}`
        ){

            link.classList.add("active");

        }

    });

});

window.addEventListener("load", ()=>{

    document.body.style.opacity =
    "1";

});

const hireBtn =
document.getElementById("hireBtn");

const popupForm =
document.getElementById("popupForm");

const closeBtn =
document.getElementById("closeBtn");

hireBtn.addEventListener("click", ()=>{

    popupForm.style.display =
    "flex";

});

closeBtn.addEventListener("click", ()=>{

    popupForm.style.display =
    "none";

});

window.addEventListener("click",(e)=>{

    if(e.target === popupForm){

        popupForm.style.display =
        "none";

    }

});

const hireForm =
document.getElementById("hireForm");

hireForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    document
    .getElementById("successMessage")
    .style.display = "block";

    hireForm.reset();

    setTimeout(()=>{

        document
        .getElementById("successMessage")
        .style.display = "none";

    },2000);

});