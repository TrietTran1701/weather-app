export const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

export const getWindDirectionArrow = (degrees: number): string => {
  const arrows = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  const index = Math.round(degrees / 45) % 8;
  return arrows[index];
};

export const getWindSpeedDescription = (speed: number): string => {
  if (speed < 1) return 'Calm';
  if (speed < 5) return 'Light breeze';
  if (speed < 10) return 'Gentle breeze';
  if (speed < 15) return 'Moderate breeze';
  if (speed < 20) return 'Fresh breeze';
  if (speed < 25) return 'Strong breeze';
  if (speed < 30) return 'Near gale';
  if (speed < 35) return 'Gale';
  if (speed < 40) return 'Strong gale';
  return 'Storm';
}; 