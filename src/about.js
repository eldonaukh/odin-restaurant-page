function aboutContent() {
  const divContent = document.querySelector("#content");
  const heading = document.createElement("h1");
  const content = document.createElement("p");

  heading.textContent = "About Us";
  content.innerHTML =
    'Welcome to "Delicious Delights" Restaurant!<br/>At Delicious Delights, we are dedicated to providing a memorable dining experience that delights all your senses.<br/>Our chefs are passionate about creating dishes that not only taste exquisite but also showcase the finest ingredients sourced locally.<br/>With a cozy ambiance and a commitment to exceptional service, we invite you to embark on a culinary journey with us and savor the flavors that define our unique culinary identity.<br/>Join us at Delicious Delights, where every meal is a celebration of taste, quality, and hospitality.';

  divContent.appendChild(heading);
  divContent.appendChild(content);
}

export { aboutContent };
