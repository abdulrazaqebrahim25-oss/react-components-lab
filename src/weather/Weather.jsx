import "./WeatherForecast.css"
function Weather(props){
return(
    <div>
        {props.day}
        {props.img}
        {props.imgAlt}
        {props.conditions}
        {props.time}

    </div>
)
}

export default Weather

