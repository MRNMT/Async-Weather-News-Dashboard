// src/callbackVersion.ts
import * as https from 'https';

interface WeatherData {
    temperature: number;
    unit: string;
    time: string;
}

interface NewsArticle {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
    views: number;
    userId: number;
}

interface NewsResponse {
    posts: NewsArticle[];
    total: number;
    skip: number;
    limit: number;
}

type Callback<T> = (error: Error | null, data?: T) => void;

function fetchWeatherCallback(latitude: number, longitude: number, callback: Callback<WeatherData>): void {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        res.on('end', () => {
            try {
                const parsedData = JSON.parse(data);
                if (parsedData.current_weather) {
                    const weather: WeatherData = {
                        temperature: parsedData.current_weather.temperature,
                        unit: parsedData.current_weather_units.temperature,
                        time: parsedData.current_weather.time,
                    };
                    callback(null, weather);
                } else {
                    callback(new Error('Weather data not found.'));
                }
            } catch (e: any) {
                callback(e);
            }
        });
    }).on('error', (e) => {
        callback(e);
    });
}

function fetchNewsCallback(callback: Callback<NewsArticle[]>): void {
    const url = 'https://dummyjson.com/posts';

    https.get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        res.on('end', () => {
            try {
                const parsedData: NewsResponse = JSON.parse(data);
                if (parsedData.posts) {
                    callback(null, parsedData.posts);
                } else {
                    callback(new Error('News data not found.'));
                }
            } catch (e: any) {
                callback(e);
            }
        });
    }).on('error', (e) => {
        callback(e);
    });
}

// Callback Hell Demonstration
function getWeatherDataAndNewsCallbackHell(latitude: number, longitude: number, displayCallback: Callback<{ weather: WeatherData, news: NewsArticle[] }>): void {
    fetchWeatherCallback(latitude, longitude, (weatherError, weatherData) => {
        if (weatherError) {
            return displayCallback(weatherError);
        }
        fetchNewsCallback((newsError, newsData) => {
            if (newsError) {
                return displayCallback(newsError);
            }
            displayCallback(null, { weather: weatherData!, news: newsData! });
        });
    });
}

// Example Usage
console.log('--- Callback Version ---');
getWeatherDataAndNewsCallbackHell(52.52, 13.41, (error, data) => {
    if (error) {
        console.error('Error fetching data:', error.message);
    } else {
        console.log('Weather:', data!.weather);
        console.log('News Headlines:');
        data!.news.slice(0, 5).forEach((article) => console.log(`- ${article.title}`));
    }
});
