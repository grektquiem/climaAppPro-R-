// Funciones para procesar los datos de la API (5 días / 3 horas)
export const calculateStats = (forecastList) => {
  const temps = forecastList.map(item => item.main.temp);
  
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const avg = temps.reduce((a, b) => a + b, 0) / temps.length;

  return {
    min: Math.round(min),
    max: Math.round(max),
    avg: Math.round(avg)
  };
};

// Generación de alertas por reglas simples [cite: 27]
export const getAlerts = (forecastList) => {
  const hasRain = forecastList.some(item => item.weather[0].main === 'Rain');
  const isHot = forecastList.some(item => item.main.temp > 30);

  if (isHot) return "⚠️ Alerta: Se aproxima una ola de calor.";
  if (hasRain) return "🌧️ Aviso: Se esperan días lluviosos.";
  return "✅ Clima estable para los próximos días.";
};