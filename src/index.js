import "./styles.css";
import homePageLoad from "./home.js";
import menuPageLoad from "./menu.js";

const content = document.querySelector("#content");
const homeBtn = document.querySelector("#homeBtn");
const menuBtn=document.querySelector("#menuBtn");
const abtBtn=document.querySelector("#abtBtn");

homeBtn.addEventListener("click",()=>{
    homePageLoad();
    homeBtn.classList.add("selected");
    menuBtn.classList.remove("selected");
    abtBtn.classList.remove("selected");
});

menuBtn.addEventListener("click",()=>{
    menuPageLoad();
    homeBtn.classList.remove("selected");
    menuBtn.classList.add("selected");
    abtBtn.classList.remove("selected");
})








// homePageLoad();