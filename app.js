const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const drawings = {
  bag:'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  chat:'<path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.6-4.6A9 9 0 1 1 21 11.5Z"/><path d="m8 8 2 3-1 1c1 2 2 3 4 4l1-1 3 1"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawings[name]+'</svg>';
const categoryFor = id => categories.find(c => c.id === id);
const productFor = id => products.find(p => p.id === id);
const branchFor = id => branches.find(b => b.id === id);
const menuPath = cat => '/menu/'+(cat ? '?categoria='+encodeURIComponent(cat) : '');
const productPath = id => '/menu/'+id+'/';
const instagram = 'https://www.instagram.com/pizzaya.pizzaya/';
const external = (url, text, cls='') => '<a class="'+cls+'" href="'+escapeHtml(url)+'" target="_blank" rel="noopener noreferrer">'+text+'</a>';
const link = (url, text, cls='') => '<a class="'+cls+'" href="'+escapeHtml(url)+'">'+text+'</a>';
const logo = () => link('/', '<img src="/assets/pizzaya/brand.png" alt="PizzaYa">', 'brand');
const readCart = () => {
  try {
    const value = JSON.parse(localStorage.getItem('pizzaya-cart') || '[]');
    return Array.isArray(value) ? value.filter(x => productFor(x.id) && Number.isInteger(x.qty) && x.qty > 0 && x.qty <= 99) : [];
  } catch { return []; }
};
let cart = readCart(), selectedBranch = branches[0].id, drawerMode = 'order', toastTimer;

function renderHeader() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $('#header').innerHTML =
    '<div class="topbar"><div class="wrap topbar-inner"><span>'+icon('pin')+' Resistencia, Chaco</span>'+external(instagram, icon('instagram')+' @pizzaya.pizzaya')+'</div></div>'+
    '<div class="nav-shell"><div class="wrap nav-inner">'+logo()+
    '<nav class="nav" aria-label="Navegación principal">'+link(menuPath(), 'Menú')+link('/sucursales/', 'Sucursales')+link('/nosotros/', 'Nosotros')+'</nav>'+
    '<div class="nav-actions"><button class="cart-button" data-action="cart" aria-label="Ver pedido">'+icon('bag')+(count?'<span class="count">'+count+'</span>':'')+'</button>'+
    '<button class="button button-red nav-order" data-action="branches">'+icon('chat')+' Pedir por WhatsApp</button>'+
    '<button class="mobile-toggle" data-action="toggle-nav" aria-label="Abrir menú" aria-expanded="false">'+icon('menu')+'</button></div></div></div>';
}
function renderFooter() {
  $('#footer').innerHTML = '<div class="wrap footer-grid"><div>'+logo()+'<p>Pizzas y más en Resistencia, Chaco.</p></div>'+
    '<div><h3>Explorá</h3>'+link(menuPath(),'Menú')+link('/sucursales/','Sucursales')+link('/nosotros/','Nosotros')+'</div>'+
    '<div><h3>Pedidos</h3><button class="text-button" data-action="branches">WhatsApp por sucursal</button>'+external(instagram,'Instagram')+'</div></div>'+
    '<div class="wrap footer-bottom">© '+new Date().getFullYear()+' PizzaYa</div>';
}
function productCard(p) {
  return '<article class="product-card"><a class="product-photo" href="'+productPath(p.id)+'" aria-label="Ver '+escapeHtml(p.name)+'">'+
    '<img src="'+photo(p.id)+'" alt="'+escapeHtml(p.name)+'" loading="lazy">'+(p.label?'<span class="photo-label">'+escapeHtml(p.label)+'</span>':'')+'</a>'+
    '<div class="product-copy"><span class="category-label">'+escapeHtml(categoryFor(p.cat).name)+'</span>'+
    '<h3>'+link(productPath(p.id),escapeHtml(p.name))+'</h3><p>'+escapeHtml(p.description)+'</p>'+
    '<button class="add-button" data-action="add" data-id="'+p.id+'">'+icon('plus')+' Agregar al pedido</button></div></article>';
}
function categoryTabs(active) {
  return '<div class="category-tabs" aria-label="Categorías del menú">'+
    [ {id:'',name:'Todo el menú'}, ...categories ].map(c =>
      '<button class="category-tab '+(active===c.id?'active':'')+'" data-action="category" data-id="'+c.id+'" aria-pressed="'+(active===c.id)+'">'+c.name+'</button>'
    ).join('')+'</div>';
}
function menuSection(active='', home=false) {
  const matching = active ? products.filter(p=>p.cat===active) : products;
  const shown = home && !active ? matching.slice(0,6) : matching;
  return '<section class="menu-section '+(home?'':'menu-page')+'" id="menu"><div class="wrap">'+
    '<div class="section-heading"><div><p class="eyebrow"><span></span> Nuestro menú</p><h2>'+(active?escapeHtml(categoryFor(active).name):'Elegí tu antojo')+'</h2></div>'+
    (home?'<p class="heading-note">De la cocina de PizzaYa a tu mesa.</p>':'')+'</div>'+
    categoryTabs(active)+'<div class="product-grid">'+shown.map(productCard).join('')+'</div>'+
    (home && !active?'<div class="section-end">'+link(menuPath(),'Ver todo el menú '+icon('arrow'),'button button-outline')+'</div>':'')+'</div></section>';
}
function branchCard(b, i) {
  const maps = 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(b.address+', Resistencia, Chaco');
  return '<article class="branch-card"><div class="branch-number">0'+(i+1)+'</div><h3>'+b.name+'</h3>'+
    '<p class="branch-address">'+icon('pin')+escapeHtml(b.address)+', Resistencia</p>'+
    '<p class="branch-phone">'+b.display+'</p><div class="branch-actions">'+
    external(whatsapp(b,'Hola PizzaYa, quiero hacer un pedido en '+b.name+'.'),icon('chat')+' Pedir','button button-red')+
    external(maps,'Cómo llegar','map-link')+'</div></article>';
}
function branchesSection(page=false) {
  return '<section class="branches-section '+(page?'standalone':'')+'" id="sucursales"><div class="wrap">'+
    '<p class="eyebrow"><span></span> Resistencia, Chaco</p><h2>'+(page?'Sucursales':'Encontrá tu sucursal')+'</h2>'+
    '<p class="section-description">Elegí dónde pedir y escribinos directamente por WhatsApp.</p>'+
    '<div class="branch-grid">'+branches.map(branchCard).join('')+'</div></div></section>';
}
function homePage() {
  return '<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">'+
    '<p class="eyebrow"><span></span> Pizzería en Resistencia</p>'+
    '<h1>Pizzas y más<br><em>para compartir.</em></h1>'+
    '<p class="hero-description">Pizzas, empanadas, sándwiches y mucho más. Descubrí el menú de PizzaYa y elegí tu próxima comida.</p>'+
    '<div class="hero-actions">'+link(menuPath(),'Explorar menú '+icon('arrow'),'button button-red')+
    '<button class="button button-outline" data-action="branches">'+icon('chat')+' Hacer un pedido</button></div>'+
    '<div class="hero-location">'+icon('pin')+' <span>3 sucursales en Resistencia</span></div></div>'+
    '<div class="hero-photo"><img src="'+photo('pizza-al-molde')+'" alt="Pizza al molde de PizzaYa con queso fundido" fetchpriority="high">'+
    '<div class="hero-photo-caption"><span>DE LA CASA</span><strong>Pizza al molde</strong></div></div></div></section>'+
    '<div class="ticker" aria-hidden="true"><div class="wrap ticker-inner">'+
    categories.map(c=>'<span>'+c.name+'</span>').join('<b>✦</b>')+'</div></div>'+
    menuSection('',true)+branchesSection();
}
function detailPage(p) {
  const c = categoryFor(p.cat);
  const related = products.filter(x=>x.cat===p.cat && x.id!==p.id).slice(0,3);
  return '<div class="wrap detail-page"><div class="breadcrumbs">'+link('/','Inicio')+' <span>›</span> '+link(menuPath(p.cat),c.name)+' <span>›</span> '+escapeHtml(p.name)+'</div>'+
    '<section class="detail-grid"><div class="detail-photo"><img src="'+photo(p.id)+'" alt="'+escapeHtml(p.name)+'"></div>'+
    '<div class="detail-copy"><p class="eyebrow"><span></span> '+c.name+'</p><h1>'+escapeHtml(p.name)+'</h1>'+
    '<p>'+escapeHtml(p.description)+'</p>'+(p.branch?'<p class="availability">'+icon('pin')+' Disponible en Corrientes 1001</p>':'')+
    '<button class="button button-red" data-action="add" data-id="'+p.id+'">'+icon('plus')+' Agregar al pedido</button>'+
    '<button class="text-button" data-action="branches">Consultar por WhatsApp</button></div></section>'+
    (related.length?'<section class="related"><h2>También te puede gustar</h2><div class="product-grid">'+related.map(productCard).join('')+'</div></section>':'')+'</div>';
}
function aboutPage() {
  return '<section class="about wrap"><p class="eyebrow"><span></span> PizzaYa</p><h1>La cocina de PizzaYa</h1>'+
    '<p>Somos una pizzería de Resistencia con pizzas, empanadas, sándwiches, burgers y canastitas. Encontrá tu sucursal y consultá el menú disponible para tu pedido.</p>'+
    '<div class="about-photo"><img src="'+photo('sucursales')+'" alt="Sucursal de PizzaYa en Corrientes 1001"></div>'+
    '<div class="hero-actions">'+link(menuPath(),'Ver menú '+icon('arrow'),'button button-red')+link('/sucursales/','Ver sucursales','button button-outline')+'</div></section>';
}
function renderRoute(scroll=true) {
  const path = location.pathname.replace(/\/+$/,'') || '/';
  let title = 'PizzaYa | Pizzas y más en Resistencia', content;
  if(path==='/') content = homePage();
  else if(path==='/menu') {
    const requested = new URLSearchParams(location.search).get('categoria') || '';
    const active = categoryFor(requested) ? requested : '';
    content = menuSection(active); title = 'Menú | PizzaYa';
  } else if(path.startsWith('/menu/') && productFor(path.slice(6))) {
    const p=productFor(path.slice(6)); content=detailPage(p); title=p.name+' | PizzaYa';
  } else if(path==='/sucursales') {content=branchesSection(true);title='Sucursales | PizzaYa';}
  else if(path==='/nosotros') {content=aboutPage();title='Nosotros | PizzaYa';}
  else {content='<section class="wrap about"><h1>Página no encontrada</h1>'+link('/','Volver al inicio','button button-red')+'</section>';title='Página no encontrada | PizzaYa';}
  $('#main').innerHTML=content; document.title=title;
  document.querySelectorAll('.nav a').forEach(a => {
    const target = new URL(a.href).pathname.replace(/\/+$/,'');
    if(target && path.startsWith(target)) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if(scroll) window.scrollTo({top:0,behavior:'instant'});
}
function navigate(url) {
  closeDrawer(); history.pushState({},'',url); renderHeader(); renderRoute();
}
function saveCart() {
  try { localStorage.setItem('pizzaya-cart',JSON.stringify(cart)); } catch {}
  renderHeader();
}
function notify(message) {
  $('.toast')?.remove();
  const el=document.createElement('div');el.className='toast';el.textContent=message;document.body.append(el);
  $('#live').textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2400);
}
function addItem(id) {
  if(!productFor(id)) return;
  const item=cart.find(x=>x.id===id);
  if(item) item.qty=Math.min(99,item.qty+1); else cart.push({id,qty:1});
  saveCart();notify('Agregado al pedido');
}
function allowedBranches() {
  const restricted=cart.map(x=>productFor(x.id)?.branch).filter(Boolean);
  return restricted.length ? branches.filter(b=>restricted.every(id=>id===b.id)) : branches;
}
function openDrawer(mode) {
  drawerMode=mode;
  if(mode==='order' && cart.length) {
    const available=allowedBranches();
    if(!available.some(b=>b.id===selectedBranch)) selectedBranch=available[0]?.id || branches[0].id;
  }
  renderDrawer();
  $('#order-dialog').showModal();
}
function closeDrawer() {
  const d=$('#order-dialog');if(d?.open)d.close();
  $('#overlay-root').innerHTML='';
}
function renderDrawer() {
  const root=$('#overlay-root');
  const existing=$('#order-dialog');
  const isOpen=existing?.open;
  if(!existing) root.innerHTML='<dialog id="order-dialog" class="order-dialog" aria-labelledby="dialog-title"></dialog>';
  const dialog=$('#order-dialog');
  const available=drawerMode==='order' && cart.length ? allowedBranches() : branches;
  if(!available.some(b=>b.id===selectedBranch)) selectedBranch=available[0]?.id || branches[0].id;
  const b=branchFor(selectedBranch);
  const list=cart.map(x=>{
    const p=productFor(x.id);
    return '<div class="order-item"><img src="'+photo(p.id)+'" alt=""><div><strong>'+escapeHtml(p.name)+'</strong>'+
      '<div class="quantity"><button data-action="minus" data-id="'+p.id+'" aria-label="Restar uno">'+icon('minus')+'</button><span>'+x.qty+'</span>'+
      '<button data-action="plus" data-id="'+p.id+'" aria-label="Sumar uno">'+icon('plus')+'</button></div></div></div>';
  }).join('');
  const message=cart.length && drawerMode==='order'
    ? 'Hola PizzaYa, quiero pedir:\n'+cart.map(x=>x.qty+' × '+productFor(x.id).name).join('\n')+'\nSucursal: '+b.name
    : 'Hola PizzaYa, quiero consultar el menú y hacer un pedido en '+b.name+'.';
  dialog.innerHTML='<div class="dialog-head"><div><p class="eyebrow"><span></span> PizzaYa</p><h2 id="dialog-title">'+(drawerMode==='branches'?'Elegí una sucursal':'Tu pedido')+'</h2></div>'+
    '<button class="cart-button" data-action="close" aria-label="Cerrar">'+icon('close')+'</button></div>'+
    '<div class="dialog-body">'+(drawerMode==='order' ? (list || '<p class="empty-order">Tu pedido está vacío. Agregá productos desde el menú.</p>') : '<p>Elegí la sucursal para consultar o hacer tu pedido.</p>')+
    (available.length ? '<label class="select-label" for="branch-select">Sucursal</label><select id="branch-select">'+available.map(x=>'<option value="'+x.id+'" '+(x.id===selectedBranch?'selected':'')+'>'+escapeHtml(x.address)+'</option>').join('')+'</select>'+
    '<p class="selected-phone">'+icon('pin')+' '+escapeHtml(b.address)+' · '+b.display+'</p>'+
    external(whatsapp(b,message),icon('chat')+' Abrir WhatsApp','button button-red dialog-cta') : '<p>Estos productos requieren sucursales distintas. Ajustá el pedido para continuar.</p>')+
    (drawerMode==='order'&&!cart.length ? '<button class="text-button" data-action="close">Seguir viendo el menú</button>' : '')+'</div>';
  if(isOpen && !dialog.open) dialog.showModal();
  dialog.onclose=()=>{if($('#order-dialog')===dialog)root.innerHTML='';};
}
document.addEventListener('click',e=>{
  const action=e.target.closest('[data-action]');
  if(action) {
    const id=action.dataset.id;
    switch(action.dataset.action) {
      case 'toggle-nav': {
        const nav=$('.nav'), open=nav.classList.toggle('open');
        action.setAttribute('aria-expanded',String(open));break;
      }
      case 'category': {
        const active=id && categoryFor(id) ? id : '';
        const atHome=location.pathname==='/';
        if(atHome) {
          $('#menu').outerHTML=menuSection(active,true);
          document.querySelector('.category-tab.active')?.focus({preventScroll:true});
        } else {
          history.replaceState({},'',menuPath(active));renderRoute(false);
          document.querySelector('.category-tab.active')?.focus({preventScroll:true});
        }
        break;
      }
      case 'add':addItem(id);break;
      case 'cart':openDrawer('order');break;
      case 'branches':openDrawer('branches');break;
      case 'close':closeDrawer();break;
      case 'plus': {
        const item=cart.find(x=>x.id===id);if(item)item.qty=Math.min(99,item.qty+1);
        saveCart();renderDrawer();break;
      }
      case 'minus': {
        const item=cart.find(x=>x.id===id);if(item)item.qty--;
        cart=cart.filter(x=>x.qty>0);saveCart();renderDrawer();break;
      }
    }
    return;
  }
  const a=e.target.closest('a');
  if(a && !a.target && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button===0) {
    const href=a.getAttribute('href');
    if(href?.startsWith('/') && !href.startsWith('//')) {e.preventDefault();navigate(href);}
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='branch-select') {selectedBranch=e.target.value;renderDrawer();$('#branch-select')?.focus();}
});
window.addEventListener('popstate',()=>{closeDrawer();renderHeader();renderRoute();});
renderHeader();renderFooter();renderRoute(false);
