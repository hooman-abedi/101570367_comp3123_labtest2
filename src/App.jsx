import { useState, useEffect, useMemo } from "react";
import { Subject, filter, switchMap, catchError, of } from "rxjs";
import { getWeather } from "./api";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("Toronto");
  const [data, setData] = useState(null);
  const search$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const sub = search$
      .pipe(
        filter((c) => c.trim() !== ""),
        switchMap((c) =>
          getWeather(c.trim()).pipe(catchError(() => of({ cod: "error" })))
        )
      )
      .subscribe((res) => setData(res));

    search$.next("Toronto");
    return () => sub.unsubscribe();
  }, [search$]);

  const handleChange = (e) => {
    setCity(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    search$.next(city);
  };

  const theme =
    data?.cod === 200
      ? `${data.weather[0].main.toLowerCase()} ${data.weather[0].icon.endsWith("n") ? "night" : "day"}`
      : "default";

  return (
    <div className={`app ${theme}`}>
      <form className="search" onSubmit={handleSubmit}>
        <input value={city} onChange={handleChange} placeholder="Search city..." />
        <button type="submit">Search</button>
      </form>

      {data?.cod === 200 && <WeatherCard data={data} />}
      {data?.cod === "404" && <p className="error">City not found</p>}
      {data?.cod === "error" && <p className="error">Network error, try again</p>}
    </div>
  );
}

export default App;