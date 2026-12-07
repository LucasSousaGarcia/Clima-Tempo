_api = {
    base_url: "https://api.openweathermap.org/data/2.5/",
    key: "appid=1085165b191961cbe24ef222140bad62",
    lang: "lang=pt_br",
    units: "units=metric",
    methods: {
        weather: "weather",
        forecast: "forecast",
        air_pollution: "air_pollution",
    }
}

_fontColor = {
    "01d": "wB",
    "01n": "wF",
    "02d": "wF",
    "02n": "wF",
    "03d": "wB",
    "03n": "wF",
    "04d": "wF",
    "04n": "wF",
    "09d": "wF",
    "09n": "wF",
    "10d": "wF",
    "10n": "wF",
    "11d": "wF",
    "11n": "wF",
    "13d": "wB",
    "13n": "wF",
    "50d": "wF",
    "50n": "wF"
}

function tm(unix_tm) {
    var dt = new Date(unix_tm * 1000);
    return dt.getHours() + ':' + dt.getMinutes();

}

function convertDate(unix_tm, shift) {
    let mili = ((unix_tm * 1000) + (60 * 60 * 3 * 1000)) + (shift * 1000);

    let date = new Date(mili);

    const humanDateFormat = date.toLocaleString()
    let arrayDate = humanDateFormat.split(" ")[0].split("/");
    let arrayTime = humanDateFormat.split(" ")[1].split(":");

    return {
        humanDateFormat: humanDateFormat,
        date: arrayDate,
        time: arrayTime
    };
}

function getHr() {
    const d = new Date();
    return d.getHours();
}

function convertGmt(timezone) {
    let operation = "-";

    if (timezone >= 0) {
        operation = "+";
    }

    let gmt = Math.abs(timezone / (60 * 60));

    return "GMT" + operation + gmt.toString().padStart(2, "0") + ":00"; 
}

function convertUpperCase(text) {
return text.charAt(0).toUpperCase() + text.substr(1);
}