import { createContext, useState, useEffect, type ReactNode } from "react";

interface WeatherData {
  temp: number;
  city: string;
  description: string;
}

interface WeatherContextType {
  weather: WeatherData | null;
  loading: boolean;
}

export const WeatherContext = createContext<WeatherContextType>({
  weather: null,
  loading: true,
});

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${
            import.meta.env.VITE_API_KEY
          }&units=metric`
        );
        const data = await res.json();

        setWeather({
          temp: data.main.temp,
          city: data.name,
          description: data.weather[0].description,
        });
      } catch (err) {
        console.error("Weather fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  return (
    <WeatherContext.Provider value={{ weather, loading }}>
      {children}
    </WeatherContext.Provider>
  );
}
