function elementCreator(element) {
    return () => {
        return document.createElement(element);
    }
}

const createDiv = elementCreator("div");
const createPara = elementCreator("p");
const createH1 = elementCreator("h1");
const createH2 = elementCreator("h2");
const content = document.getElementById("content");
const btns = document.querySelectorAll("button");

export { content, btns, createDiv, createPara, createH1, createH2 };