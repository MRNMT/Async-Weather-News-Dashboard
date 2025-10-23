// src/promiseVersion.ts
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

function fetchPromise<T>(url: string): Promise<T> {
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

function fetchWeatherPromise(latitude: number, longitude: number): Promise<WeatherData> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    return fetchPromise<{ current_weather: any, current_weather_units: any }>(url)
        .then(parsedData => {
            if (parsedData.current_weather) {
                return {
                    temperature: parsedData.current_weather.temperature,
                    unit: parsedData.current_weather_units.temperature,
                    time: parsedData.current_weather.time,
                };
            } else {
                throw new Error('Weather data not found.');
            }
        });
}

function fetchNewsPromise(): Promise<NewsArticle[]> {
    const url = 'https://dummyjson.com/posts';
    return fetchPromise<NewsResponse>(url)
        .then(parsedData => {
            if (parsedData.posts) {
                return parsedData.posts;
            } else {
                throw new Error('News data not found.');
            }
        });
}

// Promise Chaining
console.log('--- Promise Version (Chaining) ---');
fetchWeatherPromise(52.52, 13.41)
    .then(weatherData => {
        console.log('Weather:', weatherData);
        return fetchNewsPromise();
    })
    .then(newsData => {
        console.log('News Headlines:');
        newsData.slice(0, 5).forEach((article) => console.log(`- ${article.title}`));
    })
    .catch(error => {
        console.error('Error fetching data:', error.message);
    });

// Promise.all()
console.log('\n--- Promise Version (Promise.all) ---');
Promise.all([
    fetchWeatherPromise(52.52, 13.41),
    fetchNewsPromise()
])
    .then(([weatherData, newsData]) => {
        console.log('Weather (Promise.all):', weatherData);
        console.log('News Headlines (Promise.all):');
        newsData.slice(0, 5).forEach((article) => console.log(`- ${article.title}`));
    })
    .catch(error => {
        console.error('Error fetching data with Promise.all:', error.message);
    });

// Promise.race()
console.log('\n--- Promise Version (Promise.race) ---');
Promise.race([
    fetchWeatherPromise(52.52, 13.41),
    fetchNewsPromise()
])
    .then(data => {
        console.log('Fastest response (Promise.race):', data);
    })
    .catch(error => {
        console.error('Error with Promise.race:', error.message);
    });
