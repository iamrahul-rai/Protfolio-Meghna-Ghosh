(function(){var host=document.getElementById('map-host');if(!host)return;var det=document.getElementById('detail'),list=document.getElementById('rolelist');
var api=WBRender(host,{onSelect:function(r){det.innerHTML='<div class="tag'+(r.study?' study':'')+'">'+r.sector+'</div><h3>'+r.org+'</h3><div class="meta">'+r.title+'</div><div class="meta2">'+r.dist+' \u00b7 '+r.sub+' \u00b7 '+r.when+(r.now?' <span class="badge">Current</span>':'')+'</div><p>'+r.short+'</p>';
 [].forEach.call(list.children,function(li){li.classList.toggle('on',+li.dataset.id===r.id)});
 [].forEach.call(document.querySelectorAll('.dchip'),function(c){c.classList.toggle('on',c.dataset.d===r.dist)})}});
ROLES.forEach(function(r){var li=document.createElement('li');li.dataset.id=r.id;li.innerHTML='<b>'+r.id+'</b><span>'+r.org+'<small>'+r.dist+' \u00b7 '+r.when+'</small></span>';li.tabIndex=0;li.onclick=function(){api.select(r.id)};li.onkeydown=function(e){if(e.key==='Enter')api.select(r.id)};list.appendChild(li)});
[].forEach.call(document.querySelectorAll('.dchip'),function(c){c.onclick=function(){var r=ROLES.filter(function(x){return x.dist===c.dataset.d})[0];if(r)api.select(r.id)}});
api.select(1);})();