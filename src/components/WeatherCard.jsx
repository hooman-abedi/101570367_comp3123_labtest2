const toTime = (unix, offset) =>
  new Date((unix + offset) * 1000).toUTCString().slice(17, 22);

function WeatherCard({ data }) {
  const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  const details = [
    { label: "Feels like", value: `${Math.round(data.main.feels_like)}°C` },
    { label: "Min / Max", value: `${Math.round(data.main.temp_min)}° / ${Math.round(data.main.temp_max)}°` },
    { label: "Humidity", value: `${data.main.humidity}%` },
    { label: "Pressure", value: `${data.main.pressure} hPa` },
    { label: "Wind", value: `${data.wind.speed} m/s, ${data.wind.deg}°` },
    { label: "Visibility", value: `${data.visibility / 1000} km` },
    { label: "Clouds", value: `${data.clouds.all}%` },
    { label: "Sunrise", value: toTime(data.sys.sunrise, data.timezone) },
    { label: "Sunset", value: toTime(data.sys.sunset, data.timezone) },
  ];

  return (
    <div className="card">
      <h2>{data.name}, {data.sys.country}</h2>
      <img src={icon} alt={data.weather[0].description} />
      <h1>{Math.round(data.main.temp)}°C</h1>
      <p className="desc">{data.weather[0].description}</p>

      <div className="details">
        {details.map((d) => (
          <div key={d.label} className="detail">
            <span>{d.label}</span>
            <strong>{d.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherCard;