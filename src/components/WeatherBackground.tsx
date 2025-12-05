import { useEffect, useState, type ReactNode } from "react";
import { useWeather } from "../context/weatherContext";

interface WeatherBackgroundProps {
  children: ReactNode;
}

export default function WeatherBackground({
  children,
}: WeatherBackgroundProps) {
  const { weather } = useWeather();
  const [weatherImage, setWeatherImage] = useState("bg-weather");

  useEffect(() => {
    const condition = weather?.weather[0].main;

    switch (condition) {
      case "Clouds":
        setWeatherImage("bg-cloudy");
        break;

      case "Rain":
        setWeatherImage("bg-rainy");
        break;

      case "Thunderstorm":
        setWeatherImage("bg-snowy");
        break;

      case "Clear":
        setWeatherImage("bg-sunny");
        break;

      default:
        setWeatherImage("bg-weather");
        break;
    }
  }, [weather]);

  return (
    <div className={`${weatherImage} min-h-screen bg-center bg-cover`}>
      {children}
    </div>
  );
}
