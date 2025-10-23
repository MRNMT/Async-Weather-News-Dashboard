// src/asyncAwaitVersion.ts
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

function fetchAsync<T>(url: string): Promise<T> {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const parsedData: T = JSON.parse(data);
                    resolve(parsedData);
                } catch (e: any) {
                    reject(e);
                }
            });
        }).on('error', (e) => {
            reject(e);
        });
    });
}

async function fetchWeatherAsync(latitude: number, longitude: number): Promise<WeatherData> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const parsedData = await fetchAsync<{ current_weather: any, current_weather_units: any }>(url);
    if (parsedData.current_weather) {
        return {
            temperature: parsedData.current_weather.temperature,
            unit: parsedData.current_weather_units.temperature,
            time: parsedData.current_weather.time,
        };
    } else {
        throw new Error('Weather data not found.');
    }
}

async function fetchNewsAsync(): Promise<NewsArticle[]> {
    const url = 'https://dummyjson.com/posts';
    const parsedData = await fetchAsync<NewsResponse>(url);
    if (parsedData.posts) {
        return parsedData.posts;
    } else {
        throw new Error('News data not found.');
    }
}

// Async/Await Implementation
async function getWeatherDataAndNewsAsync(latitude: number, longitude: number): Promise<{ weather: WeatherData, news: NewsArticle[] }> {
    try {
        const weatherData = await fetchWeatherAsync(latitude, longitude);
        const newsData = await fetchNewsAsync();
        return { weather: weatherData, news: newsData };
    } catch (error: any) {
        throw new Error(`Error fetching data: ${error.message}`);
    }
}

// Example Usage
console.log('--- Async/Await Version ---');
(async () => {
    try {
        const data = await getWeatherDataAndNewsAsync(52.52, 13.41);
        console.log('Weather:', data.weather);
        console.log('News Headlines:');
        data.news.slice(0, 5).forEach((article) => console.log(`- ${article.title}`));
    } catch (error: any) {
        console.error(error.message);
    }
})();
