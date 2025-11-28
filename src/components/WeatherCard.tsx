import Sidebar from "./Sidebar";
import { WeatherContext } from "../context/weatherContext";

export default function WeatherCard() {
  return (
    <div className="bg-weather bg-center bg-cover min-h-screen color-white">
      <div className=" sm:absolute sm:bottom-5 sm:left-5 flex flex-col pt-20 sm:flex-row sm:gap-2 items-center text-gray-300">
        <h1 className="font-bold text-4xl ">{weather.city}</h1>
        <div className="flex flex-col capitalize text-center">
          <span className=" text-5xl font-bold">Baku</span>
          <span className=" font-bold text-2xl ">friday</span>
        </div>
      </div>

      <Sidebar />
    </div>
  );
}
