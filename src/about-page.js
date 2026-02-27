import * as utility from "./utilities.js";

export default function() {
    const head = utility.createH1();
    head.textContent = "Our Story";
    const card = utility.createDiv();
    card.classList.add("card");
    const about = [
        "In 1901, Charles Dusseldorf was born. He was my great-grandfather. He fought in World War I, and when he returned home from that war, he purchased a plot of land and started a farm with his wife, Martha.",
        "My grandfather, Chuck, was born in the summer of 1924, and he quickly developed a love for dogs and puzzles. When he was only 12 years old, he wrote his first story, about a dog who loved fashion and hated lawbreaking. This story was the uncredited inspiration for Scruff McGruff, a cartoon dog from some commercials in the '90s.",
        "I would tell you about my father, Charlie, but I think it's pretty clear at this point that my family history doesn't have anything to do with the restaurant. I'm Fred, the restaurant is mine, and I started it last year. Just...by myself. Dad actually thought it was a bad idea.",
    ]
    about.forEach(entry => {
        const para = utility.createPara();
        para.textContent = entry;
        card.appendChild(para);
    });
    content.appendChild(head);
    content.appendChild(card);
}