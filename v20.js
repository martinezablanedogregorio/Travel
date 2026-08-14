(()=>{const day=document.querySelector('#day-7');if(!day)return;
const intro=day.querySelector('.intro');if(intro)intro.textContent='Une vraie journée couple complète : haute montagne au Pico do Arieiro, parc de Santo da Serra, déjeuner dans le village, puis Portela et Porto da Cruz avant le retour au Dreams.';
const timeline=day.querySelector('.timeline');if(timeline){timeline.innerHTML=`
<div class="timeline-row"><strong>07h00</strong><div>Petit-déjeuner et vérification de la webcam du Pico do Arieiro.</div></div>
<div class="timeline-row"><strong>07h45</strong><div>Départ du Dreams.</div></div>
<div class="timeline-row"><strong>08h30</strong><div>Arrivée dans le secteur du sommet.</div></div>
<div class="timeline-row"><strong>08h45–11h15</strong><div>Balade panoramique de 2 à 4 km aller-retour vers les premiers grands belvédères.</div></div>
<div class="timeline-row"><strong>11h30</strong><div>Café au sommet ou sur la route.</div></div>
<div class="timeline-row"><strong>12h15</strong><div>Descente vers Santo da Serra.</div></div>
<div class="timeline-row"><strong>12h45–13h45</strong><div><b>Quinta do Santo da Serra / Quinta da Junta</b> : balade dans le grand parc, flore, animaux et belvédère sur Machico et Ponta de São Lourenço. <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=Quinta+do+Santo+da+Serra+Madeira" target="_blank" rel="noopener">📍 Ouvrir le parc dans Google Maps</a></div></div>
<div class="timeline-row"><strong>13h45–14h45</strong><div>Déjeuner dans le village de Santo da Serra, dans un restaurant ou café local. <a class="map-link" href="https://www.google.com/maps/search/?api=1&query=restaurants+Santo+Antonio+da+Serra+Madeira" target="_blank" rel="noopener">🍽️ Restaurants sur Google Maps</a></div></div>
<div class="timeline-row"><strong>15h15</strong><div>Route vers le <b>Miradouro da Portela</b> et arrêt panoramique sur Porto da Cruz, Penha d'Águia et la côte nord.</div></div>
<div class="timeline-row"><strong>16h00–17h30</strong><div><b>Porto da Cruz</b> : promenade en bord de mer, petit centre et verre en terrasse au pied de Penha d'Águia.</div></div>
<div class="timeline-row"><strong>17h30–18h15</strong><div>Retour panoramique vers le Dreams.</div></div>
<div class="timeline-row"><strong>Soir</strong><div>Retrouvailles avec Sofia-Rosa, dîner inclus au Dreams et soirée tranquille.</div></div>`;}
const restaurant=day.querySelector('.info-grid .info');if(restaurant){restaurant.innerHTML=`<h3>🍽️ Restaurants &amp; plats</h3><p>Déjeuner à Santo da Serra après le parc, dans un restaurant ou café local du village. Dîner inclus au Dreams.</p><div class="restaurant-links"><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=restaurants+Santo+Antonio+da+Serra+Madeira" rel="noopener" target="_blank">🍽️ Restaurants de Santo da Serra</a></div>`;}
const infos=[...day.querySelectorAll('.info')];const tip=infos.find(x=>x.querySelector('h3')?.textContent.includes('Conseil'));if(tip)tip.innerHTML='<h3>💡 Conseil du guide</h3><p>N’y allez au Pico que si la webcam est bonne. À Santo da Serra, le parc à viser est bien la Quinta do Santo da Serra / Quinta da Junta.</p>';
const bag=infos.find(x=>x.querySelector('h3')?.textContent.includes('Dans le sac'));if(bag)bag.innerHTML='<h3>🎒 Dans le sac</h3><p>Coupe-vent, polaire légère, lunettes, eau, chaussures de marche et une tenue plus légère pour Porto da Cruz.</p>';
})();