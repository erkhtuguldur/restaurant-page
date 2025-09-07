import "./styles.css";
import homePageImport from "./home.js";
import menuPageImport from "./menu.js";
import aboutPageImport from "./about.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#homeBtn");
const menuBtn=document.querySelector("#menuBtn");
const abtBtn=document.querySelector("#abtBtn");

homeBtn.addEventListener("click",homePageLoad);
menuBtn.addEventListener("click",menuPageLoad);
abtBtn.addEventListener("click",aboutPageLoad);



function homePageLoad(){
    homePageImport();
    homeBtn.classList.add("selected");
    menuBtn.classList.remove("selected");
    abtBtn.classList.remove("selected");
}

function menuPageLoad(){
    menuPageImport();
    homeBtn.classList.remove("selected");
    menuBtn.classList.add("selected");
    abtBtn.classList.remove("selected");
}

function aboutPageLoad(){
    aboutPageImport();
    homeBtn.classList.remove("selected");
    menuBtn.classList.remove("selected");
    abtBtn.classList.add("selected");
}





homePageLoad();