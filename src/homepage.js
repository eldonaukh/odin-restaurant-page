function homeContent() {
  const homeNodes = [];
  const homeContent = document.querySelector("#content");
  const homeHeadline = document.createElement("h1");
  const homeIntro = document.createElement("p");
  const homeIntroTwo = document.createElement("p");

  homeNodes.push(homeHeadline, homeIntro, homeIntroTwo);

  homeHeadline.textContent = 'Welcome to "Delicious Delights" Restaurant!';
  homeIntro.textContent =
    "Explore a world of flavors at our restaurant, where every dish is a culinary masterpiece crafted with passion and care.";
  homeIntroTwo.textContent =
    'Join us at "Delicious Delights" and savor the extraordinary!';

  for (let node of homeNodes) {
    homeContent.appendChild(node);
  }
}

export {homeContent}