function setLang(l){document.querySelectorAll(".bn").forEach(e=>e.hidden=l!=="bn");document.querySelectorAll(".en").forEach(e=>e.hidden=l!=="en");document.documentElement.lang=l;var b=document.getElementById("lang");if(b)b.textContent=l==="bn"?"English":"বাংলা";try{localStorage.setItem("nc-lang",l)}catch(e){}}
function toggleLang(){setLang(document.documentElement.lang==="bn"?"en":"bn")}
(function(){var l="bn";try{l=localStorage.getItem("nc-lang")||(new URLSearchParams(location.search).get("lang")==="en"?"en":"bn")}catch(e){}setLang(l)})();
