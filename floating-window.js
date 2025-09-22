if(document.getElementById('floatingTimer')) return; // Prevent duplicates

// Create floating container
const div=document.createElement('div');
div.id='floatingTimer';
div.style.position='fixed';
div.style.top='20px';
div.style.left='20px';
div.style.backgroundColor='#444';
div.style.padding='20px';
div.style.borderRadius='10px';
div.style.boxShadow='0 4px 8px rgba(0,0,0,0.5)';
div.style.zIndex='99999';
div.style.cursor='move';
div.style.userSelect='none';
div.style.display='flex';
div.style.flexDirection='column';
div.style.alignItems='center';
div.innerHTML=`
    <button id="closeBtn">X</button>
    <div id="timer" style="font-size:48px;margin-bottom:20px;">00:00:00</div>
    <div style="display:flex;gap:10px;margin-bottom:5px;">
        <button id="fractalDownsideBtn" style="background:green;color:white;">Fractal Downside</button>
        <button id="fractalUpsideBtn" style="background:red;color:white;">Fractal Upside</button>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:5px;">
        <button id="aboveMABtn" style="background:green;color:white;">Above MA</button>
        <button id="belowMABtn" style="background:red;color:white;">Below MA</button>
    </div>
    <div id="buySignal" style="margin-top:15px;font-size:24px;font-weight:bold;text-align:center;color:yellow;white-space:pre-line;">No Signal</div>
`;
document.body.appendChild(div);

// Real-time clock
function updateTime(){
    const now=new Date();
    const h=String(now.getHours()).padStart(2,'0');
    const m=String(now.getMinutes()).padStart(2,'0');
    const s=String(now.getSeconds()).padStart(2,'0');
    document.getElementById('timer').textContent=`${h}:${m}:${s}`;
}
setInterval(updateTime,1000);
updateTime();

// Close button
document.getElementById('closeBtn').onclick=()=>div.remove();

// Track active buttons
let activeFractal=null, activeMA=null;
const updateSignal=()=>{
    const signal=document.getElementById('buySignal');
    if(activeFractal==='downside'&&activeMA==='above'){signal.innerHTML='Buy Signal'; signal.style.color='green';}
    else if(activeFractal==='upside'&&activeMA==='below'){signal.innerHTML='Sell Signal'; signal.style.color='red';}
    else if((activeFractal==='downside'&&activeMA==='below')||(activeFractal==='upside'&&activeMA==='above')){
        signal.innerHTML='No opportunity,\nWait for Next signal';
        signal.style.color='yellow';
    }
    else{signal.innerHTML='No Signal'; signal.style.color='yellow';}
};

// Button references
const fDown=document.getElementById('fractalDownsideBtn');
const fUp=document.getElementById('fractalUpsideBtn');
const aMA=document.getElementById('aboveMABtn');
const bMA=document.getElementById('belowMABtn');

// Button click events
fDown.onclick=()=>{activeFractal='downside'; fDown.style.boxShadow='0 0 10px 2px rgba(0,255,0,0.7)'; fUp.style.boxShadow='none'; updateSignal();}
fUp.onclick=()=>{activeFractal='upside'; fUp.style.boxShadow='0 0 10px 2px rgba(255,0,0,0.7)'; fDown.style.boxShadow='none'; updateSignal();}
aMA.onclick=()=>{activeMA='above'; aMA.style.boxShadow='0 0 10px 2px rgba(0,255,0,0.7)'; bMA.style.boxShadow='none'; updateSignal();}
bMA.onclick=()=>{activeMA='below'; bMA.style.boxShadow='0 0 10px 2px rgba(255,0,0,0.7)'; aMA.style.boxShadow='none'; updateSignal();}

// Clear effects every 5 minutes
setInterval(()=>{
    fDown.style.boxShadow=''; fUp.style.boxShadow=''; aMA.style.boxShadow=''; bMA.style.boxShadow='';
    activeFractal=null; activeMA=null;
    updateSignal();
},300000);

// Make window draggable
let isDragging=false, offsetX, offsetY;
div.addEventListener('mousedown',e=>{isDragging=true; offsetX=e.clientX-div.getBoundingClientRect().left; offsetY=e.clientY-div.getBoundingClientRect().top; div.style.cursor='grabbing';});
document.addEventListener('mousemove',e=>{if(isDragging){div.style.left=`${e.clientX-offsetX}px`; div.style.top=`${e.clientY-offsetY}px`; }});
document.addEventListener('mouseup',()=>{isDragging=false; div.style.cursor='move';});
