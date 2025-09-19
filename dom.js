document.body.style.backgroundColor = "#282c34";

let img=document.createElement("img");
img.src="https://images4.alphacoders.com/134/1347180.png";

img.style.width ="100vm";
img.style.height ="50vh";
img.style.objectFit ="cover";
img.style.display ="block";
img.style.margine ="0 auto";
document.body.appendChild(img);

let heading = document.createElement("h1");
heading.textContent = "Welcome to My Dynamic Page";
heading.style.color = "white";
heading.style.textAlign = "center";
heading.style.fontSize = "2.5rem";
heading.style.margineTop = "20px";
document.body.appendChild(heading);

let para = document.createElementNS("p");
para.textContent = " console!";
para.style.color = "#ddd";
para.style.fontSize = "1.2rem";
para.style.textAlign = "center";
para.style.maxWidth = "600px";
para.style.margine = "20px auto";
para.style.lineHeight = "1.6";
document.body.appendChild(para);

let button = document.createElement("button");
button.textContent = "Click Me";
button.style.display = "block";
button.style.margine = "20px auto";
button.style.padding = "12px 24px";
button.style.border = "none";
button.style.borderRadius = "8px";
button.style.cursor = "pointer";
button.style.backgroundColor = "#ff9800";
button.style.color = "White";
button.style.boxShadow = "2px 2px 10px rgba(0,0,0,0.3)";
document.body.appendChild(button);

button.addEventListener("mouseover", function() { button.style.backgroundColor = "#e65100";});
button.addEventListener("mouseout", function() { button.style.backgroundColor = "#ff9800";});

let card = document.createElement("div");
card.style.width = "300px";
card.style.margine = "20px auto";
card.style.borderRadius = "12px";
card.style.boxShadow = "0 5px 15px rgba(0,0,0,0,2)";
card.style.backgroundColor = "center";
document.body.appendChild(card);

let cardTitle = document.createElement("h2");
cardTitle.textContent = "JavaScript Rocks!";
cardTitle.style.color = "#ff9800";
card.appendChild(cardTitle);

let cardText = document.createElement("p");
cardText.textContent = "This card was created using Javascript!";
cardText.style.color = "white";
cardText.style.fontSize = "1rem";
cardText.style.margineTop = "10px";
card.appendChild(cardText);

document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.height = "100vh";
document.body.style.fontFamily = "Arial, sans-serif";