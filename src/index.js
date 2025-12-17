import "./style.css";
/* import {greeting} from "./greeting.js"; */

// If I want to use images here, we can default import it here!
/* console.log(greeting); */


import { homeDOM } from "./home.js";
import { menuDom } from "./menu.js";
import { contactDOM } from "./contact.js";



const homeTab = document.querySelector('.home-tab');

const menuBtn = document.querySelector('.menu-tab');

const contactBtn = document.querySelector('.contact-tab');




document.addEventListener("DOMContentLoaded", function(event){
    
    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add('image');

    /* const image = document.createElement("img");
    image.src = restaurantImage;
    image.classList.add("dark-bg"); */
    document.body.insertAdjacentElement('afterbegin', imageWrapper); 
    
    homeDOM();
    menuBtn.addEventListener('click', menuDom);
    homeTab.addEventListener('click', homeDOM);
    contactBtn.addEventListener('click', contactDOM);
})