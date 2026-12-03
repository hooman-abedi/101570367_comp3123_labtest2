# Weather App – COMP 3123 Lab Test 2

**Student ID:** 101570367
**Live demo:** [your Vercel URL]

## Description
A React weather app that shows the current weather for any city. The background theme changes with the weather and time of day.

## API Used
[OpenWeatherMap](https://openweathermap.org/current) – Current Weather endpoint.

## Tech
- React + Vite
- RxJS (Subject, filter, switchMap, catchError) for search
- useState, useEffect, props
- Poppins font (Google Fonts), OpenWeatherMap icons

## Setup
```bash
git clone https://github.com/hooman-abedi/101570367_comp3123_labtest2.git
cd 101570367_comp3123_labtest2
npm install
```
Create a `.env` file in the project root:
```
VITE_OWM_KEY=your_api_key
```
Then run:
```bash
npm run dev
```

## Screenshots

### Home (Toronto on load)
![Home](screenshots/home.png)
[one sentence on what it shows]

### Search another city
![Search](screenshots/search.png)
[one sentence]

### Night theme
![Night](screenshots/night.png)
[one sentence]

### Error handling
![Error](screenshots/error.png)
[one sentence]

### Postman response
![Postman](screenshots/postman.png)

## Notes
- Temperatures are in °C (`units=metric`).
- Sunrise and sunset are shown in the searched city's local time.
- The API key is kept in `.env` and is not committed to GitHub.

**Live demo:** https://101570367-comp3123-labtest2.vercel.app