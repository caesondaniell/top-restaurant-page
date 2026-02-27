import * as utility from "./utilities.js";

export default function() {
    const head = utility.createH1();
    head.textContent = "Get in Touch";
    const card = utility.createDiv();
    card.classList.add("card");
    const contact = [
        "Tuesday - Saturday, 10:15 - 13:00",
        "123 Great Idea Ave",
        "(111) 111-1111",
        "ThisIsAllReal@foodservice.com"
    ];
    contact.forEach(detail => {
        const para = utility.createPara();
        para.textContent = detail;
        card.appendChild(para);
    });
    content.appendChild(head);
    content.appendChild(card);
}