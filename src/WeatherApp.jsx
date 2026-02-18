import SearchBox from "./searchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

function WeatherApp()
{
    const [weatherInfo , setWeatherInfo ] = useState(
        {
            city:"Delhi",
            feelsLike: 13.97 ,
            humidity: 94,
            temp: 14.05,
            tempMax: 14.05,
            tempMin: 14.05,
            weather: "mist"
        }
    );

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return(
        <div>
            <h2>Weather App by Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}
export default WeatherApp ;