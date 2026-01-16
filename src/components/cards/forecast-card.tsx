import { Card, CardContent } from "@/components/ui/card"
import { WeatherIcon } from "../icons/weather-icon"
import { DailyForecast } from "@/store/slices/User/userSlice"
import { getDayName } from "@/lib/utils";

export function ForecastCard({ date, icon, highTemp, lowTemp }: DailyForecast) {
  const dayName = getDayName(date);

  return (
    <Card className="bg-card transition-all duration-200 hover:border-primary/30">
      <CardContent className="p-4 text-center">
        <p className="font-medium text-foreground">{dayName}</p>
        <p className="text-xs text-muted-foreground mb-3">{date}</p>

        <div className="flex justify-center mb-3">
          <WeatherIcon code={icon} className="h-10 w-10" />
        </div>

        <div className="space-y-1">
          <p className="text-lg font-semibold text-red-400">
            {highTemp !== null && highTemp !== undefined ? Math.round(highTemp) : "--"}°
          </p>
          <p className="text-sm text-blue-400">
            {lowTemp !== null && lowTemp !== undefined ? Math.round(lowTemp) : "--"}°
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
