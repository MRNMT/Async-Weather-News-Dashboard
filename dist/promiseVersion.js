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
// src/promiseVersion.ts
const https = __importStar(require("https"));
function fetchPromise(url) {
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
function fetchWeatherPromise(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    return fetchPromise(url)
        .then(parsedData => {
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
    });
}
function fetchNewsPromise() {
    const url = 'https://dummyjson.com/posts';
    return fetchPromise(url)
        .then(parsedData => {
        if (parsedData.posts) {
            return parsedData.posts;
        }
        else {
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
