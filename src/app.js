const btnSearch = document.getElementById("btnSearch");
const iptSearch = document.getElementById("iptSearch");
const skyIcon = document.getElementById("spanIcon");
let lat;
let lon;

let hourNow;

let x = { city: "brasilia" };
localStorage.setItem('apiFDC', JSON.stringify(x));

document.addEventListener("DOMContentLoaded", () => {
    hourNow = getHr();

    const cityDefault = JSON.parse(localStorage.getItem("apiFDC"));
    searchWeather(cityDefault.city);
});

btnSearch.addEventListener("click", (e) => {
    const city = iptSearch.value;

    if (city == "") {
        alert("Informe uma cidade.")
    }
    searchWeather(city);
});

function searchWeather(city) {
    const apiUrl = _api.base_url + _api.methods.weather + "?" + "q=" + city + "&" + _api.key + "&" + _api.lang + "&" + _api.units;

    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {

            console.log(data);

            if (data.cod == "404") {
                alert("Cidade não encontrada.");
                return;
            }
            //--- Card xxx
            const dateNow = convertDate(data.dt, data.timezone);
            const gmt = convertGmt(data.timezone);


            document.getElementById("spanContry").innerHTML = data.sys.country;
            document.getElementById("spanData").innerHTML = dateNow.time[0] + ":" + dateNow.time[1] + " " + gmt;
            document.getElementById("imgSky").src = `src/img/${data.weather[0].icon}.jpg`;


            const cardText = document.querySelectorAll(".cardText");

            if (_fontColor[data.weather[0].icon] == "wF") {
                cardText.forEach((element) => {
                    element.classList.remove("font-color-black");
                    element.classList.add("font-color-white");
                });
            } else {
                cardText.forEach((element) => {
                    element.classList.remove("font-color-white");
                    element.classList.add("font-color-black");
                });
            }

            document.getElementById("spanCity").innerHTML = convertUpperCase(city);
            document.getElementById("spanTempNow").innerHTML = Math.trunc(data.main.temp) + "°C";
            document.getElementById("spanWeather").innerHTML = convertUpperCase(data.weather[0].description);

            //--- Card do Clima
            const tempMax = Math.trunc(data.main.temp_max);
            const tempMin = Math.trunc(data.main.temp_min);
            const Wind = `<i class="icofont-arrow-down float-end icofont-2x" style="transform:rotate(${data.wind.deg}deg)"></i>` + Math.trunc(data.wind.speed * 3.6) + " Km/h";

            document.getElementById("feelsLike").innerHTML = Math.trunc(data.main.feels_like) + "°C";
            document.getElementById("spanTemp").innerHTML = `${tempMax}°C / ${tempMin}°C`;
            document.getElementById("spanHumidity").innerHTML = data.main.humidity + "%";
            document.getElementById("spanPressure").innerHTML = data.main.pressure + " md";;
            document.getElementById("spanWind").innerHTML = Wind;
            document.getElementById("spanVisibility").innerHTML = Math.trunc(data.visibility / 1000) + " Km";;
            document.getElementById("spanCloudiness").innerHTML = data.weather[0].description;

            const sunRiseDate = convertDate(data.sys.sunrise, data.timezone);
            const sunSetDate = convertDate(data.sys.sunset, data.timezone);

            document.getElementById("spanSunRise").innerHTML = sunRiseDate.time[0] + ":" + sunRiseDate.time[1];
            document.getElementById("spanSunSet").innerHTML = sunSetDate.time[0] + ":" + sunSetDate.time[1];

            //--- Latitude e Longitude
            lat = data.coord.lat;
            lon = data.coord.lon;

            // Card da qualidade do ar.
            const apiUrlAirPollution = _api.base_url + _api.methods.air_pollution + "?" + "lat=" + lat + "&" + "lon="
                + lon + "&" + _api.key + "&" + _api.lang + "&" + _api.units;

            fetch(apiUrlAirPollution)
                .then(res => res.json())
                .then(data => {

                    let mainPollutant;
                    let mainPollutantValue;

                    const o3 = data.list[0].components.o3;
                    let indexO3;
                    let concertationO3;

                    switch (true) {
                        case o3 >= 0 && o3 <= 33:
                            indexO3 = 1;
                            concertationO3 = "Baixa concentração de poluente"
                            break;
                        case o3 >= 34 && o3 <= 66:
                            indexO3 = 2;
                            concertationO3 = "Baixa concentração de poluente"
                            break;
                        case o3 >= 67 && o3 <= 100:
                            indexO3 = 3;
                            concertationO3 = "Baixa concentração de poluente"
                            break;
                        case o3 >= 101 && o3 <= 120:
                            indexO3 = 4;
                            concertationO3 = "Concentração moderada de poluente"
                            break;
                        case o3 >= 121 && o3 <= 140:
                            indexO3 = 5;
                            concertationO3 = "Concentração moderada de poluente"
                            break;
                        case o3 >= 141 && o3 <= 160:
                            indexO3 = 6;
                            concertationO3 = "Concentração moderada de poluente"
                            break;
                        case o3 >= 161 && o3 <= 187:
                            indexO3 = 7;
                            concertationO3 = "Alta concentração de poluente"
                            break;
                        case o3 >= 188 && o3 <= 213:
                            indexO3 = 8;
                            concertationO3 = "Alta concentração de poluente"
                            break;
                        case o3 >= 214 && o3 <= 240:
                            indexO3 = 9;
                            concertationO3 = "Alta concentração de poluente"
                            break;
                        case o3 >= 241:
                            indexO3 = 10;
                            concertationO3 = "Concentração muito alta de poluente"
                            break;
                    }

                    mainPollutant = "Ozônio";
                    mainPollutantValue = o3;

                    const no2 = data.list[0].components.no2;
                    let indexNo2;
                    let concertationNo2;

                    switch (true) {
                        case no2 >= 0 && no2 <= 67:
                            indexNo2 = 1;
                            concertationNo2 = "Baixa concentração de poluente";
                            break;
                        case no2 >= 68 && no2 <= 134:
                            indexNo2 = 2;
                            concertationNo2 = "Baixa concentração de poluente";
                            break;
                        case no2 >= 135 && no2 <= 200:
                            indexNo2 = 3;
                            concertationNo2 = "Baixa concentração de poluente";
                            break;
                        case no2 >= 201 && no2 <= 267:
                            indexNo2 = 4;
                            concertationNo2 = "Concentração moderada de poluente";
                            break;
                        case no2 >= 268 && no2 <= 334:
                            indexNo2 = 5;
                            concertationNo2 = "Concentração moderada de poluente";
                            break;
                        case no2 >= 335 && no2 <= 400:
                            indexNo2 = 6;
                            concertationNo2 = "Concentração moderada de poluente";
                            break;
                        case no2 >= 401 && no2 <= 467:
                            indexNo2 = 7;
                            concertationNo2 = "Alta concentração de poluente";
                            break;
                        case no2 >= 468 && no2 <= 534:
                            indexNo2 = 8;
                            concertationNo2 = "Alta concentração de poluente";
                            break;
                        case no2 >= 535 && no2 <= 600:
                            indexNo2 = 9;
                            concertationNo2 = "Alta concentração de poluente";
                            break;
                        case no2 >= 601:
                            indexNo2 = 10;
                            concertationNo2 = "Concentração muito alta de poluente";
                            break;
                    }

                    if (indexNo2 > indexO3) {
                        mainPollutant = "Dióxido de Nitrogênio";
                        mainPollutantValue = no2;
                    }

                    const so2 = data.list[0].components.so2;
                    let indexSo2;
                    let concertationSo2;

                    switch (true) {
                        case so2 >= 0 && so2 <= 88:
                            indexSo2 = 1;
                            concertationSo2 = "Baixa concentração de poluente";
                            break;
                        case so2 >= 89 && so2 <= 177:
                            indexSo2 = 2;
                            concertationSo2 = "Baixa concentração de poluente";
                            break;
                        case so2 >= 178 && so2 <= 266:
                            indexSo2 = 3;
                            concertationSo2 = "Baixa concentração de poluente";
                            break;
                        case so2 >= 267 && so2 <= 354:
                            indexSo2 = 4;
                            concertationSo2 = "Concentração moderada de poluente";
                            break;
                        case so2 >= 355 && so2 <= 443:
                            indexSo2 = 5;
                            concertationSo2 = "Concentração moderada de poluente";
                            break;
                        case so2 >= 444 && so2 <= 532:
                            indexSo2 = 6;
                            concertationSo2 = "Concentração moderada de poluente";
                            break;
                        case so2 >= 533 && so2 <= 710:
                            indexSo2 = 7;
                            concertationSo2 = "Alta concentração de poluente";
                            break;
                        case so2 >= 711 && so2 <= 887:
                            indexSo2 = 8;
                            concertationSo2 = "Alta concentração de poluente";
                            break;
                        case so2 >= 888 && so2 <= 1064:
                            indexSo2 = 9;
                            concertationSo2 = "Alta concentração de poluente";
                            break;
                        case so2 >= 1065:
                            indexSo2 = 10;
                            concertationSo2 = "Concentração muito alta de poluente";
                            break;
                    }

                    if (indexNo2 < indexSo2) {
                        mainPollutant = "Dióxido de Enxofre";
                        mainPollutantValue = so2;
                    }

                    const pm25 = data.list[0].components.pm2_5;
                    let indexPm25;
                    let concertationPm25;

                    switch (true) {
                        case pm25 >= 0 && pm25 <= 11:
                            indexPm25 = 1;
                            concertationPm25 = "Baixa concentração de poluente";
                            break;
                        case pm25 >= 12 && pm25 <= 23:
                            indexPm25 = 2;
                            concertationPm25 = "Baixa concentração de poluente";
                            break;
                        case pm25 >= 24 && pm25 <= 35:
                            indexPm25 = 3;
                            concertationPm25 = "Baixa concentração de poluente";
                            break;
                        case pm25 >= 36 && pm25 <= 41:
                            indexPm25 = 4;
                            concertationPm25 = "Concentração moderada de poluente";
                            break;
                        case pm25 >= 42 && pm25 <= 47:
                            indexPm25 = 5;
                            concertationPm25 = "Concentração moderada de poluente";
                            break;
                        case pm25 >= 48 && pm25 <= 53:
                            indexPm25 = 6;
                            concertationPm25 = "Concentração moderada de poluente";
                            break;
                        case pm25 >= 54 && pm25 <= 58:
                            indexPm25 = 7;
                            concertationPm25 = "Alta concentração de poluente";
                            break;
                        case pm25 >= 59 && pm25 <= 64:
                            indexPm25 = 8;
                            concertationPm25 = "Alta concentração de poluente";
                            break;
                        case pm25 >= 65 && pm25 <= 70:
                            indexPm25 = 9;
                            concertationPm25 = "Alta concentração de poluente";
                            break;
                        case pm25 >= 71:
                            indexPm25 = 10;
                            concertationPm25 = "Concentração muito alta de poluente";
                            break;
                    }

                    if (indexPm25 > indexSo2) {
                        mainPollutant = "PM2,5";
                        mainPollutantValue = pm25;
                    }

                    const pm10 = data.list[0].components.pm10;
                    let indexPm10;
                    let concertationPm10;

                    switch (true) {
                        case pm10 >= 0 && pm10 <= 16:
                            indexPm10 = 1;
                            concertationPm10 = "Baixa concentração de poluente";;
                            break;
                        case pm10 >= 17 && pm10 <= 33:
                            indexPm10 = 2;
                            concertationPm10 = "Baixa concentração de poluente";;
                            break;
                        case pm10 >= 34 && pm10 <= 50:
                            indexPm10 = 3;
                            concertationPm10 = "Concentração moderada de poluente";
                            break;
                        case pm10 >= 51 && pm10 <= 58:
                            indexPm10 = 4;
                            concertationPm10 = "Concentração moderada de poluente";
                            break;
                        case pm10 >= 59 && pm10 <= 66:
                            indexPm10 = 5;
                            concertationPm10 = "Concentração moderada de poluente";
                            break;
                        case pm10 >= 67 && pm10 <= 75:
                            indexPm10 = 6;
                            concertationPm10 = "Concentração moderada de poluente";
                            break;
                        case pm10 >= 76 && pm10 <= 83:
                            indexPm10 = 7;
                            concertationPm10 = "Alta concentração de poluente";
                            break;
                        case pm10 >= 84 && pm10 <= 91:
                            indexPm10 = 8;
                            concertationPm10 = "Alta concentração de poluente";
                            break;
                        case pm10 >= 92 && pm10 <= 100:
                            indexPm10 = 9;
                            concertationPm10 = "Alta concentração de poluente";
                            break;
                        case pm10 >= 101:
                            indexPm10 = 10;
                            concertationPm10 = "Concentração muito alta de poluente";
                            break;
                    }

                    if (indexPm25 < indexPm10) {
                        mainPollutant = "Pm10";
                        mainPollutantValue = pm10;
                    }

                    const index = Math.max(indexO3, indexPm10, indexNo2, indexPm25, indexSo2);
                    let airPollution;
                    let mensageAtRisk;
                    let mensageGeneralPopulation;

                    switch (true) {
                        case index >= 1 && index <= 3:
                            airPollution = "Baixo";
                            mensageAtRisk = "Desfrute das suas atividades fora de casa.";
                            mensageGeneralPopulation = "Desfrute das suas atividades fora de casa.";
                            break;
                        case index >= 4 && index <= 6:
                            airPollution = "Moderado";
                            mensageAtRisk = "Adultos e crianças com problemas pulmonares e adultos com problemas cardíacos, que apresentam sintomas, devem considerar a redução da atividade física cansativa, principalmente ao ar livre.";
                            mensageGeneralPopulation = "Desfrute das suas atividades fora de casa.";
                            break;
                        case index >= 7 && index <= 9:
                            airPollution = "Alto";
                            mensageAtRisk = "Adultos e crianças com problemas pulmonares e adultos com problemas cardíacos devem reduzir o esforço físico, principalmente ao ar livre, e principalmente se apresentarem sintomas. As pessoas com asma podem achar que precisam usar o inalador de alívio com mais frequência. Os idosos também devem reduzir o esforço físico.";
                            mensageGeneralPopulation = "Qualquer pessoa com desconforto, como dor nos olhos, tosse ou dor de garganta, deve considerar reduzir a atividade, principalmente ao ar livre.";
                            break;
                        case index == 10:
                            airPollution = "Muito Alto";
                            mensageAtRisk = "Adultos e crianças com problemas pulmonares, adultos com problemas cardíacos e idosos devem evitar atividades físicas cansativas. As pessoas com asma podem achar que precisam usar o inalador de alívio com mais frequência.";
                            mensageGeneralPopulation = "Reduza o esforço físico, principalmente ao ar livre, especialmente se tiver sintomas como tosse ou dor de garganta.";
                            break;

                    }
                    document.getElementById("airPollution").innerHTML = airPollution;
                    document.getElementById("mensageAtRisk").innerHTML = mensageAtRisk;
                    document.getElementById("mensageGeneralPopulation").innerHTML = mensageGeneralPopulation;
                    document.getElementById("mainPollutant").innerHTML = `${mainPollutant} ${mainPollutantValue} μg/m3`;
                    document.getElementById("concertationO3").innerHTML = concertationO3;
                    document.getElementById("o3").innerHTML = o3;
                    document.getElementById("concertationNo2").innerHTML = concertationNo2;
                    document.getElementById("no2").innerHTML = no2;
                    document.getElementById("concertationSo2").innerHTML = concertationSo2;
                    document.getElementById("so2").innerHTML = so2;
                    document.getElementById("concertationpm25").innerHTML = concertationPm25;
                    document.getElementById("pm25").innerHTML = pm25;
                    document.getElementById("concertationPm10").innerHTML = concertationPm10;
                    document.getElementById("pm10").innerHTML = pm10;
                })
        });



    // Esta parte é sobre a previsão do tempo e clima.
    const apiUrlForecast = _api.base_url + _api.methods.forecast + "?" + "q=" + city + "&" + _api.key + "&" + _api.lang + "&" + _api.units;

    fetch(apiUrlForecast)
        .then(res => res.json())
        .then(data => {

            let i = 0;
            data.list.forEach((element) => {

                let dt_txt = element.dt_txt;
                let arrayYear = dt_txt.split(" ")[0].split("-");
                let arrayTemp = dt_txt.split(" ")[1].split(":");

                if (arrayTemp[0] == 12) {
                    i = i + 1;
                    let idDt = "forecastDt" + i.toString();
                    document.getElementById(idDt).innerHTML = arrayYear[2] + "/" + arrayYear[1] + "/" + arrayYear[0];
                    let idTemp = "forecastTemp" + i.toString();
                    document.getElementById(idTemp).innerHTML = element.main.temp + "°C";
                    let idFeelsLike = "forecastFeelsLike" + i.toString();
                    document.getElementById(idFeelsLike).innerHTML = element.main.feels_like + "°C";
                    let idIcon = "forecastIcon" + i.toString();
                    document.getElementById(idIcon).src = `http://openweathermap.org/img/wn/${element.weather[0].icon}@2x.png`;
                    let idHt = "forecastHt" + i.toString();
                    document.getElementById(idHt).innerHTML = `<i class="icofont-water-drop"></i> ${element.main.humidity}%`;
                }
            })
        });
}
