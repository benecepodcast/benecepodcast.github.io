(function(){
var q=document.getElementById('q'),cards=[].slice.call(document.querySelectorAll('.ep')),pills=[].slice.call(document.querySelectorAll('.pill')),
more=document.getElementById('more'),none=document.getElementById('none'),title=document.getElementById('list-title'),topic='',all=q.dataset.all==='1',idx=null,loading=false,LIMIT=8;
var map={'ı':'i','İ':'i','I':'i','ş':'s','Ş':'s','ğ':'g','Ğ':'g','ü':'u','Ü':'u','ö':'o','Ö':'o','ç':'c','Ç':'c','â':'a','Â':'a','î':'i','û':'u','é':'e','’':"'"};
function norm(s){var o='';for(var i=0;i<s.length;i++){var c=s[i];o+=map[c]||(c.toLowerCase().length===1?c.toLowerCase():c)}return o}
cards.forEach(function(c){c.key=norm(c.querySelector('.tx').textContent+' '+c.dataset.k)});
function load(){if(idx||loading)return;loading=true;var x=document.createElement('script');x.src=q.dataset.src;x.onload=function(){var d=window.ARAMA;idx={};Object.keys(d).forEach(function(k){idx[k]={t:d[k],n:norm(d[k])}});draw()};x.onerror=function(){loading=false};document.head.append(x)}
function snippet(c,s){var old=c.querySelector('.snip');if(old)old.remove();if(!s||!idx||!idx[c.id])return false;var e=idx[c.id],p=e.n.indexOf(s);if(p<0)return false;
var a=Math.max(0,p-60),b=Math.min(e.t.length,p+s.length+80);if(a)a=e.t.indexOf(' ',a)+1;if(a>p)a=p;var x=document.createElement('p');x.className='snip';
x.append((a?'… ':'')+e.t.slice(a,p));var m=document.createElement('mark');m.textContent=e.t.slice(p,p+s.length);x.append(m,e.t.slice(p+s.length,b)+' …');c.append(x);return true}
function draw(){var s=norm(q.value.trim());if(s.length<2)s='';var n=0;cards.forEach(function(c){var hit=!topic||c.dataset.t.split('|').indexOf(topic)>=0,sn=snippet(c,s);
if(s&&hit)hit=c.key.indexOf(s)>=0||sn;if(hit)n++;c.hidden=!hit||(!s&&!topic&&!all&&n>LIMIT)});
more.hidden=all||!!s||!!topic;none.hidden=n>0;title.textContent=s||topic?n+' '+q.dataset.ad+' bulundu':(all?title.dataset.all:title.dataset.son)}
q.addEventListener('focus',load);q.addEventListener('input',function(){load();draw()});
pills.forEach(function(p){p.addEventListener('click',function(){topic=p.dataset.t;pills.forEach(function(o){o.setAttribute('aria-pressed',o===p)});draw()})});
more.querySelector('button').addEventListener('click',function(){all=true;draw()});
document.getElementById('araclar').hidden=false;draw();
})();
