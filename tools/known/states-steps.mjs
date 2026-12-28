// The steps of tools/known/states.mjs: what is done, and what is expected. H is put into the page first and holds the
// helpers; it chooses where to stand from the town's own grid (dev.town), and never from the code it tests.
const H = `(()=>{const T=dev.town,g=T.grid,eye=1.6;const K=window.K={T,
 cells:(r)=>{const o=[];for(let j=0;j<T.h;j++)for(let i=0;i<T.w;i++)if(g[j*T.w+i]===r)o.push([i,j]);return o},
 mid:(r)=>{const c=K.cells(r);let a=0,b=0;for(const q of c){a+=q[0];b+=q[1]}a/=c.length;b/=c.length;let m=1e9,p;for(const q of c){const d=(q[0]-a)**2+(q[1]-b)**2;if(d<m){m=d;p=q}}return[T.x+(p[0]+.5)*T.cell,T.z+(p[1]+.5)*T.cell]},
 drawn:(i,j)=>{const r=i<0||j<0||i>=T.w||j>=T.h?0:g[j*T.w+i];return r&&T.shown[r]>0?r:0},
 // a place to stand in the open in front of row r, off metres from its wall, or the most there is: [x, y, z, aim x, aim y, aim z]
 stand:(r,off=4)=>{let best=null;for(const [i,j] of K.cells(r))for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){let n=0;while(n<off/T.cell&&!K.drawn(i+a*(n+1),j+b*(n+1)))n++;while(n&&[[2,0],[-2,0],[0,2],[0,-2]].some((c)=>{const q=K.drawn(i+a*n+c[0],j+b*n+c[1]);return q&&q!==r}))n--;if(best&&n<=best.n)continue;const x=T.x+(i+.5)*T.cell,z=T.z+(j+.5)*T.cell;best={n,v:[x+a*n*T.cell,0,z+b*n*T.cell,x,0,z]}}
  if(!best||!best.n)return null;const v=best.v,top=T.rows[r*4+3],gr=dev.hAt(v[0],v[2]);v[1]=gr+eye;v[4]=Math.min(gr+1.2,(dev.hAt(v[3],v[5])+top)/2);return v},
 ask:(v)=>dev.ask(v[0],v[1],v[2],v[3]-v[0],v[4]-v[1],v[5]-v[2]),said:()=>dev.state().asked,
 look:(v,foot)=>dev.look(v[0],v[1],v[2],v[3],v[4],v[5],foot|0),
 // where a point of the world stands on the screen, in the page's own pixels, from the camera's place and angles
 px:(x,y,z)=>{const s=dev.state(),c=document.getElementById('c'),w=c.clientWidth,h=c.clientHeight,dx=x-s.x,dy=y-s.y,dz=z-s.z,q=s.yaw,p=s.pitch,f=dx*Math.sin(q)*Math.cos(p)+dy*Math.sin(p)-dz*Math.cos(q)*Math.cos(p),a=dx*Math.cos(q)+dz*Math.sin(q),u=-dx*Math.sin(q)*Math.sin(p)+dy*Math.cos(p)+dz*Math.cos(q)*Math.sin(p);return[(a/f/.6*h/w+1)/2*w,(1-u/f/.6)/2*h]}};return 1})()`;
const name = (r) => `K.T.K.recs[K.T.rec[${r}]].n`;
const own = (s) => (s.run && /^const |^window|^K\.|^dev/.test(s.run) && s.run.includes(';') ? { ...s, run: `(()=>{${s.run};return 1})()` } : s); // (each step's names are its own)
const setup = [{ run: H, wait: 0 }], ids = (v) => (v ? `${v.kind}${v.id ? ' ' + v.id : ''}` : 'nothing came back');
const same = (want) => (v) => ({ ok: v && ids(v) === want, want, got: ids(v) + (v && v.text ? ' · ' + v.text.split(' | ')[0] : '') });
let n = 0; const q = (state, run, expect, more = {}) => ({ id: 's' + ++n, state, run, expect, wait: 30, ...more });

// ---- in front of every building of Found
const FOUND = [...Array.from({ length: 43 }, (_, i) => i + 1), 464, 465, 466];
const found = { args: ['--size', '800x450', '--nohud', '--level', 'low'], steps: [...setup, { run: 'dev.layer(0,1);dev.dig("today",1);dev.hold(1)', wait: 400 },
  { id: 'found', state: 'every building of the excavated town, in the layer that draws it', run: `(()=>{const R=[${FOUND.join(',')}],L=(r)=>K.T.K.recs[K.T.rec[r]].l||0,out={};for(const l of [0,1]){dev.at(l);for(const r of R)if(L(r)===l)out[r]=((r)=>{const v=K.stand(r),e=K.T.K.recs[K.T.rec[r]];if(!v)return[r,e.i,e.n,'nowhere to stand','',0];const a=K.ask(v);return[r,e.i,e.n,a.id,a.text.split(' | ')[0],Math.hypot(v[3]-v[0],v[5]-v[2]),['Found','Inferred'][l]]})(r)}return R.map((r)=>out[r])})()`, wait: 100,
    expect: (v) => ({ ok: v && v.length === FOUND.length && v.every((r) => r[1] === r[3]), want: `${FOUND.length} records, each its own`, got: v ? '\n' + v.map((r) => `         ${r[1] === r[3] ? 'ok  ' : 'DIFF'} row ${r[0]}, ${r[6]}, from ${r[5].toFixed(1)} m: expected ${r[1]} (${r[2]}), came back ${r[3]} (${r[4]})`).join('\n') : 'nothing' }) }] };

// ---- the table of states against ways in, on a computer
const B = 30, HOUSE = 200; // Complex Beta's west part, and a house reconstructed by rule
const YY = { key: 'KeyY' }, off = { run: 'dev.askOff()', wait: 30 };
const at = (r, o, foot) => ({ run: `K.look(K.stand(${r},${o || 6}),${foot === 0 ? 0 : 1})`, wait: 500 });
const desk = { args: ['--size', '1280x720'], steps: [...setup,
  at(B), { ...YY, wait: 200 }, q('Inferred shown, at rest', 'K.said()', same('building beta_w'), { way: 'the key, at a Found building' }), { ...YY, wait: 200 }, q('A second press', 'K.said()', same('nothing'), { way: 'the key' }),
  at(HOUSE), { ...YY, wait: 200 }, q('Inferred shown, at rest', 'K.said()', same('building rule'), { way: 'the key, at a house by rule', name: 'rule' }), off,
  { run: 'const p=K.mid(200);const y=dev.hAt(p[0],p[1]);window.V=[p[0]+30,y+25,p[1]+20,p[0],y+1,p[1]];K.look(V);window.B4=K.ask(V).kind;dev.askOff();dev.layer(0,1)', wait: 700 },
  q('Found shown, the dig at today', '({...K.ask(V),before:B4})', (v) => ({ ok: v && v.kind === 'ground' && v.before === 'building', want: 'building in Inferred, then ground in Found', got: v && `${v.before} in Inferred, then ${ids(v)} in Found` }), { way: 'where a house by rule stood' }), off,
  q('Found shown, the dig at today', `K.ask(K.stand(${B}))`, same('building beta_w'), { way: 'at a Found building' }), off,
  // the dig stopped on 1968: Complex Delta's south house was begun in 1971
  { run: 'window.V=K.stand(21);dev.dig(1968,1)', wait: 500 }, q('Found shown, the dig stopped on a year', 'K.ask(V)', (v) => ({ ok: v && v.id !== 'delta_s16', want: 'anything but delta_s16 (begun in 1971)', got: ids(v) }), { way: 'at a place not yet begun, in 1968' }), off,
  { run: 'dev.dig(1971,1)', wait: 500 }, q('Found shown, the dig stopped on a year', 'K.ask(V)', same('building delta_s16'), { way: 'the same place in 1971', name: 'caption' }),
  q("The dig's caption shown", `(()=>{const r=(s)=>document.querySelector(s).getBoundingClientRect(),a=r('#ck div'),o=['#dc','#i','#o'].map((s)=>{const b=r(s);return b.width&&a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom?s:''}).join('');return{open:dev.state().asked.open,caption:dev.state().caption,over:o}})()`, (v) => ({ ok: v && v.open && v.caption > 0 && !v.over, want: 'card and caption both shown, the card over nothing', got: v })),
  { run: 'dev.dig(1968,1)', wait: 300 }, q('A step of the dig back, the card open', 'K.said()', same('nothing')),
  // a play of the dig: ask for what is drawn at that moment, and a card put away when its place goes
  { run: 'dev.dig("today",1)', wait: 300 }, { run: 'K.ask(V);window.O=K.said().id;dev.play()', wait: 0 }, q('A play of the dig running', '(async()=>{const w=()=>new Promise(requestAnimationFrame),o=[];let gone=0;for(let i=0;i<240&&!gone;i++){await w();const s=K.T.shown[21],k=K.said().kind;if((s>0)!==(k==="building"))o.push([s,k]);gone=s===0}await w();return{was:O,playing:dev.state().playing,gone,now:K.said().kind,disagreed:o.length}})()', (v) => ({ ok: v && v.was === 'delta_s16' && v.playing && v.gone && v.now === 'nothing' && v.disagreed <= 1, want: 'open while any of it is drawn, then nothing, while it still plays', got: v }), { way: 'a card already open' }),
  q('A play of the dig running', '(()=>{const a=K.ask(V),r=a.row;return{playing:dev.state().playing,id:a.id,shown:r?K.T.shown[r]:0,itself:K.T.shown[21]}})()', (v) => ({ ok: v && v.playing && (v.itself > 0) === (v.id === 'delta_s16'), want: 'delta_s16 only if any of it is drawn', got: v }), { way: 'asking' }), off,
  { run: 'dev.dig("today",1)', wait: 400 },
  // a change of layer under way
  { run: 'dev.layer(1,1);window.V=K.stand(200)', wait: 300 }, { run: 'K.ask(V);window.O=K.said().id;dev.layer(0);1', wait: 700 }, q('A change of layer under way', '(()=>{const s=dev.state(),k=K.said().kind,h=K.T.shown[200];const a=K.ask(V);return{was:O,layer:s.layer,shown:h,card:k,asked:a.id,row:a.row}})()', (v) => ({ ok: v && v.was === 'rule' && (v.shown > 0 ? v.card === 'building' && v.row === 200 : v.card === 'nothing' && v.row !== 200), want: 'the card and the answer agree with what is drawn', got: v })),
  { wait: 3500, run: '1' }, off, { run: 'dev.layer(1,1);K.ask(V);dev.layer(0);1', wait: 4500 }, q('A change of layer, ended', '({card:K.said().kind,shown:K.T.shown[200]})', (v) => ({ ok: v && v.card === 'nothing' && v.shown === 0, want: 'the card is put away', got: v })), { run: 'dev.layer(1,1)', wait: 300 },
  // the menu
  { run: `K.ask(K.stand(${B}))`, wait: 100 }, { key: 'Escape', wait: 300 }, q('The menu open', 'K.said()', same('nothing'), { way: 'an open card is put away' }), { ...YY, wait: 200 }, q('The menu open', 'K.said()', same('nothing'), { way: 'the key' }), { run: 'document.getElementById("d").click()', wait: 500 },
  // on foot
  { run: 'dev.look(-144.5,dev.hAt(-144.5,5924.6)+1.5,5924.6,-143.7,dev.hAt(-144.5,5924.6)+1.5,5924.6,1)', wait: 500 }, { ...YY, wait: 200 }, q('On foot, in a street', '({...K.said(),walk:dev.state().walk})', (v) => ({ ok: v && v.id === 'delta_s16' && v.walk === 1, want: 'building delta_s16, the wall faced, on foot', got: `${ids(v)}, walk ${v && v.walk}` })), off,
  { run: `const p=K.mid(${B});const y=K.T.rows[${B}*4+3];dev.look(p[0],y+1.5,p[1],p[0]+.4,y,p[1],1)`, wait: 700 }, { ...YY, wait: 200 }, q('On foot, on a roof', '({...K.said(),walk:dev.state().walk})', (v) => ({ ok: v && v.id === 'beta_w' && v.walk === 1, want: 'building beta_w, on foot', got: `${ids(v)}, walk ${v && v.walk}` }), { way: 'looking down' }), off,
  // flying high
  { run: `const p=K.mid(${B});const y=dev.hAt(p[0],p[1])+3;dev.look(p[0]+90,y+900,p[1],p[0],y,p[1])`, wait: 500 }, { ...YY, wait: 200 }, q('Flying high over the town', 'K.said()', same('building beta_w'), { way: '900 m up' }), off,
  { run: `const p=K.mid(${B});const y=dev.hAt(p[0],p[1])+3;dev.look(p[0]+400,y+4000,p[1],p[0],y,p[1])`, wait: 500 }, { ...YY, wait: 200 }, q('Flying high over the town', 'K.said()', same('nothing'), { way: '4,000 m up, beyond the longest distance' }), off,
  // moving on
  at(B), { ...YY, wait: 200 }, { hold: ['KeyA'], ms: 600, wait: 200 }, q('The viewer moves on after asking', 'K.said()', same('building beta_w'), { way: 'the card stays' }), off,
  // under water, the edge shown, night
  { run: 'window.S=[1500,8200];for(let z=6300;z<9500;z+=20)if(dev.hAt(-135,z)<-8){S=[-135,z];break}dev.look(S[0],-3,S[1],S[0]+3,-9,S[1])', wait: 700 }, { ...YY, wait: 200 }, q('Under water', '({...K.said(),y:dev.state().y})', (v) => ({ ok: v && v.y < 0 && v.kind === 'nothing', want: 'nothing (no edit is named for the sea floor here)', got: `${ids(v)}, at ${v && v.y.toFixed(1)} m` })), off,
  at(B), { key: 'KeyL', wait: 300 }, { ...YY, wait: 200 }, q('Excavated edge shown', '({...K.said(),show:dev.state().show})', (v) => ({ ok: v && v.id === 'beta_w' && v.show, want: 'building beta_w', got: `${ids(v)}, edge ${v && v.show}` }), { way: 'the key' }), off, { key: 'KeyL', wait: 100 },
  { run: 'dev.hour(1)', wait: 700 }, { ...YY, wait: 200 }, q('Night', '({...K.said(),hour:dev.state().hour})', (v) => ({ ok: v && v.id === 'beta_w', want: 'building beta_w', got: `${ids(v)}, at ${v && v.hour.toFixed(1)} h` }), { way: 'the key', name: 'night' }), off,
] };
const diag = { args: ['--size', '1280x720', '--hash', 'diag'], steps: [...setup, at(B), { ...YY, wait: 300 }, q('#diag in the address', 'K.said()', same('building beta_w'), { way: 'the key', name: 'diag' })] };

// ---- a touch screen: a building's middle is put at a known place on the screen by its own projection, and touched there
const tp = (type, pts) => ({ cdp: ['Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) }], wait: 0 });
// (a finger's place is worked out in the page and read back by the page's own listener, so the run hands it over itself)
const finger = (kind) => `(async()=>{const c=document.getElementById('c'),turn=matchMedia('(orientation:portrait) and (pointer:coarse)').matches,to=(p)=>turn?[innerWidth-p[1],p[0]]:p,ev=(type,ps)=>{const t=ps.map((p,i)=>{const[x,y]=to(p);return new Touch({identifier:i+1,target:c,clientX:x,clientY:y})});c.dispatchEvent(new TouchEvent(type,{touches:t,targetTouches:t,changedTouches:t,cancelable:true,bubbles:true}))},w=(ms)=>new Promise((r)=>setTimeout(r,ms)),a=P,b=[P[0]+60,P[1]+20];const y0=dev.state().yaw;
 ${{ tap: "ev('touchstart',[a]);await w(80);ev('touchend',[]);", slow: "ev('touchstart',[a]);await w(700);ev('touchend',[]);", drag: "ev('touchstart',[a]);await w(40);for(let k=1;k<5;k++){ev('touchmove',[[a[0]+15*k,a[1]+5*k]]);await w(30)}ev('touchend',[]);", two: "ev('touchstart',[a]);await w(40);ev('touchstart',[a,b]);await w(60);ev('touchend',[a]);await w(20);ev('touchend',[]);" }[kind]}
 await w(120);const s=dev.state();return{...s.asked,turned:Math.abs(s.yaw-y0),upright:turn}})()`;
// two buildings on the two sides of the view, so that a tap sent to the wrong side is seen
const aimTouch = { run: `const m=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30].map((r)=>[r,K.mid(r),K.cells(r).length]).filter((a)=>a[2]>200&&!(K.T.K.recs[K.T.rec[a[0]]].l));window.M=m;dev.layer(0,1);dev.look(-135,140,6060,-135,20,5937)`, wait: 900 };
const spots = `(()=>{const o=[];for(const [r,p] of M){const y=K.T.rows[r*4+3]-.02,s=K.px(p[0],y,p[1]),c=document.getElementById('c');if(s[0]<40||s[1]<40||s[0]>c.clientWidth-40||s[1]>c.clientHeight-40)continue;o.push([r,s])}o.sort((a,b)=>a[1][0]-b[1][0]);window.SP=[o[0],o[o.length>>1],o[o.length-1]];return SP})()`;
const touchSteps = (label) => [...setup, aimTouch, { run: spots, id: 'spots', wait: 0 },
  ...[0, 1, 2].flatMap((k) => [{ run: `window.P=SP[${k}][1];dev.askOff()`, wait: 30 }, q(label, `(async()=>({...await ${finger('tap')},want:SP[${k}][0],P}))()`, (v) => ({ ok: v && v.row === v.want, want: v && `row ${v.want}, touched at ${v.P.map(Math.round)}`, got: `${ids(v)}, row ${v && v.row}${v && v.upright ? ', the page turned' : ''}` }), { way: `a tap at ${['the left', 'the middle', 'the right'][k]}`, ...(k === 1 ? { name: 'tap' } : {}) }), { run: 'dev.askOff()', wait: 50 }]),
  q(label, finger('slow'), (v) => ({ ok: v && v.kind === 'nothing', want: 'nothing', got: ids(v) }), { way: 'a finger held 0.7 s' }),
  { run: 'dev.look(-135,140,6060,-135,20,5937)', wait: 300 }, q(label, finger('drag'), (v) => ({ ok: v && v.kind === 'nothing' && v.turned > 0.01, want: 'nothing, and the view turns', got: v && `${ids(v)}, turned ${(v.turned * 57.3).toFixed(1)} degrees` }), { way: 'a drag' }),
  { run: 'dev.look(-135,140,6060,-135,20,5937)', wait: 300 }, q(label, finger('two'), (v) => ({ ok: v && v.kind === 'nothing', want: 'nothing', got: ids(v) }), { way: 'a second finger down' })];
const touch = { args: ['--device', '844x390'], steps: touchSteps('Touch') };
const upright = { args: ['--device', '390x844'], steps: touchSteps('A phone held upright') };

// ---- the one function, and the list's Go to every place, in Inferred and in Found
const placed = (lat, lon, dir) => `(()=>{const r=dev.place(${lat},${lon},${dir}),s=dev.state(),z=(36.405-${lat})*110966,x=(${lon}-25.405)*89706;return{returned:r,place:s.place,x:+s.x.toFixed(1),y:+s.y.toFixed(2),z:+s.z.toFixed(1),above:+(s.y-dev.hAt(s.x,s.z)).toFixed(2),walk:s.walk,off:+Math.hypot(s.x-x,s.z-z).toFixed(2),building:s.building,ground:+dev.hAt(x,z).toFixed(1)}})()`;
const place = { args: ['--size', '800x450', '--level', 'low'], steps: [...setup, { run: 'dev.at(0)', wait: 200 },
  q('dev.place', placed(36.3517, 25.40345, 90), (v) => ({ ok: v && v.returned === 2 && v.building === 15 && v.off < 1 && Math.abs(v.x + 139) < 1 && Math.abs(v.z - 5914) < 1 && v.walk === 1 && Math.abs(v.place.dir - 90) < 0.1, want: 'x -139, z 5,914, facing 90; on a roof (2), for the point is in Complex Delta, West house (row 15)', got: v }), { way: "the shelter's centre, in Found" }),
  { run: 'dev.at(1)', wait: 200 },
  q('dev.place', placed(36.36, 25.40345, 90), (v) => ({ ok: v && v.returned === 1 && v.off < 1 && v.walk === 1 && Math.abs(v.above - 1.6) < 0.3 && Math.abs(v.place.dir - 90) < 0.1, want: 'on the ground (1) at eye height, facing 90', got: v }), { way: 'on land, north of the town' }),
  q('dev.place', `(()=>{const p=K.mid(${B});return ${placed('(36.405-p[1]/110966)', '(25.405+p[0]/89706)', 200)}})()`, (v) => ({ ok: v && v.returned === 2 && v.above > 2.5 && v.building === B && Math.abs(v.place.dir - 200) < 0.1, want: 'on the roof (2) of row 30, facing 200', got: v }), { way: 'inside Complex Beta, in Inferred' }),
  q('dev.place', placed(36.33, 25.40345, 0), (v) => ({ ok: v && v.returned === 3 && v.y > 1 && v.ground < 0 && v.walk === 0 && v.off < 1, want: 'over the water (3), north', got: v }), { way: 'at sea, south of the town' }),
  q('dev.place', `(()=>{const s=dev.state(),a=[s.x,s.y,s.z,s.yaw],r=[dev.place(35.3387,25.1442,0),dev.place(NaN,25.4,0),dev.place(36.35,25.4,undefined)],t=dev.state();return{returned:r,moved:Math.hypot(t.x-a[0],t.y-a[1],t.z-a[2],t.yaw-a[3])}})()`, (v) => ({ ok: v && v.returned.join() === '0,0,0' && v.moved === 0, want: 'nothing changed (0), three times', got: v }), { way: 'outside the square (Heraklion), and what is no number' })] };
const goAll = (l) => `(()=>{dev.at(${l});dev.askOff();return K.T.K.list.map((p,k)=>{const c=dev.go(k),s=dev.state(),up=K.T.rows,dr=p.r.some((r)=>K.T.shown[r]>0),a=dev.ask(s.x,s.y,s.z,Math.sin(s.yaw),0,-Math.cos(s.yaw)),mine=p.r.includes(a.row)||p.r.includes(s.building);dev.askOff();return{n:p.n,c,drawn:dr,street:p.m===2||!p.d,saw:a.id,far:a.at[3],mine,inside:s.building&&K.T.shown[s.building]>0&&up[s.building*4+3]>dev.hAt(s.x,s.z)+.3?s.building:0,own:p.r.includes(s.building),off:Math.hypot(s.x-p.x,s.z-p.z)}})})()`;
const goSays = (v) => { const bad = (v || []).filter((p) => p.c === 0 || (p.inside && !p.own) || (p.street ? p.off > 8 || p.far < 3 : p.drawn && !p.mine)); return { ok: v && v.length === 42 && !bad.length, want: '42 places: a drawn building is met by the level line of view; a street or square is stood in with 3 m or more to look down', got: v ? `${v.length - bad.length} of ${v.length}` + (v.map((p) => `\n         ${bad.includes(p) ? 'DIFF' : 'ok  '} ${p.n}: ${p.street ? `stood in, ${p.off.toFixed(1)} m from its middle, open for ${p.far.toFixed(1)} m` : p.drawn ? `met ${p.saw} at ${p.far.toFixed(1)} m` : 'not drawn; faced'}`).join('')) : 'nothing' }; };
const list = { args: ['--size', '1280x720', '--nohud'], steps: [...setup, q('Go, to every place of the list', goAll(1), goSays, { way: 'in Inferred' }), q('Go, to every place of the list', goAll(0), goSays, { way: 'in Found' }), { run: 'dev.at(1)', wait: 100 },
  ...[2, 9, 14, 17, 18, 29].map((k) => ({ run: `dev.go(${k})`, wait: 700, name: 'go' + k }))] };

export const groups = { found, desk, diag, touch, upright, place, list };
for (const k in groups) groups[k].steps = groups[k].steps.map(own);
