import {
  createContext,
  useState,
  type ReactNode,
  useContext,
  useEffect,
} from "react";
import axios from "axios";
import { type WeatherData } from "../types/weather";

interface WeatherContextType {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  getWeather: (city: string) => Promise<WeatherData>;
}

export const weatherContext = createContext<WeatherContextType | undefined>(
  undefined
);

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [weather, setWeather] = useState<WeatherData | null>(() => {
    const saved = localStorage.getItem("weatherData");

    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const BASE_URL = import.meta.env.VITE_WEATHER_BASE_URL;

  async function getWeather(city: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric `
      );

      setWeather(res.data);
      console.log(res.data);
      return res.data;
    } catch (error) {
      console.log(error);
      setError("Something went wrong!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (weather) {
      localStorage.setItem("weatherData", JSON.stringify(weather));
    }
  }, [weather]);

  return (
    <weatherContext.Provider value={{ weather, loading, error, getWeather }}>
      {children}
    </weatherContext.Provider>
  );
}

export const useWeather = () => {
  const context = useContext(weatherContext);

  if (!context) {
    throw new Error("useWeather must be used inside WeatherProvider");
  }

  return context;
};
