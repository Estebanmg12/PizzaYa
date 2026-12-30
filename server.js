const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const files = new Map([
  ['/styles.css',['styles.css','text/css; charset=utf-8']],
  ['/app.js',['app.js','text/javascript; charset=utf-8']],
  ['/data.js',['data.js','text/javascript; charset=utf-8']]
]);
const mediaTypes = {'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
function registerAssets(directory) {
  for (const entry of fs.readdirSync(path.join(root,directory), {withFileTypes:true})) {
    const relative = directory+'/'+entry.name;
    if (entry.isDirectory()) registerAssets(relative);
    else if (mediaTypes[path.extname(entry.name)]) files.set('/'+relative,[relative,mediaTypes[path.extname(entry.name)]]);
  }
}
registerAssets('assets');
const server = http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=files.get(pathname) || (pathname==='/' || !path.extname(pathname)?['index.html','text/html; charset=utf-8']:null);
  if (!file) {res.writeHead(404);res.end('No encontrado');return}
  fs.readFile(path.join(root,file[0]),(err,data)=>{
    if(err){res.writeHead(404);res.end('No encontrado');return}
    if (file[0]==='index.html') {
      const origin = (process.env.SITE_URL || ((req.headers['x-forwarded-proto'] || 'http')+'://'+req.headers.host)).replace(/\/+$/,'');
      data = Buffer.from(data.toString().replace('content="/assets/pizzaya/social.jpg"','content="'+origin+'/assets/pizzaya/social.jpg"'));
    }
    res.writeHead(200,{'Content-Type':file[1]});res.end(data);
  });
});
const port=Number(process.env.PORT || 3000);
server.listen(port,'127.0.0.1',()=>console.log('PizzaYa disponible en http://127.0.0.1:'+port));
