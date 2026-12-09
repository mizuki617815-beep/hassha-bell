function meteo(startISO) {
  // 7 past days + 8 forecast days, deterministic winter weather
  const d0 = new Date(startISO + 'T00:00:00+09:00'); d0.setDate(d0.getDate() - 7);
  const H = { time: [], temperature_2m: [], precipitation_probability: [], weather_code: [], wind_speed_10m: [], relative_humidity_2m: [], apparent_temperature: [], precipitation: [], wind_gusts_10m: [] };
  const D = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], precipitation_probability_max: [], sunrise: [], sunset: [] };
  const codes = [1, 2, 3, 61, 0, 1, 3, 2, 0, 61, 3, 1, 0, 2, 71];
  const pad = n => String(n).padStart(2, '0');
  for (let k = 0; k < 15; k++) {
    const d = new Date(d0.getTime() + k * 864e5); const ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const c = codes[k]; D.time.push(ds); D.weather_code.push(c);
    let mx = -99, mn = 99;
    for (let h = 0; h < 24; h++) {
      const t = 6 + 6 * Math.sin((h - 9) / 24 * 2 * Math.PI) + (k % 3);
      mx = Math.max(mx, t); mn = Math.min(mn, t);
      H.time.push(`${ds}T${pad(h)}:00`); H.temperature_2m.push(+t.toFixed(1)); H.apparent_temperature.push(+(t - 2.5).toFixed(1));
      H.precipitation_probability.push(c >= 61 ? 70 : 10); H.weather_code.push(c); H.wind_speed_10m.push(3 + (h % 4)); H.wind_gusts_10m.push(7);
      H.relative_humidity_2m.push(55); H.precipitation.push(c >= 61 ? 1.2 : 0);
    }
    D.temperature_2m_max.push(+mx.toFixed(1)); D.temperature_2m_min.push(+mn.toFixed(1)); D.precipitation_probability_max.push(c >= 61 ? 70 : 10);
    D.sunrise.push(`${ds}T06:42`); D.sunset.push(`${ds}T16:30`);
  }
  return { hourly: H, daily: D };
}


module.exports={meteoMock:meteo};