var cardsData = [
  {
    title: "HTML Basics",
    description: "Learn the basic structure of a web page using headings, paragraphs and images.",
    image: "../../images3.jpg"
  },
  {
    title: "CSS Styling",
    description: "Use CSS to add colors, spacing and layout to make your page look better.",
    image: "../../images1.jpg"
  },
  {
    title: "JavaScript",
    description: "JavaScript helps you add button click events and create dynamic content.",
    image: "../../image2.jpg"
  },
  {
    title: "Web Practice",
    description: "Practice building cards, buttons and simple user interface sections.",
    image: "../../download1.jpg"
  }
];


var loadButton = document.getElementById("loadButton");
var container = document.getElementById("container");

loadButton.addEventListener("click", function () {
  cardsData.forEach(function (item) {
    var card = document.createElement("div");
    card.className = "card";

    var img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    card.appendChild(img);

    var content = document.createElement("div");
    content.className = "card-content";

    var title = document.createElement("h3");
    title.textContent = item.title;
    content.appendChild(title);

    var text = document.createElement("p");
    text.textContent = item.description;
    content.appendChild(text);

    card.appendChild(content);

    card.addEventListener("click", function () {
      alert(item.title + " card clicked");
    });

    container.appendChild(card);
  });
});
