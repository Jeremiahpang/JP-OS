// JP.OS mini arcade — isolated from the desktop script so one app error cannot stop game setup.
// Mini arcade: Snake, Minesweeper and 2048. Scores are kept locally.
const safeStore={get(k){try{return Number(localStorage.getItem(k))||0}catch(e){return 0}},set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}};

// Snake
(()=>{
 const canvas=document.getElementById('snakeCanvas');if(!canvas)return;
 const c=canvas.getContext('2d'),size=16,unit=20;let snake,dir,next,food,score,running=false,loop=null;
 const bestKey='jposSnakeBest';if(!localStorage.getItem(bestKey)&&localStorage.getItem('tataSnakeBest'))safeStore.set(bestKey,localStorage.getItem('tataSnakeBest'));document.getElementById('snakeBest').textContent=safeStore.get(bestKey);
 function placeFood(){do{food={x:Math.floor(Math.random()*size),y:Math.floor(Math.random()*size)}}while(snake.some(p=>p.x===food.x&&p.y===food.y))}
 function draw(){c.fillStyle='#101321';c.fillRect(0,0,320,320);c.strokeStyle='#ffffff0b';for(let i=0;i<=size;i++){c.beginPath();c.moveTo(i*unit,0);c.lineTo(i*unit,320);c.moveTo(0,i*unit);c.lineTo(320,i*unit);c.stroke()}c.fillStyle='#ff5dca';c.fillRect(food.x*unit+4,food.y*unit+4,12,12);snake.forEach((p,i)=>{c.fillStyle=i?'#62f5d0':'#fff08a';c.fillRect(p.x*unit+2,p.y*unit+2,16,16)})}
 function finish(){running=false;clearInterval(loop);document.getElementById('snakeStatus').textContent='GAME OVER · Press restart';if(score>safeStore.get(bestKey)){safeStore.set(bestKey,score);document.getElementById('snakeBest').textContent=score}}
 function tick(){dir=next;const h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};if(h.x<0||h.y<0||h.x>=size||h.y>=size||snake.some(p=>p.x===h.x&&p.y===h.y)){finish();return}snake.unshift(h);if(h.x===food.x&&h.y===food.y){score+=10;document.getElementById('snakeScore').textContent=score;placeFood()}else snake.pop();draw()}
 function start(){clearInterval(loop);snake=[{x:8,y:8},{x:7,y:8},{x:6,y:8}];dir=next={x:1,y:0};score=0;running=true;document.getElementById('snakeScore').textContent='0';document.getElementById('snakeStatus').textContent='Game on!';placeFood();draw();loop=setInterval(tick,125)}
 document.getElementById('snakeStart').addEventListener('click',start);
 document.addEventListener('keydown',e=>{if(!running||!document.getElementById('snakeWin').matches(':not([style*="display: none"])'))return;const m={ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0}};const d=m[e.key];if(d&&!(d.x===-dir.x&&d.y===-dir.y)){next=d;if(e.key.startsWith('Arrow'))e.preventDefault()}});
 // Keep Snake idle until the user presses START. Calling draw() here would
 // access an uninitialised snake/food and abort this entire file before the
 // Minesweeper and 2048 initialisers run.
 c.fillStyle='#101321';c.fillRect(0,0,320,320);
 c.fillStyle='#ffffff88';c.font='12px monospace';c.textAlign='center';
 c.fillText('PRESS START TO PLAY',160,164);
})();

// Minesweeper: mouse, touch and explicit flag mode.
(()=>{
 const host=document.getElementById('mineBoard');if(!host)return;const N=9,M=10;let cells=[],ended=false,flags=0,revealed=0,flagMode=false,firstMove=true;
 const status=document.getElementById('mineStatus'),count=document.getElementById('mineCount'),progress=document.getElementById('mineProgress'),flagBtn=document.getElementById('mineFlagMode');
 function update(){count.textContent=M-flags;progress.textContent=`${revealed} / ${N*N-M} SAFE`;flagBtn.textContent=`⚑ FLAG MODE: ${flagMode?'ON':'OFF'}`;flagBtn.setAttribute('aria-pressed',String(flagMode));}
 function buildNumbers(){cells.forEach((cell,i)=>{if(cell.mine)return;const x=i%N,y=Math.floor(i/N);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<N&&yy>=0&&yy<N&&cells[yy*N+xx].mine)cell.n++}})}
 function newGame(){cells=Array.from({length:N*N},()=>({mine:false,n:0,open:false,flag:false}));ended=false;flags=0;revealed=0;firstMove=true;flagMode=false;let placed=0;while(placed<M){const i=Math.floor(Math.random()*cells.length);if(!cells[i].mine){cells[i].mine=true;placed++}}buildNumbers();status.textContent='Find all safe tiles.';update();render()}
 function render(){host.innerHTML='';cells.forEach((cell,i)=>{const b=document.createElement('button');b.type='button';b.className='mine-cell'+(cell.open?' revealed':'');b.dataset.index=i;b.setAttribute('aria-label',cell.open?(cell.mine?'Mine':cell.n?`${cell.n} nearby mines`:'Empty'):(cell.flag?'Flagged tile':'Hidden tile'));b.textContent=cell.flag?'⚑':cell.open?(cell.mine?'✹':(cell.n||'')):'';if(cell.open&&cell.n)b.dataset.n=cell.n;if(cell.mine&&ended&&cell.open)b.classList.add('mine-hit');b.disabled=cell.open||ended;host.append(b)})}
 function relocateFirstMine(i){if(!cells[i].mine)return;cells[i].mine=false;let target=cells.findIndex((c,j)=>!c.mine&&j!==i);if(target>=0)cells[target].mine=true;cells.forEach(c=>c.n=0);buildNumbers()}
 function openCell(i){const cell=cells[i];if(!cell||cell.open||cell.flag||ended)return;cell.open=true;revealed++;if(cell.n===0&&!cell.mine){const x=i%N,y=Math.floor(i/N);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<N&&yy>=0&&yy<N)openCell(yy*N+xx)}}}
 function act(i,asFlag=false){if(ended)return;const cell=cells[i];if(!cell||cell.open)return;if(asFlag||flagMode){if(cell.flag){cell.flag=false;flags--}else if(flags<M){cell.flag=true;flags++}update();render();return}if(firstMove){relocateFirstMine(i);firstMove=false}if(cell.mine){cell.open=true;ended=true;cells.forEach(c=>{if(c.mine)c.open=true});status.textContent='BOOM! Try another field.';render();return}openCell(i);if(revealed===N*N-M){ended=true;status.textContent='FIELD CLEARED! ✦'}update();render()}
 host.addEventListener('click',e=>{const b=e.target.closest('.mine-cell');if(b)act(Number(b.dataset.index))});host.addEventListener('contextmenu',e=>{const b=e.target.closest('.mine-cell');if(!b)return;e.preventDefault();act(Number(b.dataset.index),true)});
 flagBtn.addEventListener('click',()=>{flagMode=!flagMode;update()});document.getElementById('mineRestart').addEventListener('click',newGame);newGame();
})();

// 2048: keyboard, WASD, touch swipe and visible direction buttons.
(()=>{
 const host=document.getElementById('tileBoard');if(!host)return;let board,score=0,won=false,over=false;const key='jpos2048Best',win=document.getElementById('2048Win');if(!localStorage.getItem(key)&&localStorage.getItem('tata2048Best'))safeStore.set(key,localStorage.getItem('tata2048Best'));document.getElementById('tileBest').textContent=safeStore.get(key);
 function spawn(){const empty=[];board.forEach((r,y)=>r.forEach((v,x)=>{if(!v)empty.push([y,x])}));if(empty.length){const [y,x]=empty[Math.floor(Math.random()*empty.length)];board[y][x]=Math.random()<.9?2:4}}
 function start(){board=Array.from({length:4},()=>[0,0,0,0]);score=0;won=false;over=false;spawn();spawn();document.getElementById('tileScore').textContent='0';document.getElementById('tileStatus').textContent='Reach 2048!';render()}
 function render(){host.innerHTML='';board.flat().forEach(v=>{const cell=document.createElement('div');cell.className='tile-cell'+(v?' v'+Math.min(v,2048):'');cell.textContent=v||'';cell.setAttribute('aria-label',v?String(v):'Empty');host.append(cell)})}
 function canMove(){for(let y=0;y<4;y++)for(let x=0;x<4;x++){if(!board[y][x])return true;if(x<3&&board[y][x]===board[y][x+1])return true;if(y<3&&board[y][x]===board[y+1][x])return true}return false}
 function move(dir){if(!board||over)return;const before=board.map(r=>r.join(',')).join('|');for(let i=0;i<4;i++){let line=dir==='left'||dir==='right'?board[i].slice():board.map(r=>r[i]);if(dir==='right'||dir==='down')line.reverse();line=line.filter(Boolean);for(let j=0;j<line.length-1;j++){if(line[j]===line[j+1]){line[j]*=2;score+=line[j];line.splice(j+1,1)}}while(line.length<4)line.push(0);if(dir==='right'||dir==='down')line.reverse();if(dir==='left'||dir==='right')board[i]=line;else line.forEach((v,y)=>board[y][i]=v)}const after=board.map(r=>r.join(',')).join('|');if(before!==after){spawn();document.getElementById('tileScore').textContent=score;if(score>safeStore.get(key)){safeStore.set(key,score);document.getElementById('tileBest').textContent=score}if(!won&&board.flat().includes(2048)){won=true;document.getElementById('tileStatus').textContent='YOU MADE 2048! ✦'}if(!canMove()){over=true;document.getElementById('tileStatus').textContent='NO MORE MOVES · NEW GAME'}render()}}
 const keyMap={ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down'};
 document.addEventListener('keydown',e=>{const active=win&&!win.classList.contains('minimized')&&getComputedStyle(win).display!=='none';if(!active||!keyMap[e.key])return;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;e.preventDefault();move(keyMap[e.key])});
 document.querySelectorAll('[data-tile-move]').forEach(b=>b.addEventListener('click',()=>move(b.dataset.tileMove)));
 let touchX=0,touchY=0;host.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});host.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;move(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))},{passive:true});
 document.getElementById('tileRestart').addEventListener('click',start);start();
})();

