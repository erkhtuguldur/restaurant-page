function homeLoad(){
    const content = document.querySelector("#content");
    content.replaceChildren();
    const contentContainer=document.createElement("div");
    contentContainer.id="contentContainer";
    content.appendChild(contentContainer);

    const name=document.createElement("div");
    name.id="name";
    name.classList.add("bold","card");
    name.textContent="Tom's Breakfast Bar";
    contentContainer.appendChild(name);

    const bio=document.createElement("div");
    bio.id="bio";
    bio.classList.add("card");
    bio.textContent="Lorem ipsum dolor sit, amet consectetur adipisicing elit.\
                     Perferendis laboriosam laudantium tenetur,\
                     amet cum nulla nam, nobis itaque impedit id molestiae suscipit tempore iure. \
                     Et asperiores voluptate at sint doloribus.";
    contentContainer.appendChild(bio);

    const hours=document.createElement("div");
    hours.id="hours";
    hours.classList.add("card");
        const hoursTitle=document.createElement("div");
        hoursTitle.id="hoursTitle";
        hoursTitle.classList.add("bold","sectionTitle");
        hoursTitle.textContent="Hours";
        hours.appendChild(hoursTitle);

        const hoursContent=document.createElement("div");
        hoursContent.id="hoursContent";
        hoursContent.style.whiteSpace="pre-line";
        hoursContent.textContent=`Sunday:closed 
                                  Monday:8am-8pm
                                  Tuesday:8am-8pm
                                  Wednesday:8am-8pm
                                  Thursday:8am-8pm
                                  Friday:8am-8pm
                                  Saturday:8am-8pm`;
        hours.appendChild(hoursContent);
    contentContainer.appendChild(hours);

    const location=document.createElement("div");
    location.id="location";
    location.classList.add("card");
        const locationTitle=document.createElement("div");
        locationTitle.id="locationTitle";
        locationTitle.classList.add("bold","sectionTitle");
        locationTitle.textContent="Location";
        location.appendChild(locationTitle);

        const locationContent=document.createElement("div");
        locationContent.id="locationContent";
        locationContent.textContent="123 Main Street, Fakecity, Fakestate";
        location.appendChild(locationContent);
    contentContainer.appendChild(location);
}

export default homeLoad;