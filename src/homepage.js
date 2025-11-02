function homeContent() {
  const homeNodes = [];
  const divContent = document.querySelector("#content");
  const headline = document.createElement("h1");
  const intro = document.createElement("p");
  const introTwo = document.createElement("p");

  homeNodes.push(headline, intro, introTwo);

  headline.textContent = 'Welcome to "Delicious Delights" Restaurant!';
  intro.textContent =
    "Explore a world of flavors at our restaurant, where every dish is a culinary masterpiece crafted with passion and care.";
  introTwo.textContent =
    'Join us at "Delicious Delights" and savor the extraordinary!';

  for (let node of homeNodes) {
    divContent.appendChild(node);
  }
}

export {homeContent}