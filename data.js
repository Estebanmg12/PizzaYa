const branches = [
  {id:'rivadavia', name:'Rivadavia', address:'Av. Rivadavia 128', phone:'543624151662', display:'362 415 1662'},
  {id:'julio', name:'9 de Julio', address:'Av. 9 de Julio 1040', phone:'543624728525', display:'362 472 8525'},
  {id:'corrientes', name:'Corrientes', address:'Corrientes 1001', phone:'543624865357', display:'362 486 5357'}
];
const categories = [
  {id:'pizzas', name:'Pizzas', image:'pizza-al-molde', description:'Pizzas al molde y a la piedra.'},
  {id:'empanadas', name:'Empanadas', image:'empanadas', description:'Empanadas para compartir o llevar.'},
  {id:'sandwiches', name:'Sándwiches', image:'sandwich-bondiola', description:'Sándwiches clásicos y de bondiola.'},
  {id:'burgers', name:'Burgers', image:'burger-americana', description:'Hamburguesas para cualquier antojo.'},
  {id:'canastitas', name:'Canastitas', image:'canastitas', description:'Canastitas saladas para llevar.'}
];
const products = [
  {id:'pizza-al-molde', cat:'pizzas', name:'Pizza al molde', description:'Masa al molde con queso fundido. Consultá los sabores disponibles.', label:'Clásica'},
  {id:'pizza-piedra', cat:'pizzas', name:'Pizza a la piedra', description:'Masa liviana y crocante, con fermentación lenta. Disponible en Corrientes 1001.', branch:'corrientes', label:'Solo Corrientes'},
  {id:'empanadas', cat:'empanadas', name:'Empanadas', description:'Empanadas doradas para compartir. Consultá los sabores del día.'},
  {id:'empanada-verdeo', cat:'empanadas', name:'Empanadas al verdeo', description:'Una opción de empanadas al verdeo para tu próximo pedido.'},
  {id:'empanada-umami', cat:'empanadas', name:'Empanadas umami', description:'Probá la variedad umami de la casa. Consultá disponibilidad.'},
  {id:'sandwich-bondiola', cat:'sandwiches', name:'Sándwich de bondiola', description:'Bondiola en pan, ideal para una comida al paso.'},
  {id:'sandwich-pollo', cat:'sandwiches', name:'Sándwich de pollo', description:'Sándwich de pollo con vegetales. Consultá disponibilidad.'},
  {id:'sandwich-triple', cat:'sandwiches', name:'Sándwich triple', description:'Sándwich triple para llevar o compartir.'},
  {id:'burger-americana', cat:'burgers', name:'Burger americana', description:'Hamburguesa estilo americana con queso fundido.'},
  {id:'canastitas', cat:'canastitas', name:'Canastitas', description:'Canastitas saladas en tres variedades. Consultá los rellenos disponibles.'}
];
const photo = name => '/assets/pizzaya/photos/'+name+'.jpg';
const whatsapp = (branch, message) => 'https://wa.me/'+branch.phone+'?text='+encodeURIComponent(message);
