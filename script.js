/* 
Purpose: Contains all calculator logic.

What it does:
 - Performs calculations.
 - Handles scientific functions (`sin`, `cos`, `tan`, `sqrt`, `log`).
 - Manages memory operations (M+, M-, MR, MC).
 - Switches between Degree and Radian modes.
 - Saves calculation history in Local Storage.
 - Copies results to clipboard.
 - Exports history to a text file.
 - Handles keyboard shortcuts.

Think of it as: The brain of the application.
*/
let memory=0,isDegree=true,sound=true;
const d=document.getElementById('display'),h=document.getElementById('history');
function append(v){d.value+=v}
function clearDisplay(){d.value=''}
function backspace(){d.value=d.value.slice(0,-1)}
function toggleTheme(){document.body.classList.toggle('light')}
function toggleSound(){sound=!sound}
function memoryAdd(){memory+=Number(d.value||0)}
function memorySub(){memory-=Number(d.value||0)}
function memoryRecall(){d.value+=memory}
function memoryClear(){memory=0}
function toggleAngle(){isDegree=!isDegree;alert(isDegree?'Degree':'Radian')}
function fact(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r}
function prep(x){
x=x.replace(/(\d+)!/g,(m,n)=>fact(+n));
x=x.replace(/\^/g,'**');
x=x.replace(/pi/g,Math.PI);
x=x.replace(/\be\b/g,Math.E);
x=x.replace(/sqrt\(/g,'Math.sqrt(');
x=x.replace(/log\(/g,'Math.log10(');
x=x.replace(/sin\(([^)]+)\)/g,(m,a)=>`Math.sin((${a})${isDegree?'*Math.PI/180':''})`);
x=x.replace(/cos\(([^)]+)\)/g,(m,a)=>`Math.cos((${a})${isDegree?'*Math.PI/180':''})`);
x=x.replace(/tan\(([^)]+)\)/g,(m,a)=>`Math.tan((${a})${isDegree?'*Math.PI/180':''})`);
return x;
}
function calculate(){try{let r=eval(prep(d.value));save(d.value+' = '+r);d.value=r}catch{d.value='Error'}}
function save(t){let a=JSON.parse(localStorage.getItem('hist')||'[]');a.unshift(t);localStorage.setItem('hist',JSON.stringify(a));load()}
function load(){let a=JSON.parse(localStorage.getItem('hist')||'[]');h.innerHTML=a.map(v=>'<div>'+v+'</div>').join('')}
function clearHistory(){localStorage.removeItem('hist');load()}
function copyResult(){navigator.clipboard.writeText(d.value)}
function exportHistory(){let txt=(JSON.parse(localStorage.getItem('hist')||'[]')).join('\n');let b=new Blob([txt]);let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='history.txt';a.click()}
document.addEventListener('keydown',e=>{if('0123456789+-*/().'.includes(e.key))append(e.key);if(e.key==='Enter')calculate()})
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js')}
load();
