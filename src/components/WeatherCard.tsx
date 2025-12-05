import { useEffect, useState } from "react";
import { useWeather } from "../context/weatherContext";
import Sidebar from "./Sidebar";

export default function WeatherCard() {
  const { weather } = useWeather();

  const [currentDay, setCurrentDay] = useState<string>("No day");

  useEffect(() => {
    const currentDate = new Date();
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const day = daysOfWeek[currentDate.getDay()];
    setCurrentDay(day);
  }, []);

  return (
    <div>
      <div className=" sm:absolute sm:bottom-5 sm:left-5 flex flex-col pt-20 sm:flex-row sm:gap-2 items-center text-gray-300">
        {weather ? (
          <>
            <h1 className="font-bold text-4xl ">
              {weather && `${Math.round(Number(weather?.main.temp))}°C`}
            </h1>
            <div className="flex flex-col capitalize text-center">
              <span className=" text-5xl font-bold">{weather?.name}</span>
              <span className=" font-bold text-2xl ">
                {weather && currentDay}
              </span>
            </div>
          </>
        ) : (
          <h1 className="font-bold text-4xl">Write down your city!</h1>
        )}
      </div>

      <Sidebar />
    </div>
  );
}
