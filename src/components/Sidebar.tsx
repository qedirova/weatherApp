import { useState, type FormEvent } from "react";
import { IoIosSearch } from "react-icons/io";
import { useWeather } from "../context/weatherContext";
import { BeatLoader } from "react-spinners";
import { notifyError, notifySuccess } from "../utils/notifications";

export default function Sidebar() {
  const [title, setTitle] = useState("");

  const { weather, loading, getWeather } = useWeather();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (!title) {
        return alert("Please enter a city");
      }

      const data = await getWeather(title);

      if (data) {
        notifySuccess("We found your city!");
      } else {
        notifyError("City not found!");
      }
      setTitle("");
    } catch (e) {
      console.log(e);
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white/70 flex items-center justify-center">
        <BeatLoader color="#fff" />
      </div>
    );
  }

  return (
    <div className="sm:absolute sm:right-0 bg-white/10 min-h-screen sm:h-screen w-full mt-20 sm:mt-0 sm:w-[45%] sm:top-0 backdrop-blur-lg rounded-bl-xl rounded-tl-xl p-4 text-gray-300">
      <form
        onSubmit={handleSubmit}
        className=" relative mx-auto flex justify-center items-center py-10 max-w-90 "
      >
        <input
          type="text"
          placeholder="Search..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-gray-300 text-slate-800 outline-none rounded-xl w-full py-2 pl-3 pr-10 "
        />
        <button className="absolute right-2">
          <IoIosSearch size={25} color="gray" />
        </button>
      </form>

      <div>
        <h1 className="text-center font-medium tracking-[2px] uppercase mb-4 ">
          Weather Details
        </h1>

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Feels like</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather && `${Math.round(Number(weather?.main.feels_like))}°C`}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Humidity</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather && `${weather?.main.humidity}%`}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Pressure</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather?.main.pressure}
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Country</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather?.sys.country}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Weather</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather?.weather[0].main}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Description</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather?.weather[0].description}
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Wind</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather && `${weather?.wind.speed}m/s`}
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Max temperature</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather && `${Math.round(Number(weather?.main.temp_max))}°C`}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Min temperature</span>
            <span className="flex items-center font-semibold gap-0.5">
              {weather && `${Math.round(Number(weather?.main.temp_min))}°C`}
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />
      </div>
    </div>
  );
}
