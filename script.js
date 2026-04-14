async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!location) {
    resultDiv.innerHTML = "Please enter a location.";
    return;
  }

  const apiKey = "264a9e03eed34059b07150727261404";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      resultDiv.innerHTML = "Location not found.";
      return;
    }

    const temp = data.current.temp_c;
    const condition = data.current.condition.text;
    const city = data.location.name;
    const country = data.location.country;

    resultDiv.innerHTML = `
      <h3>${city}, ${country}</h3>
      <p>🌡 Temperature: ${temp} °C</p>
      <p>🌤 Condition: ${condition}</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "Error fetching data.";
    console.error(error);
  }
}