import{a as m,S as d,i as n}from"./assets/vendor-BGqwtSVv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();const g="56849530-efb256dcdb458a1eb8b8e9822";function h(o){const t={key:g,q:o,image_type:"photo",orientation:"horizontal",safesearch:"true"};return m.get("https://pixabay.com/api/",{params:t}).then(s=>s.data)}const l=document.querySelector(".gallery"),u=document.querySelector(".loader");let y=new d(".gallery a",{captionsData:"alt",captionDelay:250});function b(o){const t=o.map(({webformatURL:s,largeImageURL:a,tags:e,likes:r,views:i,comments:p,downloads:f})=>`
    <li class="gallery-item">
      <a class="gallery-link" href="${a}">
        <img class="gallery-image" src="${s}" alt="${e}" />
      </a>
      <div class="info">
        <p class="info-item"><b>Likes</b> <span>${r}</span></p>
        <p class="info-item"><b>Views</b> <span>${i}</span></p>
        <p class="info-item"><b>Comments</b> <span>${p}</span></p>
        <p class="info-item"><b>Downloads</b> <span>${f}</span></p>
      </div>
    </li>`).join("");l.innerHTML=t,y.refresh()}function L(){l.innerHTML=""}function P(){u.classList.remove("hidden")}function q(){u.classList.add("hidden")}const c=document.querySelector(".form");c.addEventListener("submit",o=>{o.preventDefault();const t=o.currentTarget.elements["search-text"].value.trim();if(!t){n.warning({message:"Please enter a search query!",position:"topRight"});return}L(),P(),h(t).then(s=>{if(s.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}b(s.hits)}).catch(s=>{console.error(s),n.error({message:"An error occurred while fetching images. Please try again later.",position:"topRight"})}).finally(()=>{q(),c.reset()})});
//# sourceMappingURL=index.js.map
