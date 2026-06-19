const menus = [
['Punjabi','Amritsari chicken tikka','Ajwaini fish tikka','Dal makhani','Garlic naan','Chole kulche with cucumber salad'],
['Bengali','Kolkata chicken cutlet','Bhetki fish fry','Kosha mangsho','Steamed Surti Kolam rice','Luchi with aloo dum'],
['Thai','Chicken satay with peanut dip','Thai fish cakes','Red vegetable curry','Jasmine rice','Basil chicken rice bowls'],
['Kashmiri','Chicken seekh kebab','Nadur fish tikka','Rogan josh','Indrayani saffron pulao','Kahwa-spiced paneer wraps'],
['Italian','Chicken arancini','Lemon herb fish bites','Mushroom ragu','Rosemary focaccia','Pesto penne with roast vegetables'],
['Goan','Cafreal chicken skewers','Rava fried fish','Goan prawn curry','Steamed Surti Kolam rice','Chicken xacuti with poi'],
['Lebanese','Chicken shawarma bites','Sumac fish skewers','Chickpea fasolia','Pita bread','Falafel mezze bowls'],
['Chettinad','Pepper chicken fry','Meen varuval','Vegetable Chettinad','Malabar parotta','Lemon rice with egg roast'],
['Mexican','Chicken tinga tostadas','Baja fish bites','Black bean chilli','Coriander rice','Chicken quesadillas with salsa'],
['Awadhi','Chicken galouti kebab','Fish shami kebab','Subz korma','Sheermal','Lucknowi chicken pulao'],
['Japanese','Chicken karaage','Miso glazed fish bites','Japanese vegetable curry','Seasoned sushi rice','Teriyaki chicken donburi'],
['Kerala','Chicken 65 Kerala style','Karimeen fry','Vegetable stew','Appam','Fish moilee with Surti Kolam rice'],
['Moroccan','Chermoula chicken skewers','Harissa fish cakes','Vegetable tagine','Herbed couscous','Chicken couscous bowls'],
['Mughlai','Chicken malai tikka','Fish reshmi kebab','Paneer lababdar','Roomali roti','Mutton yakhni pulao'],
['Vietnamese','Lemongrass chicken bites','Fish rice-paper rolls','Coconut vegetable curry','Steamed jasmine rice','Chicken banh mi'],
['Andhra','Kodi vepudu','Apollo fish','Gutti vankaya curry','Indrayani gongura rice','Pesarattu with chicken keema'],
['Greek','Chicken souvlaki','Oregano fish bites','Gigantes bean stew','Pita bread','Chicken gyro bowls'],
['Rajasthani','Jodhpuri chicken tikka','Masala fish pakora','Gatte ki sabzi','Bajra roti','Dal baati churma'],
['Indonesian','Chicken satay lilit','Sambal fish bites','Vegetable rendang','Jasmine rice nasi kuning','Nasi goreng with fried egg'],
['Hyderabadi','Chicken lukhmi','Fish 65','Mirchi ka salan','Indrayani bagara rice','Mini chicken biryani'],
['Spanish','Paprika chicken pinchos','Crispy cod croquettes','Smoky chickpea stew','Arborio saffron rice','Vegetable paella'],
['Tamil','Kozhi sukka','Fish kola urundai','Kara kuzhambu','Coconut rice','Mini idli with sambar'],
['Turkish','Chicken shish','Fish kofte','White bean fasulye','Lavash','Menemen with simit'],
['Malaysian','Chicken pandan','Otak-otak fish cakes','Vegetable laksa curry','Jasmine coconut rice','Nasi lemak with chicken'],
['Pahadi','Pahadi chicken tikka','Mustard fish fry','Pahadi rajma','Mandua roti','Aloo ke gutke with poori'],
['Korean','Gochujang chicken bites','Crispy fish jeon','Vegetable jjigae','Sushi rice with sesame','Chicken bibimbap'],
['Parsi','Chicken farcha','Patra ni machhi bites','Dhansak dal','Caramelised Surti Kolam rice','Akuri with pav'],
['Sri Lankan','Devilled chicken','Fish cutlets','Cashew coconut curry','Jasmine coconut rice','Egg hoppers with sambol'],
['Bihari','Chicken boti kebab','Fish chokha cakes','Champaran mutton','Sattu roti','Litti chokha'],
['French','Herb chicken goujons','Provençal fish cakes','Mushroom bourguignon','Crusty bread','Chicken and leek galette'],
['Coastal Karnataka','Chicken ghee roast bites','Mangalorean fish fry','Vegetable gassi','Neer dosa','Kori rotti']
].map((m,i)=>({day:i+1,cuisine:m[0],chicken:m[1],fish:m[2],gravy:m[3],side:m[4],lunch:m[5]}));

const alternatives={
 chicken:['Tandoori chicken bites','Pepper chicken skewers','Lemon chicken kebab','Chicken cutlets','Smoked chicken tikka'],
 fish:['Crispy fish fingers','Mustard fish tikka','Lemon pepper fish','Fish cutlets','Herb grilled fish'],
 gravy:['Palak paneer','Home-style chicken curry','Mushroom masala','Yellow dal tadka','Mutton curry'],
 side:['Jeera rice','Tandoori roti','Laccha paratha','Steamed rice','Phulka roti']
};

const recipes=[
{name:'Home-style Chicken Curry',cuisine:'Indian',type:'Gravy',time:'45 min',need:['chicken','onion','tomato','ginger','garlic'],optional:['yogurt','coriander','chilli'],steps:['Sauté sliced onion until deeply golden. Add ginger and garlic.','Add chopped tomato, turmeric, chilli and garam masala; cook until glossy.','Add chicken and brown for 6–8 minutes. Stir in yogurt if available.','Add 1½ cups water, cover and simmer for 22 minutes. Finish with coriander.']},
{name:'Lemon Pepper Fish',cuisine:'Coastal',type:'Starter',time:'25 min',need:['fish','lemon','pepper','garlic'],optional:['flour','coriander'],steps:['Pat fish dry and cut into bite-sized pieces.','Marinate with lemon, pepper, garlic and salt for 10 minutes.','Dust lightly with flour if available. Pan-sear in oil for 3 minutes per side.','Finish with fresh lemon and herbs.']},
{name:'Tomato Garlic Pasta',cuisine:'Italian',type:'Main',time:'30 min',need:['pasta','tomato','garlic','onion'],optional:['cheese','basil','chilli'],steps:['Boil pasta in salted water; reserve a cup of cooking water.','Sauté garlic and onion, then add chopped tomatoes and chilli.','Simmer for 12 minutes, loosening with pasta water.','Toss through pasta and finish with cheese or basil.']},
{name:'Quick Egg Fried Rice',cuisine:'Chinese',type:'Rice',time:'20 min',need:['rice','egg','onion','garlic'],optional:['soy sauce','carrot','spring onion'],steps:['Use cool cooked rice, breaking up any clumps.','Scramble eggs in a hot wok and set aside.','Stir-fry garlic, onion and any vegetables on high heat.','Add rice, egg and soy sauce; toss until hot and lightly toasted.']},
{name:'Masala Khichdi',cuisine:'Indian',type:'One-pot',time:'35 min',need:['rice','dal','onion','tomato'],optional:['ginger','peas','ghee'],steps:['Rinse rice and dal together.','Sauté onion, ginger and tomato with cumin and turmeric.','Add rice, dal and 4 cups water. Pressure-cook until soft.','Finish with ghee and serve with yogurt or pickle.']},
{name:'Chickpea Tomato Masala',cuisine:'North Indian',type:'Gravy',time:'30 min',need:['chickpeas','onion','tomato','garlic'],optional:['ginger','coriander','lemon'],steps:['Sauté onion until golden; add ginger and garlic.','Cook tomato with cumin, coriander powder and chilli.','Add cooked chickpeas and 1 cup water; simmer for 15 minutes.','Mash a few chickpeas to thicken and finish with lemon.']},
{name:'Chicken & Vegetable Stir-fry',cuisine:'Asian',type:'Main',time:'25 min',need:['chicken','garlic','onion'],optional:['capsicum','carrot','soy sauce'],steps:['Slice chicken thinly and season with salt and pepper.','Sear in a very hot pan until nearly cooked; set aside.','Stir-fry garlic, onion and vegetables until just tender.','Return chicken, add soy sauce if available, and toss for 2 minutes.']},
{name:'Aloo Jeera',cuisine:'Indian',type:'Vegetable',time:'25 min',need:['potato','cumin'],optional:['coriander','lemon','chilli'],steps:['Boil potatoes until just tender, cool and cube.','Bloom cumin and chilli in hot oil.','Add potato, turmeric and salt; fry until crisp at the edges.','Finish with coriander and lemon.']},
{name:'Coconut Fish Curry',cuisine:'Kerala',type:'Gravy',time:'35 min',need:['fish','coconut milk','onion','tomato'],optional:['curry leaves','ginger','chilli'],steps:['Sauté onion, ginger, chilli and curry leaves.','Add tomato, turmeric and coriander powder; cook down.','Pour in coconut milk and gently bring to a simmer.','Add fish and cook uncovered for 8–10 minutes.']},
{name:'Paneer Pepper Fry',cuisine:'South Indian',type:'Starter',time:'20 min',need:['paneer','onion','pepper'],optional:['capsicum','curry leaves','lemon'],steps:['Cube paneer and season generously with crushed pepper and salt.','Sear until golden and set aside.','Fry onion, capsicum and curry leaves on high heat.','Return paneer, toss for 2 minutes and finish with lemon.']},
{name:'Silken Tofu Coconut Curry',cuisine:'Thai',type:'Gravy',time:'25 min',need:['silken tofu','coconut milk','onion','garlic'],optional:['ginger','lime','basil'],steps:['Drain the silken tofu carefully and cut it into large cubes.','Sauté onion, garlic and ginger with curry paste or chilli.','Add coconut milk and simmer gently for 8 minutes.','Slide in the tofu and warm for 4 minutes without stirring vigorously. Finish with lime.']},
{name:'Crispy Momen Tofu Pepper Fry',cuisine:'South Indian',type:'Starter',time:'25 min',need:['momen tofu','onion','pepper','garlic'],optional:['capsicum','curry leaves','lemon'],steps:['Press the momen tofu for 10 minutes, cube and pat dry.','Season with salt and pepper; pan-fry until golden on every side.','Fry onion, garlic, capsicum and curry leaves on high heat.','Return tofu, toss briefly and finish with crushed pepper and lemon.']},
{name:'Garlic Dal Tadka',cuisine:'Indian',type:'Gravy',time:'35 min',need:['dal','garlic','tomato'],optional:['onion','ghee','coriander'],steps:['Boil dal with turmeric until soft, then whisk.','Cook tomato and onion with cumin until pulpy.','Combine with dal and simmer for 8 minutes.','Sizzle sliced garlic in ghee or oil and pour over the dal.']},
{name:'Chicken Pulao',cuisine:'Awadhi',type:'Rice',time:'45 min',need:['chicken','rice','onion','ginger','garlic'],optional:['yogurt','mint','peas'],steps:['Soak rice for 20 minutes. Brown sliced onion in a heavy pot.','Add ginger, garlic, whole spices and chicken; sauté well.','Stir in yogurt, then add drained rice and measured water.','Cover and cook on low for 18 minutes. Rest before fluffing.']}
];

const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
let ingredients=[];let currentView='all';let saved=new Set(JSON.parse(localStorage.getItem('savedMenus')||'[]'));
const grid=document.querySelector('#menuGrid'),startSelect=document.querySelector('#startDay'),filter=document.querySelector('#cuisineFilter');
menus.forEach(m=>filter.insertAdjacentHTML('beforeend',`<option value="${m.cuisine}">${m.cuisine}</option>`));

function weekdayFor(day){return weekdays[(weekdays.indexOf(startSelect.value)+day-1)%7]}
function renderMenus(){
 const cuisine=filter.value;let shown=menus.filter(m=>cuisine==='all'||m.cuisine===cuisine);
 if(currentView==='weekend')shown=shown.filter(m=>['Saturday','Sunday'].includes(weekdayFor(m.day)));
 if(currentView==='saved')shown=shown.filter(m=>saved.has(m.day));
 grid.innerHTML=shown.map(m=>{const wd=weekdayFor(m.day),weekend=['Saturday','Sunday'].includes(wd);return `<article class="menu-card" data-day="${m.day}">
 <div class="card-top"><div class="day-number"><small>${wd}</small>${String(m.day).padStart(2,'0')}</div><div class="card-title"><h3>${m.cuisine}</h3><span>${weekend?'Dinner + lunch':'Dinner menu'}</span><button class="speak-button" data-speak="${m.day}" aria-label="Listen to day ${m.day} menu in Hindi">◖)) हिंदी में सुनें</button></div></div>
 <button class="save-button ${saved.has(m.day)?'saved':''}" data-save="${m.day}" aria-label="Save day ${m.day}">${saved.has(m.day)?'♥':'♡'}</button>
 <div class="dishes">${dishRow('chicken',m.chicken)}${dishRow('fish',m.fish)}${dishRow('gravy',m.gravy)}${dishRow('side',m.side)}</div>
 ${weekend?`<div class="lunch-strip"><strong>${wd} lunch</strong><button class="lunch-link" data-dish="${m.lunch}" data-type="lunch">${m.lunch}</button></div>`:''}</article>`}).join('');
 document.querySelector('#emptyState').hidden=shown.length>0;document.querySelector('#savedCount').textContent=saved.size;
}
function dishRow(type,name){return `<div class="dish" data-type="${type}"><i class="${type}"></i><button class="dish-link" data-dish="${name}" data-type="${type}">${name}</button><button class="swap" title="Swap this dish" aria-label="Swap ${name}">↻</button></div>`}

grid.addEventListener('click',e=>{
 const speak=e.target.closest('[data-speak]');if(speak){speakMenu(menus.find(m=>m.day===+speak.dataset.speak));return}
 const recipeLink=e.target.closest('[data-dish]');if(recipeLink){const card=recipeLink.closest('.menu-card'),menu=menus.find(m=>m.day===+card.dataset.day);openRecipe(recipeForDish(recipeLink.dataset.dish,recipeLink.dataset.type,menu.cuisine));return}
 const save=e.target.closest('[data-save]');if(save){const day=+save.dataset.save;saved.has(day)?saved.delete(day):saved.add(day);localStorage.setItem('savedMenus',JSON.stringify([...saved]));renderMenus();toast(saved.has(day)?'Menu saved to favourites':'Removed from favourites');return}
 const swap=e.target.closest('.swap');if(swap){const row=swap.closest('.dish'),type=row.dataset.type,link=row.querySelector('.dish-link'),choices=alternatives[type];let next=choices[(choices.indexOf(link.textContent)+1)%choices.length];link.textContent=next;link.dataset.dish=next;toast('Dish swapped — your menu is updated')}
});
document.querySelectorAll('.view-toggle button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.view-toggle button').forEach(x=>x.classList.remove('active'));b.classList.add('active');currentView=b.dataset.view;renderMenus()});
document.querySelector('#savedLink').onclick=()=>{currentView='saved';document.querySelectorAll('.view-toggle button').forEach(x=>x.classList.toggle('active',x.dataset.view==='saved'));document.querySelector('#plan').scrollIntoView();renderMenus()};
startSelect.onchange=renderMenus;filter.onchange=renderMenus;

const input=document.querySelector('#ingredientInput'),tags=document.querySelector('#ingredientTags');
function addIngredients(raw){raw.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).forEach(x=>{if(!ingredients.includes(x))ingredients.push(x)});input.value='';renderTags()}
function renderTags(){tags.innerHTML=ingredients.map(x=>`<span class="ingredient-tag">${x} <button data-remove="${x}" aria-label="Remove ${x}">×</button></span>`).join('')}
document.querySelector('#addIngredient').onclick=()=>addIngredients(input.value);input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addIngredients(input.value)}};
tags.onclick=e=>{if(e.target.dataset.remove){ingredients=ingredients.filter(x=>x!==e.target.dataset.remove);renderTags()}};
document.querySelectorAll('.quick-add button').forEach(b=>b.onclick=()=>addIngredients(b.textContent));
document.querySelector('#clearIngredients').onclick=()=>{ingredients=[];renderTags()};
document.querySelector('#findRecipes').onclick=findRecipes;

function ingredientMatch(ingredient,required){
 const aliases={fish:['fish','pomfret','red snapper','norwegian salmon','salmon','rawas'],chicken:['chicken','chicken breast boneless','chicken thigh boneless','chicken minced','chicken drumsticks'],tofu:['tofu','silken tofu','momen tofu'],rice:['rice','jasmine rice','sushi rice','arborio rice','surti kolam','indrayani']};
 const group=Object.values(aliases).find(items=>items.includes(required)||items.includes(ingredient));
 return ingredient.includes(required)||required.includes(ingredient)||(group&&group.includes(ingredient)&&group.includes(required));
}
function findRecipes(){
 if(!ingredients.length){toast('Add a few ingredients first');input.focus();return}
 const ranked=recipes.map(r=>{const have=r.need.filter(n=>ingredients.some(i=>ingredientMatch(i,n)));return {...r,have,missing:r.need.filter(n=>!have.includes(n)),score:Math.round(have.length/r.need.length*100)}}).sort((a,b)=>b.score-a.score).slice(0,6);
 document.querySelector('#resultsTitle').textContent=`${ranked[0].score===100?'You can cook this now':'Your closest matches'}`;
 document.querySelector('#resultsSummary').textContent=`Based on ${ingredients.length} ingredient${ingredients.length===1?'':'s'} · recipes serve 3`;
 document.querySelector('#recipeGrid').innerHTML=ranked.map((r,i)=>`<article class="recipe-card"><span class="match">${r.score===100?'Ready to cook':r.score+'% ingredient match'}</span><h3>${r.name}</h3><p>${r.cuisine} · ${r.type} · ${r.time}</p><div class="match-bar"><span style="width:${r.score}%"></span></div><p class="missing"><strong>${r.missing.length?'Still needed:':'You have every essential:'}</strong> ${r.missing.join(', ')||' ready when you are.'}</p><button class="button ${i===0?'coral':'primary'}" data-recipe="${r.name}">View recipe</button></article>`).join('');
 document.querySelector('#resultsSection').hidden=false;document.querySelector('#resultsSection').scrollIntoView({behavior:'smooth'});
}
document.querySelector('#recipeGrid').onclick=e=>{const btn=e.target.closest('[data-recipe]');if(!btn)return;openRecipe(recipes.find(r=>r.name===btn.dataset.recipe))};
function openRecipe(r){const owned=r.need.filter(n=>ingredients.some(i=>ingredientMatch(i,n))),missing=r.need.filter(n=>!owned.includes(n));document.querySelector('#dialogContent').innerHTML=`<div class="dialog-inner"><p class="eyebrow">${r.cuisine} · ${r.type}</p><h2>${r.name}</h2><div class="dialog-meta"><span>⏱ ${r.time}</span><span>♙ Serves 3</span></div><h4>Ingredients</h4><ul>${r.need.map(x=>`<li>${x}${owned.includes(x)?' <span style="color:#71895e">✓ on hand</span>':''}</li>`).join('')}${r.optional.map(x=>`<li>${x} <span style="color:#999">(optional)</span></li>`).join('')}</ul>${missing.length?`<p><strong>Shopping note:</strong> ${missing.join(', ')}. Common substitutes work well—use shallots for onion, lime for lemon, or canned tomato for fresh.</p>`:''}<h4>Method</h4><ol>${r.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div>`;document.querySelector('#recipeDialog').showModal()}
function recipeForDish(name,type,cuisine){
 const exact=recipes.find(r=>r.name.toLowerCase()===name.toLowerCase());if(exact)return exact;
 const lower=name.toLowerCase();
 const chickenCut=lower.includes('seekh')||lower.includes('galouti')||lower.includes('kofte')?'500 g chicken minced':lower.includes('fry')||lower.includes('karaage')||lower.includes('65')?'500 g chicken thigh boneless':lower.includes('drum')||lower.includes('farcha')?'6 chicken drumsticks':'500 g chicken breast boneless';
 const fishCut=lower.includes('miso')||lower.includes('glazed')?'450 g Norwegian salmon':lower.includes('whole')||lower.includes('rava')||lower.includes('fry')?'2 medium pomfret':lower.includes('curry')||lower.includes('moilee')||lower.includes('gassi')?'450 g red snapper':'450 g rawas fillet';
 const isBread=/naan|roti|bread|paratha|appam|dosa|pita|lavash|sheermal|focaccia/i.test(name);
 const riceChoice=/japanese|korean/i.test(cuisine)?'sushi rice':/thai|vietnamese|malaysian|indonesian/i.test(cuisine)?'jasmine rice':/italian|french|spanish/i.test(cuisine)?'arborio rice':/pulao|biryani|saffron|bagara/i.test(name)?'indrayani':'surti kolam';
 const main=type==='chicken'?chickenCut:type==='fish'?fishCut:type==='gravy'?'450 g main vegetable or protein':type==='side'?(isBread?'flour for 6 breads':`1½ cups ${riceChoice}`):'450 g main ingredient';
 const profiles={chicken:['1 medium onion','1 tbsp ginger-garlic paste','2 tbsp yogurt','1½ tbsp spice blend','1 lemon'],fish:['1 tbsp ginger-garlic paste','1 lemon','1 tbsp spice blend','2 tbsp rice flour','2 tbsp oil'],gravy:['1 large onion','2 tomatoes','1 tbsp ginger-garlic paste','1½ tbsp spice blend','2 tbsp oil'],side:['salt as needed','1 tbsp oil or ghee','2 cups water','fresh herbs'],lunch:['1 large onion','2 tomatoes or seasonal vegetables','1 tbsp ginger-garlic paste','1½ tbsp spice blend','2 tbsp oil']};
 const need=[main,...(profiles[type]||profiles.lunch)];
 const prep=type==='side'?'Rinse or prepare the base and measure all ingredients.':`Cut and season the main ingredient with half the spice blend, salt and lemon; rest for 15 minutes.`;
 const cook=type==='chicken'?'Cook on a hot pan or at 220°C for 15–20 minutes, turning once, until cooked through.':type==='fish'?'Shallow-fry or bake at 210°C for 8–12 minutes, turning once, until just cooked.':type==='gravy'?'Add the main ingredient and 1½ cups water. Cover and simmer until tender and glossy.':type==='side'?'Cook covered on low until tender. Rest for 5 minutes before serving.':'Add the main ingredient and cook gently until tender, adjusting water as needed.';
 return {name,cuisine,type:type==='side'?'Rice / bread':type[0].toUpperCase()+type.slice(1),time:type==='side'?'30 min':'40 min',need,optional:['fresh coriander or herbs','green chilli','lemon wedges'],steps:[prep,'Heat oil in a wide pan. Sauté onion and ginger-garlic, then add tomato and the remaining spice blend.',cook,`Taste for salt, finish with fresh herbs, and serve ${name} hot.`]};
}
document.querySelector('.dialog-close').onclick=()=>document.querySelector('#recipeDialog').close();document.querySelector('#recipeDialog').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close()};
function toast(message){const t=document.querySelector('#toast');t.textContent=message;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
function speakMenu(menu){
 if(!('speechSynthesis' in window)){toast('Audio is not supported in this browser');return}
 speechSynthesis.cancel();
 const wd=weekdayFor(menu.day),weekend=['Saturday','Sunday'].includes(wd);
 const text=`दिन ${menu.day}। आज ${menu.cuisine} खाना है। चिकन स्टार्टर: ${menu.chicken}। फिश स्टार्टर: ${menu.fish}। ग्रेवी: ${menu.gravy}। साथ में: ${menu.side}।${weekend?` दोपहर के खाने में: ${menu.lunch}।`:''}`;
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang='hi-IN';utterance.rate=.88;utterance.pitch=1;
 const voices=speechSynthesis.getVoices();utterance.voice=voices.find(v=>v.lang.toLowerCase()==='hi-in')||voices.find(v=>v.lang.toLowerCase().startsWith('hi'))||null;
 utterance.onstart=()=>toast('हिंदी में मेनू सुनाया जा रहा है');utterance.onerror=()=>toast('Hindi voice could not start');speechSynthesis.speak(utterance);
}
renderMenus();

// Installable app and browser sharing
let installPrompt;
const installButton=document.querySelector('#installApp');
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;installButton.hidden=false});
installButton.addEventListener('click',async()=>{if(!installPrompt){toast('On iPhone, tap Share then “Add to Home Screen”');return}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true});
window.addEventListener('appinstalled',()=>toast("AMAI's Kitchen is now on your home screen"));
document.querySelector('#shareApp').addEventListener('click',async()=>{
 const data={title:"AMAI's Kitchen",text:'Here is our 31-day home menu plan for three.',url:location.href};
 try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);toast('Menu link copied — ready to share')}}catch(error){if(error.name!=='AbortError')toast('Could not share this link')}
});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js'));
