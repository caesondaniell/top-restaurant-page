import * as utility from "./utilities.js";

export default function() {
    const heading = utility.createH1();
    const cardWrapper = utility.createDiv();
    heading.textContent = "Our Menu...";
    utility.content.appendChild(heading);
    cardWrapper.classList.add("card-wrapper");
    utility.content.appendChild(cardWrapper);

    const menu = [
        {
            name: "Toast Sandwich",
            description: "Two pieces of toast, one atop the other.",
            price: "$1.00",
        },
        {
            name: "One Egg",
            description: "Cooked how you like. As long as that's hard-boiled.",
            price: "$5.00",
        },
        {
            name: "Fruit Bowl",
            description: "Chopped apple.",
            price: "$2.00",
        },
        {
            name: "Bacon",
            description: "Actually just a pencil sketch of a pig.",
            price: "$10.00",
        },
        {
            name: "Water",
            description: "From the tap.",
            price: "$0.00",
        },
        {
            name: "Black Coffee",
            description: "Creamer?! Dairy products are expensive.",
            price: "$1.50",
        },
    ];
    menu.forEach(item => {
        const card = utility.createDiv();
        card.classList.add("card");
        const choice = utility.createH2();
        choice.textContent = item.name;
        choice.classList.add("item");
        const description = utility.createPara();
        description.textContent = item.description;
        description.classList.add("description");
        const price = utility.createPara();
        price.textContent = item.price;
        price.classList.add("price");
        card.appendChild(choice);
        card.appendChild(description);
        card.appendChild(price);
        utility.content.appendChild(card);
    });
}