const headImg = document.getElementById("apod-image");
const sectionTwo = document.getElementById("launches");
const buttonTwo = document.getElementById("buttonTwo");
const sectionOne = document.getElementById("today-in-space");
const firstsection = document.querySelector("aside nav .second");
const lastButton = document.getElementById("lastButton");
const lastSection = document.getElementById("planets");
const textImg = document.getElementById("apod-date");
const info = document.getElementById("apod-title");
const dateInfo = document.getElementById("apod-date-detail");
const infoImg = document.getElementById("apod-explanation");
const date = document.getElementById("apod-date-input");
const imgDetails = document.getElementById("apod-date-info");
const loopArr = document.getElementById("launches-grid");
const placeHolder = document.getElementById("placeHolder");
const hoverColor = document.getElementById("hoverColor");
const catchAllPlantes = document.getElementById("planets-grid");
const headPlanet = document.getElementById("planet-detail-image");
const groupPlantes = document.querySelectorAll(".planet-card");
const planetDetailName = document.getElementById("planet-detail-name");
const detailOfPlantes = document.getElementById("planet-detail-description");
const launch = document.getElementById("featured-launch");
 let eTarget = [];

buttonTwo.addEventListener("click", function () {
  sectionTwo.classList.remove("hidden");
  sectionOne.classList.add("hidden");
  lastSection.classList.add("hidden");
  // hoverColor.classList.add("bg-blue-500/10");
  // hoverColor.classList.add( "text-green-400");
});
firstsection.addEventListener("click", function () {
  sectionTwo.classList.add("hidden");
  sectionOne.classList.remove("hidden");
  lastSection.classList.add("hidden");
});

lastButton.addEventListener("click", function () {
  lastSection.classList.remove("hidden");
  sectionTwo.classList.add("hidden");
  sectionOne.classList.add("hidden");
});

var mainimage = [];
var arraInfo = [];
function getmainImg() {
  return new Promise(function (resolved, rejected) {
    var xhr = new XMLHttpRequest();
    xhr.open(
      "GET",
      "https://api.nasa.gov/planetary/apod?api_key=Qrzum60Q5hAYwQuNJiDqG1E316zwOsWLwKToUdVX",
    );
    xhr.send();
    xhr.responseType = "json";
    xhr.addEventListener("load", function () {
      var res = xhr.response;
      mainimage = res;
      console.log(res);
      //display
      displayMainImg();
      resolved();
    });
    xhr.addEventListener("error", function () {
      console.log("error in Api");
      rejected();
    });
  });
}

getmainImg();

function displayMainImg() {
  var newSrc = headImg.getAttribute("src");
  newSrc = headImg.setAttribute("src", `${mainimage.url}`);
  textImg.innerHTML = `Astronomy Picture of the Day - ${mainimage.date}`;
  info.innerHTML = `${mainimage.title}`;
  dateInfo.innerHTML = `<i class="far fa-calendar mr-2"></i>${mainimage.date}`;
  infoImg.innerHTML = `${mainimage.explanation}`;
  date.nextElementSibling.innerHTML = `${mainimage.date}`;
  imgDetails.innerHTML = `${mainimage.date}`;
}

function getrespons() {
  return new Promise(function (resolved, rejected) {
    var xhr = new XMLHttpRequest();
    xhr.open(
      "GET",
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    xhr.send();
    xhr.responseType = "json";
    xhr.addEventListener("load", function () {
      var resp = xhr.response;
      console.log(resp.results);

      //display
      displaySectionTwo(resp.results);
      getimgLaunch(resp.results);
      resolved();
    });
    xhr.addEventListener("error", function () {
      console.log("error");
      rejected();
    });
  });
}

getrespons();
function getimgLaunch(res){
 for (let i = 0; i < res.length; i++) {
  const imageId = 1338;
  let imgSrc = '';

  if (res[i].image.id === imageId) {
    imgSrc = res[i].image.image_url;
    console.log(imgSrc);
     launch.innerHTML=`
 <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
              <div class="flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                      <i class="fas fa-star"></i>
                      Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                      Go
                    </span>
                  </div>
                  <h3 class="text-3xl font-bold mb-3 leading-tight">
                    ${res[i].name}
                  </h3>
                  <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-building"></i>
                      <span>${res[i].launch_service_provider.name}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-rocket"></i>
                      <span>${res[i].rocket.configuration.name}</span>
                    </div>
                  </div>
                  <div
                    class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                    <i class="fas fa-clock text-2xl text-blue-400"></i>
                    <div>
                      <p class="text-2xl font-bold text-blue-400">2</p>
                      <p class="text-xs text-slate-400">Days Until Launch</p>
                    </div>
                  </div>
                  <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-calendar"></i>
                        Launch Date
                      </p>
                      <p class="font-semibold">March 14, 2024</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-clock"></i>
                        Launch Time
                      </p>
                      <p class="font-semibold">12:00 PM UTC</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-map-marker-alt"></i>
                        Location
                      </p>
                      <p class="font-semibold text-sm">${res[i].pad.location.name}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-globe"></i>
                        Country
                      </p>
                      <p class="font-semibold">USA</p>
                    </div>
                  </div>
                  <p class="text-slate-300 leading-relaxed mb-6">
                   ${res[i].mission.description}
                  </p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                  <button
                    class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                    <i class="fas fa-info-circle"></i>
                    View Full Details
                  </button>
                  <div class="icons self-end md:self-center">
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">

                      <i class="far fa-heart"></i>
                    </button>
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="fas fa-bell"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                  <img class="my-image" src="${imgSrc}" alt="imgpath">
                  <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                  <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">

                  
                  </div>
                  <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>




` 
  }
  
 }
 
}


 function displaySectionTwo(sectionTwoArr) {
 
  var box = "";
  for (let i = 0; i < sectionTwoArr.length; i++) {
    if ( sectionTwoArr[i].image.image_url == null  ) {
placeHolder.innerHTML=`
 <img src="./img/placeholder.webp" alt="placeholder">
`
    }
    box += `
    <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                 <img id="placeHolder" class="img-section2" src="${sectionTwoArr[i].image.image_url}" alt="img">
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${sectionTwoArr[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                   ${sectionTwoArr[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${sectionTwoArr[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${sectionTwoArr[i].name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">23:00 UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">Falcon 9</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">KSC, LC-39A</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
  `;
    loopArr.innerHTML = box;
  }
}
function getApiPlantes() {
  return new Promise(function (resolved, rejected) {
    var xhr = new XMLHttpRequest();
    xhr.open(
      "GET",
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    xhr.send();
    xhr.responseType = "json";
    xhr.addEventListener("load", function () {
      var resPlante = xhr.response;
      console.log(resPlante);
      var nestedres = resPlante.bodies;
      console.log('11111111111', nestedres);
      arraInfo = nestedres;
  
      
      resolved();
      //display
      displayApiPlante();
    });
    xhr.addEventListener("error", function () {
      console.log("error in api plante");
      rejected();
    });
  });
}
getApiPlantes();


function displayApiPlante() {
  
  var box = "";
  for (let i = 0; i < arraInfo.length; i++) {
    groupPlantes[i].addEventListener("click", function(e){
    e.stopPropagation();
    })
    box += `
       <div  onclick="displayplanetinfo(event)"
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="mercury"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${arraInfo[i].image}"
                  alt="${arraInfo[i].id}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${arraInfo[i].englishName}</h4>
              <p class="text-xs text-slate-400 text-center">${arraInfo[i].gravity} AU</p>
            </div>
    `;
    catchAllPlantes.innerHTML = box;
  }
}

function displayplanetinfo(info) {
  console.log(info);
 
  
  let currentAlt = info.target.alt.trim().toLowerCase(); 
  console.log("Current Planet:", currentAlt);
  
  let currentElement = info.srcElement.currentSrc;
  console.log(currentElement);
  
  
  headPlanet.setAttribute('src', currentElement);
  planetDetailName.innerText = info.target.alt; 

  let box = "";

  for (let i = 0; i < arraInfo.length; i++) {
   
    let planetNameInArray = arraInfo[i].name.trim().toLowerCase(); 
    
    
    if (planetNameInArray === currentAlt) {
      box += `
        <p
          id="planet-detail-description"
          class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
        >
          ${arraInfo[i].description}
        </p>
      `;
     
      break; 
    }
  }

  detailOfPlantes.innerHTML = box;
  console.log("Generated HTML:", box);
}
