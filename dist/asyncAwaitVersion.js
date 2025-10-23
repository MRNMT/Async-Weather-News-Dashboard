"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// src/asyncAwaitVersion.ts
const https = __importStar(require("https"));
function fetchAsync(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => {
                data += chunk;
            });
            res.on('end', () => {
                try {
                    const parsedData = JSON.parse(data);
                    resolve(parsedData);
                }
                catch (e) {
                    reject(e);
                }
            });
        }).on('error', (e) => {
            reject(e);
        });
    });
}
async function fetchWeatherAsync(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const parsedData = await fetchAsync(url);
    if (parsedData.current_weather) {
        return {
            temperature: parsedData.current_weather.temperature,
            unit: parsedData.current_weather_units.temperature,
            time: parsedData.current_weather.time,
        };
    }
    else {
        throw new Error('Weather data not found.');
    }
}
async function fetchNewsAsync() {
    const url = 'https://dummyjson.com/posts';
    const parsedData = await fetchAsync(url);
    if (parsedData.posts) {
        return parsedData.posts;
    }
    else {
        throw new Error('News data not found.');
    }
}
// Async/Await Implementation
async function getWeatherDataAndNewsAsync(latitude, longitude) {
    try {
        const weatherData = await fetchWeatherAsync(latitude, longitude);
        const newsData = await fetchNewsAsync();
        return { weather: weatherData, news: newsData };
    }
    catch (error) {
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
    }
    catch (error) {
        console.error(error.message);
    }
})();
