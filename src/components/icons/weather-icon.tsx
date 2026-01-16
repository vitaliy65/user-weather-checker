import { Sun, Cloud, CloudRain, Wind, CloudSun, CloudDrizzle, CloudFog, Snowflake, Zap } from "lucide-react";

interface WeatherIconProps {
  code?: string | null;
  className?: string;
}

export function WeatherIcon({ code, className = "h-8 w-8" }: WeatherIconProps) {
  switch (code) {
    case "sunny":
      return <Sun className={`${className} text-yellow-400`} />;
    case "mostly_sunny":
      return <CloudSun className={`${className} text-yellow-400`} />;
    case "cloudy":
    case "overcast":
      return <Cloud className={`${className} text-muted-foreground`} />;
    case "drizzle":
      return <CloudDrizzle className={`${className} text-blue-300`} />;
    case "rain":
      return <CloudRain className={`${className} text-blue-400`} />;
    case "foggy":
      return <CloudFog className={`${className} text-gray-400`} />;
    case "sleet":
      // Use both snowflake and rain color for sleet
      return (
        <span className="inline-flex relative">
          <CloudRain className={`${className} text-blue-400`} />
          <Snowflake className={`absolute top-0 left-0 ${className} text-cyan-200 opacity-80`} />
        </span>
      );
    case "snow":
      return <Snowflake className={`${className} text-cyan-200`} />;
    case "thunderstorm":
      return <Zap className={`${className} text-yellow-300`} />;
    default:
      return <Wind className={className} />;
  }
}
