// src/components/WeatherAnimation.jsx
import "./WeatherAnimation.css";

export default function WeatherAnimation({ type }) {
  if (type === "rain") return <RainAnimation />;
  if (type === "clear") return <SunAnimation />;
  if (type === "snow") return <SnowAnimation />;
  if (type === "thunderstorm") return <ThunderstormAnimation />;
  if (type === "cloudy") return <CloudAnimation />;
  if (type === "fog") return <FogAnimation />;
  return null;
}

function RainAnimation() {
  return (
    <div className="animation-container rain">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="raindrop" style={{ "--i": i }} />
      ))}
    </div>
  );
}

function SunAnimation() {
  return (
    <div className="animation-container clear">
      <div className="sun">
        <div className="sun-core" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="sun-ray" style={{ "--i": i }} />
        ))}
      </div>
    </div>
  );
}

function SnowAnimation() {
  return (
    <div className="animation-container snow">
      {Array.from({ length: 25 }).map((_, i) => (
        <div key={i} className="snowflake" style={{ "--i": i }}>❄</div>
      ))}
    </div>
  );
}

function ThunderstormAnimation() {
  return (
    <div className="animation-container thunderstorm">
      {Array.from({ length: 15 }).map((_, i) => (
        <div key={i} className="raindrop heavy" style={{ "--i": i }} />
      ))}
      <div className="lightning" />
    </div>
  );
}

function CloudAnimation() {
  return (
    <div className="animation-container cloudy">
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />
    </div>
  );
}

function FogAnimation() {
  return (
    <div className="animation-container fog">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="fog-line" style={{ "--i": i }} />
      ))}
    </div>
  );
}