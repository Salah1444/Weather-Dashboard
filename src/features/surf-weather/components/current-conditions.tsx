import { useEffect, useState } from "react";
import { Droplets, SunMedium, Wind } from "lucide-react";
import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";
import { getWeatherDescription } from "../lib/weather-code";
import { useCityImage } from "../hooks/use-city-image";
import type { SurfCity, WeatherCurrent } from "../types";
import { WeatherIcon } from "./weather-icon";

interface CurrentConditionsProps {
  city: SurfCity;
  current: WeatherCurrent;
  timezone: string;
}

function formatWindDirection(direction: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round(direction / 45) % directions.length];
}

export function CurrentConditions({
  city,
  current,
  timezone,
}: CurrentConditionsProps) {
  const conditions = getWeatherDescription(current.weather_code);
  const localTime = format(parseISO(current.time), "EEEE, MMMM d");
  const isAgadir =
    city.name.trim().toLowerCase() === "agadir" &&
    city.country.trim().toLowerCase() === "morocco";
  const cityImageQuery = useCityImage(city, !isAgadir);
  const imageUrl = isAgadir
    ? "/Hero_default.png"
    : (cityImageQuery.data ?? null);
  const [loadedImageUrl, setLoadedImageUrl] = useState<string | null>(null);
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!imageUrl) return;

    let isCurrentImage = true;
    const preloader = new Image();

    preloader.onload = () => {
      if (isCurrentImage) {
        setLoadedImageUrl(imageUrl);
        setFailedImageUrl(null);
      }
    };

    preloader.onerror = () => {
      if (isCurrentImage) setFailedImageUrl(imageUrl);
    };

    preloader.src = imageUrl;

    return () => {
      isCurrentImage = false;
      preloader.onload = null;
      preloader.onerror = null;
    };
  }, [imageUrl]);

  const imageIsLoaded =
    imageUrl !== null &&
    loadedImageUrl === imageUrl &&
    failedImageUrl !== imageUrl;
  const showWikipediaCredit = !isAgadir && imageIsLoaded;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      aria-labelledby="current-conditions-title"
      className="relative   overflow-hidden  bg-gradient-to-br from-sky-600 via-cyan-600 to-teal-500 p-6  text-white shadow-xl shadow-sky-900/15 sm:p-9 sm:h-full"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none  absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-700 ease-out ${
          imageIsLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={
          imageIsLoaded ? { backgroundImage: `url("${imageUrl}")` } : undefined
        }
      />
      <div
        aria-hidden="true"
        className="pointer-events-none  absolute inset-0 z-10 bg-gradient-to-br from-slate-950/65 via-slate-900/40 to-slate-950/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-28 z-10 size-80 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-12 z-10 size-52 rounded-full border border-white/15"
      />

      <div className="relative mt-50 sm:mt-30  z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="mb-5 flex items-center gap-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-300" />
              Live conditions
            </span>
            <span aria-hidden="true">·</span>
            <span>{localTime}</span>
          </div>
          <h1
            id="current-conditions-title"
            className="text-4xl font-semibold tracking-tight sm:text-4xl"
          >
            {city.name}
          </h1>
          <p className="mt-1 text-sm text-white/75">
            {[city.admin1, city.country].filter(Boolean).join(", ")}
            {timezone ? ` · ${timezone.replaceAll("_", " ")}` : ""}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <WeatherIcon
              kind={conditions.icon}
              label={conditions.label}
              className="size-14 text-amber-100 sm:size-16"
            />
            <div>
              <p className="text-6xl font-light tracking-[-0.06em] sm:text-7xl">
                {Math.round(current.temperature_2m)}°
              </p>
              <p className="mt-1 text-sm text-white/80">{conditions.label}</p>
            </div>
          </div>
        </div>

        <dl className="grid w-full grid-cols-2 gap-3 md:w-80 md:shrink-0">
          <div className="flex min-h-32 w-full min-w-0 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <dt className="flex items-center gap-2 text-xs text-white/75">
              <span>Feels like</span>
            </dt>
            <dd className="mt-2 text-2xl font-medium">
              {Math.round(current.apparent_temperature)}°
            </dd>
          </div>
          <div className="flex min-h-32 w-full min-w-0 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <dt className="flex items-center gap-2 text-xs text-white/75">
              <Wind className="size-3.5" aria-hidden="true" />
              Wind
            </dt>
            <dd className="mt-2 text-2xl font-medium">
              {Math.round(current.wind_speed_10m)}
              <span className="ml-1 text-xs font-normal text-white/75">
                km/h
              </span>
            </dd>
            <dd className="text-xs text-white/75">
              {formatWindDirection(current.wind_direction_10m)}
            </dd>
          </div>
          <div className="flex min-h-32 w-full min-w-0 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <dt className="flex items-center gap-2 text-xs text-white/75">
              <Droplets className="size-3.5" aria-hidden="true" />
              Humidity
            </dt>
            <dd className="mt-2 text-2xl font-medium">
              {current.relative_humidity_2m}
              <span className="ml-0.5 text-sm font-normal text-white/75">
                %
              </span>
            </dd>
          </div>
          <div className="flex min-h-32 w-full min-w-0 flex-col justify-center rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <dt className="flex items-center gap-2 text-xs text-white/75">
              <SunMedium className="size-3.5" aria-hidden="true" />
              UV index
            </dt>
            <dd className="mt-2 text-2xl font-medium">
              {Math.round(current.uv_index)}
            </dd>
          </div>
        </dl>
      </div>
      {showWikipediaCredit && (
        <p className="absolute bottom-2 right-5 z-20 text-[10px] text-white/75">
          Photo: Wikipedia
        </p>
      )}
    </motion.section>
  );
}
