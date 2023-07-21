document.addEventListener("DOMContentLoaded", function () {
  function showDocument() {
    console.log(document.body);
  }

  function showChildNodes() {
    const nodes = Array.from(document.body.childNodes);
    nodes.forEach((node) => console.log(node));
  }

  function getElementById(id) {
    console.log(document.getElementById(id));
  }

  function getElementBySelector(selector) {
    console.log(document.querySelector(selector));
  }

  showDocument();
  showChildNodes();

  getElementById("title");
  getElementById("subtitle");

  getElementBySelector("p");
  getElementBySelector("ul > li:last-child");
  getElementBySelector("#title");
  getElementBySelector(".list");
});
