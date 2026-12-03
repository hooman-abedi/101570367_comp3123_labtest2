import { from } from "rxjs";

const KEY = import.meta.env.VITE_OWM_KEY;

export const getWeather = (city) =>
  from(
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${KEY}`)
      .then((r) => r.json())
  );