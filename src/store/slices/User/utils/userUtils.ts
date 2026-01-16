import { RandomUserApiUser } from "@/types/user";
import { UserDetails, UserWithWeather, WeatherInfo } from "../userSlice";

// Helper for empty WeatherInfo
export function createEmptyWeather(): WeatherInfo {
    return {
        icon: null,
        currentTemp: null,
        minTemp: null,
        maxTemp: null,
        forecast: null,
    };
}

export function createUserWithWeather(
    userDetails: UserDetails,
    weather: WeatherInfo,
    userId?: string
): UserWithWeather {
    if (!userId) {
        throw new Error('userId is required to create UserWithWeather');
    }

    return {
        userId,
        userDetails: {
            ...userDetails,
            location: {
                ...(userDetails.location || {}),
            },
        },
        weather: {
            ...weather,
        },
    };
}


// Cast a raw user object (as returned from randomuser.me) to UserDetails
export function castToUserDetails(user: RandomUserApiUser): UserDetails {
    return {
        name: user?.name && user.name.first && user.name.last
            ? `${user.name.first} ${user.name.last}`
            : null,
        gender: user?.gender || null,
        profileImage: user?.picture?.large || null,
        location: {
            city: user?.location?.city || null,
            country: user?.location?.country || null,
        },
        email: user?.email || null,
    };
}

export function weatherCodeToIcon(
    code?: number
) {
    if (code === undefined || code === null) return null;

    // Codes ref: https://open-meteo.com/en/docs#api_form
    if (code === 0) return "sunny";                                  // Clear sky
    if (code === 1) return "mostly_sunny";                           // Mainly clear
    if (code === 2) return "cloudy";                                 // Partly cloudy
    if (code === 3) return "overcast";                               // Overcast

    if (code === 45 || code === 48) return "foggy";                  // Fog
    if ([51, 53, 55].includes(code)) return "drizzle";               // Drizzle
    if ([56, 57].includes(code)) return "sleet";                     // Freezing Drizzle

    if ([61, 63, 65].includes(code)) return "rain";                  // Rain
    if ([66, 67].includes(code)) return "sleet";                     // Freezing Rain

    if ([71, 73, 75, 77].includes(code)) return "snow";              // Snow, snow grains
    if ([80, 81, 82].includes(code)) return "rain";                  // Rain showers
    if ([85, 86].includes(code)) return "snow";                      // Snow showers

    if (code === 95) return "thunderstorm";                          // Thunderstorm
    if ([96, 99].includes(code)) return "thunderstorm";              // Thunderstorm with hail

    return null;
}
