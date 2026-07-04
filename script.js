async function getWeather(){

    const city=document.getElementById("city").value;

    const apiKey="3f3fde0dfb0022c8c3e765faf1e33e06";

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response=await fetch(url);

        const data=await response.json();

        if(data.cod=="404"){
            document.getElementById("result").innerHTML="City Not Found";
            return;
        }

        document.getElementById("result").innerHTML=`
        <h2>${data.name}</h2>
        <p>🌡 Temperature : ${data.main.temp} °C</p>
        <p>💧 Humidity : ${data.main.humidity}%</p>
        <p>🌥 Weather : ${data.weather[0].main}</p>
        <p>💨 Wind Speed : ${data.wind.speed} m/s</p>
        `;

    }

    catch(error){
        document.getElementById("result").innerHTML="Something Went Wrong";
    }

}