let datetime = document.querySelector(".datetime")
// je demande à ma machine la date du jour et l'heure. 
let D = new Date()
let date = D.toLocaleDateString()
let heure = D.toLocaleTimeString()

datetime.innerHTML =`<h2>${date}</h2>
            <h3>${heure}</h3>`

// On va aller interroger une API
let url ="https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,weather_code"

fetch(url)
.then(rep=>{return rep.json()})
.then(data=>{
    console.log(data)
    afficheToday(data.current)
    weatherBg(data.current.weather_code)
})


//Rôle : affiche le temps qu'il fait aujourd'hui 
//Paramètre : un objet, current, les infos du temps qu'il fait. 
//retour : aucun, elle affiche. 

function afficheToday(patate){
    // je récupère la div qui àç la classe CSS current
    let div = document.querySelector(".current")
    //Je construit mon petit bout de template
    let template =`<div class="picto-weather picto-${weatherAnalysis(patate.weaher_code)}"></div>
    <p class="tmax">${patate.temperature_2m}°C</p>`

    //j'injecte le template dans la div
    div.innerHTML = template
}

//Rôle : Trnasform el un code de temps en "mot"
//paramètres :le code numérique
//Retour : le mot correspondant

function weatherAnalysis(code){
	
	if(code == 0){
		// clear sky
		return "sun"
	}else if(code >=1 && code < 45 ){
		// partialy cloudy
		return "suncloud"
	}else if(code >=45 && code < 61){
		// foggy & cloudy
		return "cloud"
	}else if((code >=61 && code < 71) ||(code >=80 && code < 85) ){
		// Rainy
		return "rain"
	}else if((code >=71 && code < 77) || (code>= 85 && code<95 )){
		// snow
		return "snow"
	}else if(code>95){
		// thunder
		return "thunder"
	}else{
		return "coucou"
	}
}


// Rôle : donner la bonne classe CSS au body en fonction du temps qu'il fait actuellement. 
//paramètres : code; le code du temps qu'il fait.
//retour : rien

function weatherBg(code){
    //je reconstruit le nom de la classe CSS
    let classeCSS =`bg-weather-${weatherAnalysis(code)}`
    //bg-weather-
    //je la donne au body
    document.querySelector("body").classList.add(classeCSS)
}