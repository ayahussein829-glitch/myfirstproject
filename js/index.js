// ^Element HTML
var searchInput = document.querySelector("#input");
var searchBtn = document.querySelector("#button");
var rowData = document.querySelector("#rowData");


//===================================


//^ variable
//var weatherList =JSON.parse(localStorage.getItem("country")) || [] ;
var weatherList = {};
//====================================

//^ function
async function addCountry(country) {
  try {
    var response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=acdbf6843e1b41d992c180249251109&q=${country}&days=3`)
    //localStorage.setItem("country" , JSON.stringify(weatherList));
    var result = await response.json()
    // console.log(result.forecast.forecastday)
    weatherList = result;
    display()


  }

  catch (error) {
    console.log(error)
  }


}



async function getUserLocation(){
  try{
    var response = await fetch("http://api.weatherapi.com/v1/ip.json?key=acdbf6843e1b41d992c180249251109&q=auto:ip");
  var data = await response.json();
  console.log(data);
  var userCity = data.city
  addCountry(userCity);
  }
  catch(error){
    console.log(error);
    
  }
  
}
getUserLocation()

function getDayName(dateString) {
  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var date = new Date(dateString);
  return days[date.getDay()];
}

function display() {
 
  var today = weatherList.forecast.forecastday[0];
  var dayName = getDayName(today.date);
  var dateObj = new Date(today.date);
  var dateStr = dateObj.getDate() + " " + dateObj.toLocaleString('default', { month: 'long' })
  var cartona = `
                 <div class="col-md-4 rounded-5">
          <div class="inner  ">
            <div class="date d-flex justify-content-between p-2">
              <span>${dayName}</span>
              <span>${dateStr}</span>
            </div>
            <div class="firstCard">
              <div class="location">${weatherList.location.name}</div>
              <div class="degree">
                <div class="num">${weatherList.current.temp_c}
                  <suP>o</suP>C
                </div>
                <div class="weatherIcon">
                  <img src="https:${weatherList.current.condition.icon}" width="90" alt="">
                </div>
              </div>
              <div class="custom">${weatherList.current.condition.text}</div>
              <span><img src="image/icon-umberella.png" alt="icon-umberella"> 20%</span>
              <span><img src="image/icon-wind.png" alt="icon-wind"> 18km/h</span>
              <span><img src="image/icon-compass.png" alt="icon-compass"> East</span>
            </div>

          </div>
        </div>

        `
  for (var i = 1; i < weatherList.forecast.forecastday.length; i++) {
    var day = weatherList.forecast.forecastday[i]
    var dayName = getDayName(day.date)
 
    cartona += `
              <div class="col-md-4">
          <div class="inner ">
            <div class="weak p-2 ${i % 2 !==0 ? 'odd' : 'even'}" >
              <span>${dayName}</span>
            </div>
            <div class=" secondCard ${i % 2 !== 0 ? 'index-odd' : 'index-even'}">
              <div class="sunIcon">
                <img src="https:${day.day.condition.icon}" alt="sunny">
              </div>
              <div class="num">${day.day.maxtemp_c}
                <suP>o</suP>C
              </div>
              <small class="fs-5 text-secondary p-2">${day.day.maxtemp_f}
                <sup>o</sup>
              </small>

              <div class="custom2">${day.day.condition.text}</div>
            </div>
          </div>
        </div>
        
            `;
  }

  rowData.innerHTML = cartona;

}

//=====================================

//^ Events
//======================================
searchInput.addEventListener("input", function () {
  var query = searchInput.value.trim();
  if (query.length >= 2) {
    addCountry(query)
  }


});





