const labels = {all:'All',hot:'Hot Coffee',cold:'Cold',soda:'Fruit Soda'};
const sizes = [12,16,22];
const nav = document.querySelector('nav');
const grid = document.querySelector('#grid');
const modal = document.querySelector('dialog');
const details = document.querySelector('#details');
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const badge = type => '<span class="tag '+type+'">'+icon(type)+(type==='hot'?'Hot':type==='soda'?'Soda':'Cold')+'</span>';
const money = n => '₱'+n;
function showDrink(photo,name,type,costs){
  const multi = type !== 'hot';
  details.innerHTML = `

    ${badge(type)}<h2 id="name"></h2>
    ${multi ? '<p>Choose your size</p><div class="sizes">'+costs.map((cost,i)=>
      '<button aria-pressed="'+(i===0)+'">'+sizes[i]+' oz<strong>'+money(cost)+'</strong></button>'
    ).join('')+'</div>' : ''}
    <output aria-live="polite"></output>`;
  const preview = photo.cloneNode();
  preview.className = 'large';
  details.prepend(preview);
  details.querySelector('h2').textContent = name;
  const options = details.querySelectorAll('.sizes button');
  function select(i){
    options.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    details.querySelector('output').textContent = (multi?sizes[i]+' oz  ·  ':'')+money(costs[i]);
    details.querySelector('img').style.transform='scale('+ (multi?0.8+i*0.1:1) +')';
  }
  options.forEach((b,i)=>b.onclick=()=>select(i));
  select(0);
  modal.showModal();
}
document.querySelector('#closeBtn').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const cards = grid.querySelectorAll('.card');
for (const card of cards) {
  const photo = card.querySelector('img');
  const name = photo.alt;
  const category = card.dataset.category;
  const costs = customPrices[name] || prices[category];
  card.insertAdjacentHTML('afterbegin', badge(category));
  card.insertAdjacentHTML('beforeend', `
    <span class="info"><b></b><span class="price">${category==='hot'?'':'<small>From </small>'}${money(costs[0])}</span><span class="arrow">${icon('arrow')}</span></span>`);
  card.querySelector('b').textContent = name;
  card.setAttribute('aria-label', name + ', ' + card.querySelector('.price').textContent);
  card.onclick = () => showDrink(photo, name, category, costs);
}
function filter(type) {
  for (const btn of nav.children) btn.setAttribute('aria-pressed', btn.dataset.type === type);
  for (const card of cards) card.hidden = type !== 'all' && card.dataset.category !== type;
}
for(const [id,label] of Object.entries(labels)){
  const button=document.createElement('button');
  button.innerHTML=icon(id)+label;
  button.dataset.type=id;
  button.onclick=()=>{filter(id);window.scrollTo(0,0)};
  nav.append(button);
}
filter('all');
