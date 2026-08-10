import { useEffect, useState } from "react";
import * as api from "../../mock/api";
import { Button, Card, SectionHeading, Select, LoadingGrid, ErrorState, StatCard } from "../../components/ui";

const LOCATIONS = ["Tiruchengode", "Namakkal", "Erode"];
const CONDITION_ICON = {
  Sunny: "☀️",
  Clear: "☀️",
  Cloudy: "☁️",
  "Partly Cloudy": "⛅",
  Rain: "🌧️",
  Showers: "🌦️",
  Thunderstorm: "⛈️",
  Storm: "⛈️",
  Mist: "🌫️",
  Fog: "🌫️",
  Haze: "🌫️",
  Snow: "❄️",
};

const CONDITION_PHRASE = {
  Sunny: "Clear skies and bright sun.",
  Clear: "Clear skies with great visibility.",
  Cloudy: "Cloudy conditions with mild light.",
  "Partly Cloudy": "A mix of sun and clouds.",
  Rain: "Rain showers are expected.",
  Showers: "Passing showers throughout the day.",
  Thunderstorm: "Thunderstorms possible — take precautions.",
  Storm: "Stormy weather approaching.",
  Mist: "Low mist reducing visibility.",
  Fog: "Foggy conditions — drive carefully.",
  Haze: "Hazy skies with lower visibility.",
  Snow: "Snowfall expected.",
};

export default function Weather() {
  const [location, setLocation] = useState("Tiruchengode");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [detectedCoords, setDetectedCoords] = useState(null);
  const [liveMessage, setLiveMessage] = useState("");

  function load(loc) {
    setLoading(true);
    setError(null);
    api.getWeather(loc)
      .then((weatherData) => {
        setData(weatherData);
        if (typeof loc === "object" && loc !== null) {
          setDetectedCoords({ latitude: loc.latitude, longitude: loc.longitude });
          setLocation(weatherData.location);
          setLiveMessage(`Detected location: ${loc.latitude.toFixed(3)}, ${loc.longitude.toFixed(3)} — using ${weatherData.location}`);
        } else {
          setDetectedCoords(null);
          setLiveMessage("");
        }
      })
      .catch((e) => setError(e.message || "Unable to load weather data. Please try again."))
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(location); }, [location]);

  function detectLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    setError(null);
    setLiveMessage("Searching for your current location...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        load({ latitude: position.coords.latitude, longitude: position.coords.longitude });
      },
      (err) => {
        setLoading(false);
        setError(err.message || "Unable to determine your location.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  return (
    <div>
      <SectionHeading
        eyebrow="Weather Module"
        title="Weather Dashboard"
        action={
          <div className="flex flex-col sm:flex-row gap-3 items-end">
            <Select value={location} onChange={(e) => setLocation(e.target.value)}>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </Select>
            <Button variant="secondary" onClick={detectLocation}>Use my location</Button>
          </div>
        }
      />

      {loading && <LoadingGrid rows={4} />}
      {error && <ErrorState message={error} onRetry={() => load(location)} />}

      {!loading && !error && data && (
        <div className="space-y-6">
          {liveMessage && (
            <div className="rounded-2xl border border-field-200 bg-field-50 px-4 py-3 text-sm text-field-700">
              {liveMessage}
            </div>
          )}
          <Card className="bg-field-700 border-field-700 text-white">
            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
              <div>
                <div className="text-xs uppercase tracking-widest text-field-100">{data.location}</div>
                <div className="font-display text-5xl mt-2">{data.temp}°C</div>
                <div className="flex items-center gap-2 text-field-100 mt-3 text-sm">
                  <span className="text-3xl">{CONDITION_ICON[data.condition] || "🌤️"}</span>
                  <span>{data.condition}</span>
                </div>
                <div className="text-field-100/80 mt-2 text-sm">{CONDITION_PHRASE[data.condition] || data.description}</div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full xl:w-auto text-sm">
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-field-100 text-xs">Feels like</div>
                  <div className="font-mono text-lg">{data.feelsLike}°</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-field-100 text-xs">Humidity</div>
                  <div className="font-mono text-lg">{data.humidity}%</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-field-100 text-xs">Wind</div>
                  <div className="font-mono text-lg">{data.wind} km/h</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-field-100 text-xs">UV index</div>
                  <div className="font-mono text-lg">{data.uvIndex}</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-field-100 text-xs">Rain chance</div>
                  <div className="font-mono text-lg">{data.chanceOfRain}%</div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-muted">Today's insight</div>
                  <div className="font-display text-xl text-ink mt-1">{data.description}</div>
                </div>
                <div className="text-right text-sm text-muted">
                  <div>Sunrise {data.sunrise}</div>
                  <div>Sunset {data.sunset}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-ink">
                <div className="rounded-2xl bg-field-50 p-4">
                  <div className="text-xs text-muted">Pressure</div>
                  <div className="font-mono text-lg">{data.pressure} hPa</div>
                </div>
                <div className="rounded-2xl bg-field-50 p-4">
                  <div className="text-xs text-muted">Visibility</div>
                  <div className="font-mono text-lg">{data.visibility} km</div>
                </div>
                <div className="rounded-2xl bg-field-50 p-4">
                  <div className="text-xs text-muted">Cloud cover</div>
                  <div className="font-mono text-lg">{data.cloudCover}%</div>
                </div>
                <div className="rounded-2xl bg-field-50 p-4">
                  <div className="text-xs text-muted">Dew point</div>
                  <div className="font-mono text-lg">{data.dewPoint}°</div>
                </div>
              </div>
            </Card>

            <Card>
              <div className="text-sm font-medium text-ink mb-3">5-day forecast</div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {data.forecast.map((d) => (
                  <Card key={d.day} className="text-center border-field-200 bg-field-50">
                    <div className="text-xs text-muted mb-1">{d.day}</div>
                    <div className="text-3xl mb-1">{CONDITION_ICON[d.condition] || "🌤️"}</div>
                    <div className="font-medium text-ink mb-1">{d.high}° / {d.low}°</div>
                    <div className="text-xs text-muted">{d.condition}</div>
                    <div className="text-xs text-field-700 mt-2">{d.rainChance}% rain</div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
