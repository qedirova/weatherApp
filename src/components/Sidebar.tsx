import { useContext, useState, type FormEvent } from "react";
import { IoIosSearch } from "react-icons/io";
import { useWeather, weatherContext } from "../context/weatherContext";

export default function Sidebar() {
  const [title, setTitle] = useState("");

  const { weather, loading, error, getWeather } = useWeather();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await getWeather();
    } catch (e) {
      console.log(e);
    }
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
              14°C
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Humidity</span>
            <span className="flex items-center font-semibold gap-0.5">94%</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Pressure</span>
            <span className="flex items-center font-semibold gap-0.5">
              1026
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Country</span>
            <span className="flex items-center font-semibold gap-0.5">AZ</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Weather</span>
            <span className="flex items-center font-semibold gap-0.5">
              Clouds
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Description</span>
            <span className="flex items-center font-semibold gap-0.5">
              scattered clouds
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Wind</span>
            <span className="flex items-center font-semibold gap-0.5">
              1 m/s
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />

        <div className="flex gap-3 flex-col">
          <div className="flex justify-between items-center">
            <span className="font-medium ">Max temperature</span>
            <span className="flex items-center font-semibold gap-0.5">
              14 °C
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-medium ">Min temperature</span>
            <span className="flex items-center font-semibold gap-0.5">
              14 °C
            </span>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />
      </div>
    </div>
  );
}
