import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Mail } from "lucide-react"
import { WeatherIcon } from "../icons/weather-icon"
import { UserWithWeather } from "@/store/slices/User/userSlice"

export function UserCard({
  userId,
  userDetails,
  weather,
}: UserWithWeather) {
  const name =
    userDetails.name ||
    [userDetails?.name, userDetails?.gender, userDetails?.email]
      .filter(Boolean)
      .join(" / ");
  const gender = userDetails.gender || "-";
  const email = userDetails.email || "-";
  const location =
    userDetails.location?.city && userDetails.location?.country
      ? `${userDetails.location.city}, ${userDetails.location.country}`
      : userDetails.location?.city || userDetails.location?.country || "-";
  const image = userDetails.profileImage || "/placeholder.svg";

  const weatherIcon = weather.icon;
  const currentTemp =
    weather.currentTemp !== null && weather.currentTemp !== undefined
      ? Math.round(weather.currentTemp)
      : "--";
  const minTemp =
    weather.minTemp !== null && weather.minTemp !== undefined
      ? Math.round(weather.minTemp)
      : "--";
  const maxTemp =
    weather.maxTemp !== null && weather.maxTemp !== undefined
      ? Math.round(weather.maxTemp)
      : "--";

  return (
    <Link href={`/user/${userId}`} prefetch={true}>
      <Card className="group cursor-pointer transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 bg-card">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* Avatar and User Info */}
            <Avatar className="h-14 w-14 ring-2 ring-border transition-all duration-300 group-hover:ring-primary/50">
              <AvatarImage src={image} alt={name} />
              <AvatarFallback className="bg-secondary text-secondary-foreground">
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                {name}
              </h3>
              <p className="text-sm text-muted-foreground capitalize">{gender}</p>

              <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="truncate">{location}</span>
              </div>

              <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Mail className="h-3.5 w-3.5" />
                <span className="truncate">{email}</span>
              </div>
            </div>
          </div>

          {/* Weather Section */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <WeatherIcon code={weatherIcon} className="h-10 w-10" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{currentTemp}°</p>
                  <p className="text-xs text-muted-foreground">Current</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm text-foreground">
                  <span className="text-red-400">{maxTemp}°</span>
                  <span className="mx-1 text-muted-foreground">/</span>
                  <span className="text-blue-400">{minTemp}°</span>
                </p>
                <p className="text-xs text-muted-foreground">High / Low</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
