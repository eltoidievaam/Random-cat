function showRandomCat() {
    fetch("https://api.thecatapi.com/v1/images/search")
    .then(res => res.json())
    .then(cat => {
        console.log(cat);
        const img = document.createElement("img");
        img.src = cat[0].url; 
        img.style.width = "300px";
        img.style.height = "300px";
        
        const body = document.querySelector("body");
        body.appendChild(img);
    })
    .catch(error => console.error("Ката кетти:", error));
}
showRandomCat();
setInterval(showRandomCat, 3000);   