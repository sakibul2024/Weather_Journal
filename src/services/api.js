const API_Key = '2e9b22cbd0f9cb7b54edf3001250bca8';
const Base_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const getWeatherData = async (lat, lon) => {
  try {
    const response = await fetch(
      `${Base_URL}?lat=${lat}&lon=${lon}&appid=${API_Key}&units=metric`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch weather data');
    }

    return data;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};


export const getWeatherByCity = async (cityName) => {
  try {
    const response = await fetch(
      `${Base_URL}?q=${cityName}&appid=${API_Key}&units=metric`
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'City not found');
    }
    return data;
  } catch (error) {
    console.error('Error fetching city weather:', error);
    throw error; 
  }
};