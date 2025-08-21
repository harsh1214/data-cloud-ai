const navLink = document.querySelector("#navbar-link");
const navChapterContainer = document.querySelector(".nav-sub-li");
const navSubUl = document.getElementById("nav-sub-li");
const loader = document.querySelector(".loader-container");

const navToggle = () => {
    navLink.classList.toggle("hidden");
};

// const navChapterToggle = () => {
//   navLink.classList.toggle("hidden");
// };

const navToggleChapter = () => {
    navSubUl.classList.toggle("hidden");
};

window.onload = () => {
    loader.style.display = "none";
};

const aboutTextContainer = document.getElementById('aboutTextContainer');

const readAboutTextOpen = () => {
    aboutTextContainer.style.display = 'block';
}

const readAboutTextClose = () => {
    aboutTextContainer.style.display = 'none';
}



// Hero Container Height
const heroContainer = document.querySelector('.hero-container');
// console.log(heroContainer.clientHeight);
const heroHeight = (heroContainer.clientHeight - 96);

// const navbarContainer = document.querySelector('#navbar');
// // const navbarContainer1 = document.querySelector('.navbar-container-1');
// const navText = document.querySelectorAll('.nav-link-text');
// const active = document.querySelector('.active');
const navbar = document.getElementById('navbar');
// border-b-[1px]

window.onscroll = function () {
    if (document.body.scrollTop >= heroHeight || document.documentElement.scrollTop >= heroHeight) {
        navbar.classList.add("border-b-[1px]");
    }
    else {
        navbar.classList.remove("border-b-[1px]");
    }
};