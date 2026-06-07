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
  console.log(newSrc);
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
      resolved();
    });
    xhr.addEventListener("error", function () {
      console.log("error");
      rejected();
    });
  });
}

getrespons();

function displaySectionTwo(sectionTwoArr) {
 
  var box = "";
  for (let i = 0; i < sectionTwoArr.length; i++) {
    box += `
    <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                 <img id="placeHolder" class="img-section2" src="${'sectionTwoArr[i].image.image_url' || "./img/launch-placeholder.png"}" alt="img">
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
