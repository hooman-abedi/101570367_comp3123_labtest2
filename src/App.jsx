import { useState, useEffect, useMemo } from "react";
import { Subject, debounceTime, switchMap, filter } from "rxjs";
import { getWeather } from "./api";
import "./App.css";
import WeatherCard from "./components/WeatherCard";
function App() {
  const [city, setCity] = useState("Toronto");
  const [data, setData] = useState(null);
  const search$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const sub = search$
      .pipe(debounceTime(500), filter((c) => c.trim() !== ""), switchMap(getWeather))
      .subscribe((res) => setData(res));
    search$.next(city);
    return () => sub.unsubscribe();
  }, []);

  const handleChange = (e) => {
    setCity(e.target.value);
    search$.next(e.target.value);
  };

  return (
    <div className="app">
      <input value={city} onChange={handleChange} placeholder="Search city..." />
      {data?.cod === 200 && <WeatherCard data={data} />}
      {data?.cod === "404" && <p>City not found</p>}
    </div>
  );
}

export default App;