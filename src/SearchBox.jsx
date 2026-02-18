import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

function SearchBox({updateInfo})
{
    let [city , setCity] = useState(" ");
    let [error , setError] = useState(false);

    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "d61e6c0dd8a7da1bc81468e894ef3b79";

    let getWeatherInfo = async ()=>{
        try{

       
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let JSONresponse = await response.json();
        // console.log(JSONresponse);
        let result = {
            city : city ,
            temp : JSONresponse.main.temp ,
            tempMin : JSONresponse.main.temp_min ,
            tempMax : JSONresponse.main.temp_max ,
            humidity : JSONresponse.main.humidity ,
            feelsLike : JSONresponse.main.feels_like ,
            weather : JSONresponse.weather[0].description 
        };
        console.log(result);
        return result;
         }catch(err){
            throw err;
         }
    }

    let handleChange = (event)=>{
        setCity(event.target.value);
    }

    let handleSubmit = async (event)=>{
        try{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo = await getWeatherInfo();
        updateInfo(newInfo);
         }catch(err)
         {
            setError(true);
         }
    }

    return(
        <>
            <div className='SearchBox'>
                
                <form action="/" onSubmit={handleSubmit}>
                    <TextField id="city" 
                    label="City Name" variant="outlined" 
                    required value={city} onChange={handleChange}/>
                    <br></br><br></br>
                    <Button variant="contained" type='submit'>Search</Button>
                    <br></br><br></br>
                    {error && <p style={{color:"red"}}><b>No such place exists</b></p>}
                </form>
            </div>
        </>
    )
}

export default SearchBox ; 