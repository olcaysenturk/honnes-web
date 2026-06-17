import React, { useEffect } from "react";

export default function Scroll() {
  useEffect(function mount() {
    const scrollToElement = () => {
      let element = document.querySelector(`.WeInPress`);
      let menuEl = document.querySelectorAll(`.toNews`);
      let pageUrl = window.location.href;
      menuEl.forEach(function (item) {
        item.addEventListener("click", function () {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
            inline: "nearest",
          });
        });
      });
      if (pageUrl.includes("page=basinda-biz")) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
      }
    };

    const scrollAnimate = () => {
      let menuEl = document.querySelectorAll(`.animate__animated`);
      menuEl.forEach(function (item) {
        let topPositionItem = item.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;
        if (
          topPositionItem < windowHeight &&
          !item.classList.contains("animate__fadeIn")
        ) {
          item.classList.add("animate__fadeIn");
        }
      });
    };

    const findClick = () => {
      let findEl = document.querySelectorAll(`.find-ico`);
      let findAreaEl = document.querySelector(`.find-area .sub-menu`);
      let closeBtn = document.querySelector(".find-close");
      let classes = findAreaEl ? findAreaEl.classList : "";
      if (findEl) {
        findEl.forEach(function (item) {
          item.addEventListener("click", function () {
            classes.toggle("open");
            classes.toggle("animate__slideInLeft");
          });
        });
      }
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          classes.toggle("open");
          classes.toggle("animate__slideInLeft");
        });
      }
    };

    const mobilMenu = () => {
      const hamburgerMenu = document.querySelector(".hamburger-menu");
      const menuEl = document.querySelector(".main-menu-box");
      if (hamburgerMenu) {
        hamburgerMenu.addEventListener("click", function () {
          menuEl.classList.toggle("open");
          document
            .getElementsByTagName("BODY")[0]
            .classList.toggle("no-scroll");
        });
      }
    };

    const mobilMenuItemOpen = () => {
      if (window.innerWidth < 768) {
        const menuEl = document.querySelectorAll(
          ".Header .main-menu .item.sub"
        );
        menuEl.forEach(function (item) {
          item.addEventListener("click", function (e) {
            item.querySelector(".sub-menu").classList.toggle("open");
            item.querySelector(".menu-plus").classList.toggle("open");
          });
        });
      }
    };

    const managementList = () => {
      const managementList = document.querySelectorAll(".grid .grid__item"),
        managementDesc = document.querySelectorAll(".grid .grid__description"),
        managementClose = document.querySelectorAll(".grid .close-btn"),
        managementRight = document.querySelectorAll(".grid .right"),
        managementLeft = document.querySelectorAll(".grid .left");

      managementLeft.forEach(function (item) {
        item.addEventListener("click", function () {
          let tabIndex = item.parentElement.parentElement.dataset.tab;
          tabActive(tabIndex, "prev");
        });
      });

      managementRight.forEach(function (item) {
        item.addEventListener("click", function () {
          let tabIndex = item.parentElement.parentElement.dataset.tab;
          tabActive(tabIndex, "next");
        });
      });

      function tabActive(indexEl, status) {
        closeManagement();
        if (
          status === "next" &&
          indexEl < parseInt(managementList.length) + 1
        ) {
          let i = parseInt(indexEl) + 1;
          managementList.forEach(function (item, index) {
            if (index + 1 === i) {
              item.classList.add("active");
            }
          });
          managementDesc.forEach(function (item, index) {
            if (index + 1 === i) {
              item.classList.add("active");
            }
          });
        }

        if (status === "prev" && indexEl > 1) {
          let i = parseInt(indexEl) - 1;
          managementList.forEach(function (item, index) {
            if (index + 1 === i) {
              item.classList.add("active");
            }
          });
          managementDesc.forEach(function (item, index) {
            if (index + 1 === i) {
              item.classList.add("active");
            }
          });
        }
      }

      managementClose.forEach(function (item) {
        item.addEventListener("click", function () {
          closeManagement();
        });
      });

      managementList.forEach(function (item) {
        item.addEventListener("click", function () {
          closeManagement();

          item.classList.add("active");
          let a = item.nextSibling;
          a.classList.add("active");
        });
      });

      function closeManagement() {
        managementDesc.forEach(function (item) {
          item.classList.remove("active");
        });

        managementList.forEach(function (item) {
          item.classList.remove("active");
        });
      }
    };

    const tabClick = () => {
      const tabEl = document.querySelectorAll(".react-tabs__tab");
      tabEl.forEach(function (item) {
        item.addEventListener("click", function () {
          setTimeout(() => {
            videoLb();
          }, 1000);
        });
      });
    };

    

    const videoLb = () => {
      const images = document.querySelectorAll(".lb-area");
      const lbBg = document.querySelector(".lb-bg");
      const lbBox = document.querySelector(".lb-box");
      const lbBoxImg = document.querySelector(".lb-box img");
      const lbBoxClose = document.querySelector(".lb-box .close");
      const lbBoxVideo = document.querySelector(".lb-box iframe");
    
      images.forEach(function (item) {
        item.addEventListener("click", function () {
          let imageSrc = item.querySelector("img");
          lbBg.style.display = "block";
          lbBox.style.display = "block";
          if (item.dataset.image) {
            lbBoxImg.style.display = "block";
            lbBoxImg.src = imageSrc.dataset.image;
          } else {
            lbBoxVideo.style.display = "block";
            lbBoxVideo.src = imageSrc.dataset.video;
          }
        });
      });
      if (lbBg || lbBoxClose) {
        lbBg.addEventListener("click", function () {
          closeFrame();
        });
        lbBoxClose.addEventListener("click", function () {
          closeFrame();
        });
        function closeFrame() {
          lbBg.style.display = "none";
          lbBox.style.display = "none";
          lbBoxVideo.style.display = "none";
          lbBoxImg.style.display = "none";
    
          lbBoxImg.src = "";
          lbBoxVideo.src = "";
        }
      }
    };

    const popUpLb = () => {
      const lbBg = document.querySelector(".lb-bg-home");
      const lbBox = document.querySelector(".lb-box-home");
      const lbBoxClose = document.querySelector(".lb-box-home .close");
  
      if (lbBg || lbBoxClose) {
        lbBg.addEventListener("click", function () {
          closeFrame();
        });
        lbBoxClose?.addEventListener("click", function () {
          closeFrame();
        });
        function closeFrame() {
          lbBg.style.display = "none";
          lbBox.style.display = "none";
        }
      }
    };

    const homepageVideo = () => {
      let videoArrow = document.querySelector(".down-arrow");
      if (videoArrow) {
        videoArrow.addEventListener("click", function () {
          window.scrollTo(0, window.innerHeight);
        });
      }
    };

    const pauseVideo = () => {
      let playButton = document.querySelectorAll(".playPause")[0];

      if (window.innerWidth > 767 && playButton) {
        let videoEl = document.querySelectorAll(".fullscreen-bg")[0];
        let topPositionItem = videoEl.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;
        if (
          topPositionItem < -windowHeight &&
          !videoEl.classList.contains("disable")
        ) {
          console.log("play");
          videoEl.classList.add("disable");
          playButton.click();
        }
        
        if (
          topPositionItem - 110 > 0 &&
          videoEl.classList.contains("disable")
        ) {
          console.log("play");
          videoEl.classList.remove("disable");
          playButton.click();
        }
      }
    };

    const contactMaps = () => {
      if(document.getElementById('maps')){
        const script = document.createElement('script');
        const urlRegion = (window.location.href.indexOf("en") > -1) ? 'EN' : 'TR';
        const urlLang = (window.location.href.indexOf("en") > -1) ? 'en' : 'tr';
        script.type = 'text/javascript';
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCK5Emc18o2VaHeJzls5hRUWzSZqECrwMI&region=${urlRegion}&language=${urlLang}&amp;callback=initMap`;
        document.getElementsByTagName('head')[0].appendChild(script);
        
        setTimeout(() => {
          const uluru = { lat:  40.855419451654235, lng: 29.37492682674417 };
          const map = new google.maps.Map(
              document.getElementById('maps'), { zoom: 19, center: uluru });
          const marker = new google.maps.Marker({ position: uluru, map: map });
         
          const uluru1 = { lat:  40.74479554214482, lng: 30.46629213253005 };
          const map1 = new google.maps.Map(
              document.getElementById('maps-1'), { zoom: 19, center: uluru1 });
          const marker1 = new google.maps.Marker({ position: uluru1, map: map1 });
          
          const uluru2 = { lat:  41.023481813173525, lng: 29.126598082412414 };
          const map2 = new google.maps.Map(
              document.getElementById('maps-2'), { zoom: 19, center: uluru2 });
          const marker2 = new google.maps.Marker({ position: uluru2, map: map2 });

        }, 1000);
      }
    }

    const otherFlag = () => {
      const buttonFlag = document.querySelectorAll(".other-flag");
      buttonFlag.forEach(function(item){
        item.addEventListener("click", function(el){
          hideItem()
        })
      });

      function hideItem(){
        const itemFlag = document.querySelectorAll(".sellingPoints .item");
        itemFlag.forEach(function(item){
          item.style.display = "block"
        });
      }
    }

    const worldInHonnesMaps = () => {
      if(document.getElementById('worldInHonnesMaps')){
        const script = document.createElement('script');
        const urlRegion = (window.location.href.indexOf("en") > -1) ? 'EN' : 'TR';
        const urlLang = (window.location.href.indexOf("en") > -1) ? 'en' : 'tr';
        script.type = 'text/javascript';
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCK5Emc18o2VaHeJzls5hRUWzSZqECrwMI&region=${urlRegion}&language=${urlLang}&amp;callback=initMap`;
        document.getElementsByTagName('head')[0].appendChild(script);
        setTimeout(() => {
          var locations = [
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/0.png" /><h3>TÜRKİYE</h3></div>', 40.855419451654235, 29.37492682674417, 4],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/1.png" /><h3>ALMANYA</h3></div>', 51.02090351864853, 10.495444685099285, 5],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/2.png" /><h3>NORVEÇ</h3></div>', 61.83959445292016, 9.613883996476778, 3],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/3.png" /><h3>HIRVATİSTAN</h3></div>', 45.08791636755805, 14.9657635807432, 2],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/4.png" /><h3>GANA</h3></div>', 7.920249331580695, -1.1760529130297968, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/5.png" /><h3>NİJERYA</h3></div>', 9.558327449072646, 7.982506969955407, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/6.png" /><h3>BAE</h3></div>', 23.77832803119398, 54.245833685490474, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/7.png" /><h3>IRAK</h3></div>', 33.085027876897634, 42.89283683757532, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/8.png" /><h3>ÜRDÜN</h3></div>', 31.29859764141423, 36.731338517199525, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/9.png" /><h3>VİETNAM</h3></div>', 14.411203543422149, 108.07289822152731, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/10.png" /><h3>YEMEN</h3></div>', 15.83173011193867, 47.46650015075424, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/11.png" /><h3>AZERBAYCAN</h3></div>', 40.35489092295364, 48.09465540955877, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/12.png" /><h3>K.K.T.C</h3></div>', 35.262509115537966, 33.680285267916176, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/13.png" /><h3>KUVEYT</h3></div>', 29.322018928053488, 47.36791637266327, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/14.png" /><h3>ARNAVUTLUK</h3></div>', 41.03116360493057, 20.009788425238575, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/15.png" /><h3>LÜBNAN</h3></div>', 34.084881349411496, 35.89501568189885, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/16.png" /><h3>KOSOVA</h3></div>', 42.60172645289903, 20.913262109405846, 1],

            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/17.png" /><h3>AVUSTRALYA</h3></div>', -25.18978767098359, 133.57984604017673, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/18.png" /><h3>BAHREYN</h3></div>', 26.034116386815803, 50.56508434104091, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/19.png" /><h3>BOSNA HERSEK</h3></div>', 43.90711635968851, 18.364767998373942, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/20.png" /><h3>UMMAN</h3></div>',20.607087885059652, 56.29024701262851, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/21.png" /><h3>VENEZUELLA</h3></div>', 7.225728399851892, -66.47872403760405, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/22.png" /><h3>UKRAYNA</h3></div>', 48.91710065874889, 31.392104869237127, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/23.png" /><h3>TAYVAN</h3></div>', 23.479763135388904, 121.20145749318188, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/24.png" /><h3>SRİ LANKA</h3></div>', 7.6340136400101555, 80.98801471317805, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/25.png" /><h3>SIRBİSTAN</h3></div>', 44.102094556822216, 21.051973167925485, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/26.png" /><h3>KARADAĞ</h3></div>', 42.92049065119331, 19.2059698545232, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/27.png" /><h3>ROMANYA</h3></div>', 45.89980332126529, 25.27634938127016, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/28.png" /><h3>POLONYA</h3></div>', 52.99363395069018, 18.22852852098146, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/29.png" /><h3>PAKİSTAN</h3></div>', 30.049279158337363, 68.85134971582887, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/30.png" /><h3>MOLDOVA</h3></div>', 47.61363329480954, 28.28904297835976, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/31.png" /><h3>MALTA</h3></div>', 35.88175083569378, 14.448376812957141, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/32.png" /><h3>MADAGASKAR</h3></div>', -21.128835271005467, 46.0884936617705, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/33.png" /><h3>MAKEDONYA</h3></div>', 41.576668017772725, 21.640253614102118, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/34.png" /><h3>MACARİSTAN</h3></div>', 46.98209704847328, 19.722577688458745, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/35.png" /><h3>LİBYA</h3></div>', 26.902992767482353, 17.791953273929906, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/36.png" /><h3>KENYA</h3></div>', 0.5276446508764346, 37.846395566800176, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/37.png" /><h3>İRLANDA</h3></div>', 53.19400068545394, -8.178192151550906, 1],
            // ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/38.png" /><h3>İRAN</h3></div>', 31.936215090326243, 53.893641582593474, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/39.png" /><h3>İNGİLTERE</h3></div>', 52.51347287327749, -1.7391633665230757, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/40.png" /><h3>GÜRCİSTAN</h3></div>', 42.185049745268245, 43.49807614434059, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/41.png" /><h3>FRANSA</h3></div>', 46.595515473994354, 2.2083752913221955, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/42.png" /><h3>FİLİSTİN</h3></div>', 31.778491913843506, 35.06767200979376, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/43.png" /><h3>FİLİPİNLER</h3></div>', 12.330118347297926, 122.53495913984125, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/44.png" /><h3>FAS</h3></div>', 31.945873010265622, -6.328341353585737, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/45.png" /><h3>ETİYOPYA</h3></div>', 8.75247807740645, 39.0754913894166, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/46.png" /><h3>YUNANİSTAN</h3></div>', 39.363216628040966, 22.669140491735106, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/47.png" /><h3>İTALYA</h3></div>', 43.06198047928299, 12.548696083179761, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/48.png" /><h3>İSPANYA</h3></div>', 39.480165756498394, -3.305152323647535, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/49.png" /><h3>ENDONEZYA</h3></div>', -4.42487643845586, 123.41334642518805, 1],
            ['<div class="mapInfo"><img class="mapImgFlag" src="/static/cdn/images/flag/50.png" /><h3>CEZAYİR</h3></div>', 27.95474965167562, 2.3512771411406175, 1],
          ];
          var mapOptions = { "center": {  "lat": 40.85,  "lng": 27.50 }, "clickableIcons": true, "disableDoubleClickZoom": false, "draggable": true, "fullscreenControl": true, "keyboardShortcuts": true, "mapTypeControl": true, "mapTypeControlOptions": {  "text": "Default (depends on viewport size etc.)",  "style": 0 }, "mapTypeId": "roadmap", "rotateControl": true, "scaleControl": true, "scrollwheel": true, "streetViewControl": true, "styles": [  {   "featureType": "administrative",   "elementType": "labels",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "administrative.country",   "elementType": "geometry.stroke",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "administrative.province",   "elementType": "geometry.stroke",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "landscape",   "elementType": "geometry",   "stylers": [    {     "visibility": "on"    },    {     "color": "#e3e3e3"    }   ]  },  {   "featureType": "landscape.natural",   "elementType": "labels",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "poi",   "elementType": "all",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "road",   "elementType": "all",   "stylers": [    {     "color": "#cccccc"    }   ]  },  {   "featureType": "road",   "elementType": "labels",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "transit",   "elementType": "labels.icon",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "transit.line",   "elementType": "geometry",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "transit.line",   "elementType": "labels.text",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "transit.station.airport",   "elementType": "geometry",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "transit.station.airport",   "elementType": "labels",   "stylers": [    {     "visibility": "off"    }   ]  },  {   "featureType": "water",   "elementType": "geometry",   "stylers": [    {     "color": "#FFFFFF"    }   ]  },  {   "featureType": "water",   "elementType": "labels",   "stylers": [    {     "visibility": "off"    }   ]  } ], "zoom": 3, "zoomControl": true};
          var map = new google.maps.Map(document.getElementById('worldInHonnesMaps',mapOptions), {
            zoom: 3,
            
            center: new google.maps.LatLng(40.855419451654235, 27.00),
            styles : [
              {
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#f5f5f5"
                  }
                ]
              },
              {
                "elementType": "labels.icon",
                "stylers": [
                  {
                    "visibility": "off"
                  }
                ]
              },
              {
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#616161"
                  }
                ]
              },
              {
                "elementType": "labels.text.stroke",
                "stylers": [
                  {
                    "color": "#f5f5f5"
                  }
                ]
              },
              {
                "featureType": "administrative.land_parcel",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#bdbdbd"
                  }
                ]
              },
              {
                "featureType": "poi",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#eeeeee"
                  }
                ]
              },
              {
                "featureType": "poi",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#757575"
                  }
                ]
              },
              {
                "featureType": "poi.park",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#e5e5e5"
                  }
                ]
              },
              {
                "featureType": "poi.park",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#9e9e9e"
                  }
                ]
              },
              {
                "featureType": "road",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#ffffff"
                  }
                ]
              },
              {
                "featureType": "road.arterial",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#757575"
                  }
                ]
              },
              {
                "featureType": "road.highway",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#dadada"
                  }
                ]
              },
              {
                "featureType": "road.highway",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#616161"
                  }
                ]
              },
              {
                "featureType": "road.local",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#9e9e9e"
                  }
                ]
              },
              {
                "featureType": "transit.line",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#e5e5e5"
                  }
                ]
              },
              {
                "featureType": "transit.station",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#eeeeee"
                  }
                ]
              },
              {
                "featureType": "water",
                "elementType": "geometry",
                "stylers": [
                  {
                    "color": "#c9c9c9"
                  }
                ]
              },
              {
                "featureType": "water",
                "elementType": "labels.text.fill",
                "stylers": [
                  {
                    "color": "#9e9e9e"
                  }
                ]
              }
            ],
            mapTypeId: google.maps.MapTypeId.ROADMAP
          });
      
          var infowindow = new google.maps.InfoWindow();
      
          var marker, i;
      
          for (i = 0; i < locations.length; i++) {  
            marker = new google.maps.Marker({
              position: new google.maps.LatLng(locations[i][1], locations[i][2]),
              map: map,
              icon:'/static/cdn/pin.png',
            });
      
            google.maps.event.addListener(marker, 'click', (function(marker, i) {
              return function() {
                infowindow.setContent(locations[i][0]);
                infowindow.open(map, marker);
              }
            })(marker, i));
          }
        },1000);
      }
      
    }

    scrollToElement();
    findClick();
    mobilMenu();
    scrollAnimate();
    mobilMenuItemOpen();
    managementList();
    tabClick();
    homepageVideo();
    contactMaps();
    videoLb();
    otherFlag()
    worldInHonnesMaps();
    popUpLb();


    window.addEventListener('DOMContentLoaded', (event) => {
      setTimeout(() => {
        worldInHonnesMaps();
      }, 4000);
    });


    window.addEventListener("scroll", (e) => {
      scrollAnimate();
      pauseVideo();
    });
  });

  return null;
}
