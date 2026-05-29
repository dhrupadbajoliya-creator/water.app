 let apiKey = "c6f5c47727abb860a0a674c4f07f3595"
 
 let searchBtn = document.querySelector("#search-btn")
 let resultBox = document.querySelector("#result")

 searchBtn.addEventListener("click", async () => {
   let cityName = document.querySelector("#city-name").ariaValueMax.trim();

   if(cityName === ""){
    resultBox.classList.remove("hidden")
    resultBox.innerHTML = `<h3 >Please Enter a city name</h3>`;
    return;
   }

   try {
   } catch (error) {
    console.log(error);
    resultBox.innerHTML = `<h3> Error in Fetching Weather Data </h3>`;
    
   }
 } )