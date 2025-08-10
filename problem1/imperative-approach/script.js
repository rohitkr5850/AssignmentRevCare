// Imperative style: explicitly telling the browser *how* to do each step
const paragraph = document.createElement("p"); // Create p element
paragraph.textContent = "Hello, World!";        // Add text
document.getElementById("root").appendChild(paragraph); // Append to DOM
