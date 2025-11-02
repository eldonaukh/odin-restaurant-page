function menuContent() {
    const divContent = document.querySelector("#content");
    const content = document.createElement("div")
    content.innerHTML = `
    <h2>Starters</h2>
    <ul>
    <li>Garlic Parmesan Fries</li>
    <li>Caprese Salad</li>
    </ul>
    <h2>Main Courses</h2>
    <ul>
    <li>Grilled Salmon</li>
    <li>Chicken Alfredo Pasta</li>
    </ul>
    <h2>Desserts</h2>
    <ul>
    <li>Chocolate Lava Cake</li>
    <li>Tiramisu</li>
    </ul>
    <h2>Beverages</h2>
    <ul>
    <li>Mocktail of the Day</li>
    <li>Freshly Squeezed Lemonade</li>
    <li>Specialty Coffees</li>
    </ul>`
    divContent.appendChild(content)
}

export {menuContent}