export const kelvinToCelsius = (kelvin: number): number => {
  return Math.round(kelvin - 273.15);
};

export const kelvinToFahrenheit = (kelvin: number): number => {
  return Math.round((kelvin - 273.15) * 9/5 + 32);
};

export const formatTemperature = (kelvin: number, unit: 'C' | 'F' = 'C'): string => {
  const temp = unit === 'C' ? kelvinToCelsius(kelvin) : kelvinToFahrenheit(kelvin);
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