"use client"

import Link from "next/link"
import { ArrowLeft, MapPin, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Header } from "@/components/Header"
import { useParams } from "next/navigation"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { getUserById } from "@/store/slices/User/userSlice"
import { useEffect } from "react"
import { WeatherIcon } from "@/components/icons/weather-icon"
import { ForecastCard } from "@/components/cards/forecast-card"

export default function UserDetailPage() {
  const { id: userId }: { id: string } = useParams();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (userId) {
      dispatch(getUserById(userId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const { selectedUser } = useAppSelector(s => s.users);

  if (!selectedUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Header title="User Details" />
        <div className="p-8">User not found.</div>
        <Link href="/" prefetch={true}>
          <Button variant="ghost" className="mt-4 gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Users
          </Button>
        </Link>
      </div>
    )
  }

  const { userDetails, weather } = selectedUser;
  const name = userDetails.name || "-";
  const gender = userDetails.gender || "-";
  const email = userDetails.email || "-";
  const location = userDetails.location?.city && userDetails.location?.country
    ? `${userDetails.location.city}, ${userDetails.location.country}`
    : userDetails.location?.city || userDetails.location?.country || "-";
  const image = userDetails.profileImage || "/placeholder.svg";

  const weatherIcon = weather.icon;
  const currentTemp = weather.currentTemp !== null && weather.currentTemp !== undefined
    ? Math.round(weather.currentTemp)
    : "--";
  const forecast = weather.forecast || [];


  return (
    <div className="min-h-screen bg-background">
      <Header title="User Details" />

      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/" prefetch={true}>
          <Button variant="ghost" className="mb-6 gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Users
          </Button>
        </Link>

        {/* User Profile Card */}
        <Card className="bg-card mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="h-28 w-28 ring-4 ring-border">
                <AvatarImage src={image} alt={name} />
                <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl">
                  {name
                    .split(" ")
                    .map((n) => n && n[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-foreground mb-1">{name}</h2>

                <div className="space-y-2 mt-4">
                  <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span className="capitalize">{gender}</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{location}</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{email}</span>
                  </div>
                </div>
              </div>

              {/* Current Weather Summary */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50">
                <WeatherIcon code={weatherIcon} className="h-14 w-14" />
                <div>
                  <p className="text-3xl font-bold text-foreground">{currentTemp}°C</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <section>
          <h3 className="text-lg font-semibold text-foreground mb-4">7-Day Weather Forecast</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {forecast.length > 0 ? (
              forecast.map((day, index) => {
                return (
                  <ForecastCard
                    key={index}
                    {...day}
                  />
                );
              })
            ) : (
              <div className="col-span-7 py-4 text-center text-muted-foreground">No forecast data available.</div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
