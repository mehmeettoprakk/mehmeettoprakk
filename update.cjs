async function build(){
const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8'),write=(p,v)=>fs.writeFileSync(p,v),local=process.argv.includes('--local'),user='mehmeettoprakk',base='https://github.com/'+user
async function get(url){let r=await fetch(url);if(!r.ok)throw Error(r.status);return r.text()}
const repos=JSON.parse(local?read('work/repos.json'):await get('https://api.github.com/users/'+user+'/repos?per_page=100')),grid=local?read('work/grid.html'):await get('https://github.com/users/'+user+'/contributions')
if(local)process.chdir('outputs/arcade')
const cells=[...grid.matchAll(/data-date="([\d-]+)" id="contribution-day-component-(\d)-(\d+)" data-level="(\d)"/g)],count=grid.match(/([\d,]+)\s+contributions?\s+in the last year/)[1],date=cells.map(c=>c[1]).sort().pop()
if(cells.length<360)throw Error('Invalid calendar')
const gold='#ffcc64',mint='#7de9bf',ink='#101e25',cream='#fff0ce',muted='#acc5be',coral='#ff916b'
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const txt=(x,y,s,n=17,c=cream,anchor='start',weight=700)=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const svg=(h,body,css='',w=960)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Consolas,monospace"><style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>`
const panel=(h,body,css='')=>svg(h,rect(0,0,960,h,'#38504f',16)+rect(2,2,956,h-4,ink,15)+body,css)
const portrait=['....###.##....','..##########..','.############.','.###ttttttt##.','.##ttsssssss#.','.##s##sss##ss.','.w#ssssssssss.','.wwss#ssss#ss.','.twssssstssss.','..#tss####sst.','..##tsstsst##.','...#########..','....######....']
const pix=(rows,size)=>rows.map((row,y)=>[...row].map((p,x)=>p==='.'?'':rect(x*size,y*size,size,size,({'#':'#231d28',t:'#c36b46',s:'#ffab71',w:'#fff7dc',b:'#9a3542',d:'#365778'})[p])).join('')).join('')
const pic=fs.readFileSync('assets/studio.png').toString('base64')
let seed=73,rand=()=>((seed=seed*16807%2147483647)/2147483647)
let effects=`<defs><clipPath id="window"><path d="M270 0H945L688 252 171 200Z"/></clipPath><radialGradient id="lamp"><stop stop-color="#fff5a5" stop-opacity=".8"/><stop offset="1" stop-color="#ffaf24" stop-opacity="0"/></radialGradient></defs>
<g clip-path="url(#window)">${rep(85,i=>`<path d="M${Math.floor(160+rand()*800)} ${Math.floor(rand()*380-130)}l-7 19" stroke="#adfaff" stroke-width="3" opacity=".64" style="animation:rain ${.45+rand()*.6}s linear -${rand()}s infinite"/>`)}</g>
<circle cx="846" cy="268" r="140" fill="url(#lamp)" class="glow"/>
${rep(3,i=>`<path d="M${485+i*7} 675q-17 -14 0 -32t0 -35" stroke="#fff8cf" stroke-width="5" fill="none" style="animation:steam 3s ease-out -${i}s infinite"/>`)}
${[[554,410],[639,455],[711,454],[670,387],[537,786],[624,777],[727,761],[174,740]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path fill="#fff8a4" style="animation:shine 2s steps(5) -${i*.38}s infinite" d="M-3 -14H3V-3H14V3H3V14H-3V3H-14V-3H-3Z"/></g>`).join('')}`
write('assets/room.svg',svg(887,`<image width="1774" height="887" xlink:href="data:image/png;base64,${pic}"/>`+effects,`@keyframes rain{to{transform:translate(-50px,140px)}}@keyframes steam{0%{opacity:0}28%{opacity:.7}100%{opacity:0;transform:translate(22px,-87px)}}@keyframes shine{0%,70%,100%{transform:scale(0)}85%{transform:scale(1)}}.glow{animation:pulse 4s ease-in-out infinite alternate}@keyframes pulse{to{opacity:.26}}`,1774))
write('assets/player.svg',panel(164,rect(191,22,120,120,gold,10)+`<g transform="translate(202 36)">${pix(portrait,7)}</g>`+txt(338,45,'PLAYER 01   /   FRONTEND DEVELOPER',17,mint)+txt(336,96,'Mehmet Toprak',44)+txt(338,132,'Unity &amp; C#  →  React &amp; React Native',18,muted)))
let tiles=cells.map(([,day,row,col,l])=>rect(30+col*17,101+row*17,14,14,['#22383f','#306755','#429e76','#73d692','#fbd56d'][l],2)).join('')
let coins='',last=-4
for(let col=0;col<53;col++)if(col-last>=3&&cells.some(c=>+c[3]===col&&+c[4])){let x=36+17*col;last=col;coins+=`<g transform="translate(${x} 254)"><g style="animation:collect 12s steps(1) infinite;animation-delay:${(x+22)/1000*12-12}s">${rect(-8,-10,16,20,'#e28a23',5)}${rect(-6,-11,12,19,gold,4)}${rect(-3,-8,3,10,cream)}</g></g>`}
let runner=`<g class="run"><g class="bob">${pix([...portrait,'...wwbbbbww...','..wwwbbbbwww..','..sswbbbbwss..','..ttwwwwwwtt..','....dddddd....'],2)}<g class="feet">${rect(5,36,7,6,cream)}${rect(18,36,7,6,cream)}</g></g></g>`
write('assets/run.svg',panel(310,txt(30,41,'CONTRIBUTION RUN',23,mint)+txt(928,41,`${count} CONTRIBUTIONS  /  ${repos.length} PUBLIC REPOS`,18,gold,'end')+txt(30,78,`YEAR ENDING ${date}`,16,muted)+txt(928,78,`${cells.filter(c=>+c[4]).length} ACTIVE DAYS`,16,muted,'end')+tiles+rect(28,273,904,4,mint)+rep(53,i=>rect(30+i*17,280,13,6,'#365450'))+coins+runner,`@keyframes collect{0%{opacity:0}75%{opacity:1}}.run{animation:run 12s linear infinite;transform:translate(24px,230px)}@keyframes run{from{transform:translate(-36px,230px)}to{transform:translate(964px,230px)}}.bob{animation:bob .25s steps(2) infinite alternate}@keyframes bob{to{transform:translateY(-5px)}}.feet{animation:feet .25s steps(2) infinite alternate}@keyframes feet{to{transform:translate(7px,0) scaleX(.55)}}`))

const img=(id,alt,w='100%')=>`<img width="${w}" src="assets/${id}.svg" alt="${alt}">`
let cards=['lofi-pomodoro','weather_native','news-summarizer','youtube_sentiment_analysis'].map((slug,i)=>{
let r=repos.find(x=>x.name===slug),v=read('assets/'+slug+'.svg')
let title=v.match(/<title>(.+)<\/title>/)[1]
write('assets/'+slug+'.svg',v.replace(/width="460" height="\d+" viewBox="0 0 460 \d+"/,'width="460" height="231" viewBox="0 0 460 231"').split('<!--stats-->')[0].replace('</svg>','')+'<!--stats-->'+rect(5,200,450,30,ink,7)+txt(18,221,`★ ${r.stargazers_count}   FORKS ${r.forks_count}`,15,gold)+txt(439,221,'PUSHED '+r.pushed_at.slice(0,10),15,muted,'end')+'</svg>')
return `<a href="${r.html_url}">${img(slug,title,'49%')}</a>`})
write('assets/tree.svg',panel(290,txt(480,41,'SKILL TREE',24,gold,'middle')+`<path d="M480 52V95M170 95V74H790V95" stroke="#62988b" fill="none" stroke-width="3"/>`+[['WEB + MOBILE','JavaScript','React / Next.js','React Native'],['GAME DEV','C#','Unity','2D games'],['DATA + AI','Python','Text analysis','Neural networks']].map(([label,...items],i)=>{let x=170+i*310,c=[mint,gold,coral][i];return rect(x-139,93,278,45,c,6)+txt(x,122,label,20,ink,'middle')+rect(x-116,138,2,111,c)+items.map((item,j)=>rect(x-120,162+41*j,10,10,c)+txt(x-95,174+j*41,item,20,cream)).join('')}).join('')))
write('assets/badges.svg',panel(105,[['GAME CREATOR','Published a game'],['STAR COLLECTOR','Earned a star'],['BUILDER','10+ public repos']].map(([a,b],i)=>{let x=i*314+30;return `<g transform="translate(${x} 28)"><path fill="${[mint,gold,coral][i]}" d="M0 0H42V30H33V38H25V45H36V50H6V45H17V38H9V30H0Z"/>`+txt(21,23,'★',20,ink,'middle')+txt(57,15,a,18,gold)+txt(57,42,b,17,cream)+'</g>'}).join('')))
let links=['My games','LinkedIn','Email'].map((s,i)=>{let u=['https://toprak-mehmeet.itch.io','https://www.linkedin.com/in/mehmeettoprakk/','mailto:mehmettoprak226@gmail.com'][i];write('assets/link'+i+'.svg',svg(64,rect(0,0,300,64,[mint,gold,coral][i],9)+txt(150,40,'▶  '+s,22,ink,'middle'),'',300));return `<a href="${u}">${img('link'+i,s,'32%')}</a>`})
let md=[img('room','Mehmet in his pixel art studio on a rainy night'),img('player','Mehmet Toprak · Frontend developer · From Unity to React and React Native'),'<h2>Cartridge Library</h2>',... [0,2].map(i=>`<p align="center">${cards.slice(i,i+2).join(' ')}</p>`),`<p align="right"><a href="${base}?tab=repositories">All repositories ↗</a></p>`,img('tree','Web and mobile development, game development and data analysis'),img('run',`${count} contributions in the year ending ${date}`),img('badges','Achievements earned for games, stars and repositories'),'<h2>Save Game</h2>',`<p align="center">${links.join(' ')}</p>`].join('\n\n')
write('README.md',md)
if(local){
let html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mehmet Toprak · Player 01</title><style>body{margin:0;background:#0d1117;color:#e3ede8;font:17px/1.55 "Segoe UI",sans-serif}main{max-width:894px;margin:22px auto;padding:22px;border:1px solid #30363d;border-radius:12px}img{vertical-align:middle}main>img{display:block;margin:12px auto;border-radius:12px}h2{font:700 23px Consolas,monospace;color:#ffcc64;margin:30px 0 16px}h2:before{content:"▸ ";color:#7de9bf}a{color:#7de9bf;text-decoration:none}a:hover img{filter:brightness(1.1);transform:translateY(-3px)}p[align=center]{margin:9px 0}small{font:14px Consolas,monospace;color:#acc5be}@media(max-width:650px){main{margin:0;padding:9px}img[width="49%"]{width:100%;margin-bottom:9px}}</style><main><small>mehmeettoprakk / README.md</small>${md}</main></html>`
write('../Mehmet-Arcade.html',html.replace(/src="(assets\/[^"]+)"/g,(_,p)=>`src="data:image/svg+xml;base64,${fs.readFileSync(p).toString('base64')}"`))
}
}
build().catch(e=>{console.error(e);process.exitCode=1})

