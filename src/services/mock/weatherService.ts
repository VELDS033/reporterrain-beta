import { IWeatherService } from "@/services/api/interfaces";
import { mockWeatherNow, mockForecast, mockFloodRisk } from "@/mock/weather";

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

class MockWeatherService implements IWeatherService {
  async getCurrent() {
    await delay();
    return mockWeatherNow;
  }
  async getForecast() {
    await delay();
    return mockForecast;
  }
  async getFloodRisk() {
    await delay(350);
    return mockFloodRisk;
  }
}

export const weatherService = new MockWeatherService();
