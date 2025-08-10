export const kelvinToCelsius = (kelvin: number): number => {
  return Math.round(kelvin - 273.15);
};

export const kelvinToFahrenheit = (kelvin: number): number => {
  return Math.round((kelvin - 273.15) * 9/5 + 32);
};

export const formatTemperature = (temperature: number, unit: 'C' | 'F' = 'C', isKelvin: boolean = true): string => {
  let temp: number;
  
  if (isKelvin) {
    // Convert from Kelvin
    temp = unit === 'C' ? kelvinToCelsius(temperature) : kelvinToFahrenheit(temperature);
  } else {
    // Temperature is already in Celsius
    if (unit === 'C') {
      temp = Math.round(temperature);
    } else {
      temp = Math.round(temperature * 9/5 + 32);
    }
  }
  
  return `${temp}°${unit}`;
};

export const formatTemperatureRange = (
  minKelvin: number, 
  maxKelvin: number, 
  unit: 'C' | 'F' = 'C'
): string => {
  const min = unit === 'C' ? kelvinToCelsius(minKelvin) : kelvinToFahrenheit(minKelvin);
  const max = unit === 'C' ? kelvinToCelsius(maxKelvin) : kelvinToFahrenheit(maxKelvin);
  return `${min}°${unit} - ${max}°${unit}`;
}; 