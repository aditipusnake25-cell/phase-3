const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    }
];

let quoteText = document.getElementById("quote");
let authorText = document.getElementById("author");
let button = document.getElementById("btn");

button.addEventListener("click", function() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    quoteText.textContent = quotes[randomIndex].text;
    authorText.textContent = "- " + quotes[randomIndex].author;

});
