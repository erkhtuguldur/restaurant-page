function abtLoad(){
    const content = document.querySelector("#content");
    content.replaceChildren();
    const contentContainer=document.createElement("div");
    contentContainer.id="contentContainer";
    content.appendChild(contentContainer);

    const title=document.createElement("div");
    title.id="abtTitle";
    title.classList.add("card");
    title.textContent="About Us"

    const about=document.createElement("div");
    about.id="abtUs";
    about.classList.add("card");
    about.textContent="Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima explicabo fugiat aut, pariatur ipsam vero est sapiente voluptatibus at mollitia quae delectus accusamus quam aliquam vel et recusandae ducimus quisquam.\
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima explicabo fugiat aut, pariatur ipsam vero est sapiente voluptatibus at mollitia quae delectus accusamus quam aliquam vel et recusandae ducimus quisquam.\
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima explicabo fugiat aut, pariatur ipsam vero est sapiente voluptatibus at mollitia quae delectus accusamus quam aliquam vel et recusandae ducimus quisquam.";
    

    contentContainer.append(title,about);
}

export default abtLoad;