export default function() {
    const content = document.getElementById("content");
    const createDiv = elementCreator("div");
    const card = createDiv();
    card.classList.add("content-card");
    card.textContent = "Hello and welcome to our lovely restaurant website! We have chairs. Well, not on the website. But we definitely have them in our restaurant. Tables, too. And you can do math on the walls (as long as you know how to use an abacus)! We also serve food. Obviously. It's good food. The best. You'll love it. Or maybe not. Opinions differ. People, am I right? Anyway, we hope you like the page as much as you'll [probably] like our restaurant itself. While you're here, read a little about our history and check out our menu. Then come order from it."
    content.appendChild(card);

    function elementCreator(element) {
        return () => {
            return document.createElement(element);
        }
    }
}