

function menuLoad(){
    const content = document.querySelector("#content");
    content.replaceChildren();
    const contentContainer=document.createElement("div");
    contentContainer.id="contentContainer";
    content.appendChild(contentContainer);

    const item1=document.createElement("div");
    item1.classList.add("menuItem");
        const item1pic=document.createElement("div");
        item1pic.classList.add("menuPic");
        item1pic.id="menuItem1";
        const item1desc=document.createElement("div");
        item1desc.classList.add("itemDescription");
            const item1descTitle=document.createElement("div");

            item1descTitle.textContent="Fried Pickles";

            const item1descBody=document.createElement("div");
            item1descBody.textContent="Crispy, tangy dill pickle spears fried to golden perfection,\
                                       served with a side of creamy ranch dressing.";
            
            const item1descPrice=document.createElement("div");
                const item1descPriceCont=document.createElement("div");
                item1descPriceCont.textContent="$6.99";
            item1descPrice.appendChild(item1descPriceCont);


            item1descTitle.classList.add("itemName","descComponent");
            item1descBody.classList.add("descComponent");
            item1descPrice.classList.add("descComponent","itemPrice");

        item1desc.append(item1descTitle,item1descBody,item1descPrice);
        
    item1.append(item1pic,item1desc);


    const item2=document.createElement("div");
    item2.classList.add("menuItem");
        const item2pic=document.createElement("div");
        item2pic.classList.add("menuPic");
        item2pic.id="menuItem2";
        const item2desc=document.createElement("div");
        item2desc.classList.add("itemDescription");
            const item2descTitle=document.createElement("div");
            item2descTitle.textContent="The Classic Cheeseburger";

            const item2descBody=document.createElement("div");
            item2descBody.textContent="A juicy quarter-pound beef patty with your choice of American,\
                                       Swiss, or Cheddar cheese, topped with lettuce, tomato, onion,\
                                       and pickles on a toasted sesame seed bun. Served with a side of crispy french fries.";
            
            const item2descPrice=document.createElement("div");
                const item2descPriceCont=document.createElement("div");
                item2descPriceCont.textContent="$10.50";
            item2descPrice.appendChild(item2descPriceCont);

            item2descTitle.classList.add("itemName","descComponent");
            item2descBody.classList.add("descComponent");
            item2descPrice.classList.add("descComponent","itemPrice");

        item2desc.append(item2descTitle,item2descBody,item2descPrice);

    item2.append(item2pic,item2desc);


    const item3=document.createElement("div");
    item3.classList.add("menuItem");
        const item3pic=document.createElement("div");
        item3pic.classList.add("menuPic");
        item3pic.id="menuItem3";
        const item3desc=document.createElement("div");
        item3desc.classList.add("itemDescription");
            const item3descTitle=document.createElement("div");
            item3descTitle.textContent="Mama's Meatloaf";

            const item3descBody=document.createElement("div");
            item3descBody.textContent="Our classic homemade meatloaf served with a rich, \
                                       savory brown gravy. \
                                       Comes with a side of creamy mashed potatoes and today's vegetable.";
            
            const item3descPrice=document.createElement("div");
                const item3descPriceCont=document.createElement("div");
                item3descPriceCont.textContent="$12.99";
            item3descPrice.appendChild(item3descPriceCont);

            item3descTitle.classList.add("itemName","descComponent");
            item3descBody.classList.add("descComponent");
            item3descPrice.classList.add("descComponent","itemPrice");

        item3desc.append(item3descTitle,item3descBody,item3descPrice);

    item3.append(item3pic,item3desc);

    const item4=document.createElement("div");
    item4.classList.add("menuItem");
        const item4pic=document.createElement("div");
        item4pic.classList.add("menuPic");
        item4pic.id="menuItem4";
        const item4desc=document.createElement("div");
        item4desc.classList.add("itemDescription");
            const item4descTitle=document.createElement("div");
            item4descTitle.textContent="Apple Pie";

            const item4descBody=document.createElement("div");
            item4descBody.textContent="A slice of warm, classic apple pie with a flaky crust and a sweet\
                                       , cinnamon-spiced apple filling. Served à la mode for an extra $1.50.";
            
            const item4descPrice=document.createElement("div");
                const item4descPriceCont=document.createElement("div");
                item4descPriceCont.textContent="$5.99";
            item4descPrice.appendChild(item4descPriceCont);

            item4descTitle.classList.add("itemName","descComponent");
            item4descBody.classList.add("descComponent");
            item4descPrice.classList.add("descComponent","itemPrice");

        item4desc.append(item4descTitle,item4descBody,item4descPrice);

    item4.append(item4pic,item4desc);

    contentContainer.append(item1,item2,item3,item4);
}


export default menuLoad;