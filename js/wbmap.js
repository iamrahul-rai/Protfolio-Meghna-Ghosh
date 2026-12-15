/* Shared map + roles data. Needs js/wbdata.js (window.WBMAP). */
window.ROLES=[
 {id:1,pt:'murshidabad',dist:'Murshidabad',org:'SPW India Project Trust',sub:'Supported by UNICEF West Bengal',title:'Programme Executive, Life Skills & Career Guidance',when:'Jan 2026 – Present',now:true,sector:'Education',short:'Working with schools, nodal teachers and education officials on life skills and career guidance.'},
 {id:2,pt:'memari',dist:'Purba Bardhaman',org:'WaterAid India',sub:'Memari-I Block',title:'Community Facilitator',when:'Jan 2025 – Jul 2025',sector:'WASH',short:'Community-led water security and hygiene programmes with VWSCs, SHGs, schools and Anganwadi Centres.'},
 {id:3,pt:'kultali',dist:'South 24 Parganas',org:'Pragya',sub:'Kultali, Sundarbans',title:'Assistant Project Officer (Consultant)',when:'May 2023 – May 2024',sector:'Women’s livelihoods',short:'Women’s microfinance and entrepreneurship, sustainable agriculture and disaster preparedness.'},
 {id:4,pt:'baruipur',dist:'South 24 Parganas',org:'Durbar Mahila Samanwaya Committee',sub:'Baruipur',title:'Hostel Warden',when:'Sep 2022 – Apr 2023',sector:'Child protection',short:'Administration and care for vulnerable children, staff coordination and child counselling.'},
 {id:5,pt:'paschim',dist:'Paschim Bardhaman',org:'AIDENT',sub:'Paschim Bardhaman',title:'Social Mobilisation Coordinator',when:'Feb 2022 – Apr 2022',sector:'Public health',short:'Health camps and awareness on Lymphatic Filariasis, with block-level advocacy.'},
 {id:6,pt:'adra',dist:'Purulia',org:'Aruonoday Sishu Niketan',sub:'Adra',title:'Educational Counsellor (Part-time)',when:'Jun 2020 – Dec 2021',sector:'Education & wellbeing',short:'Supported children’s educational and emotional well-being; liaised with schools.'},
 {id:7,pt:'bankura',dist:'Bankura',org:'Bankura University',sub:'MSW & rural field work',title:'Where the groundwork began',when:'2018 – 2020',sector:'Study',study:true,short:'Master of Social Work, a year of rural field work in Bikna village and an NGO internship in Bankura.'}
];
(function(){
 var NS='http://www.w3.org/2000/svg',WORK=['Murshidabad','Purba Bardhaman','South 24 Parganas','Paschim Bardhaman','Purulia','Bankura'];
 var LBL={'Murshidabad':[-6,-34,'end'],'Purba Bardhaman':[34,6,'start'],'South 24 Parganas':[40,-18,'start'],'Paschim Bardhaman':[-18,-20,'end'],'Purulia':[-40,10,'end'],'Bankura':[-14,26,'end']};
 function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
 window.WBRender=function(host,opt){
  opt=opt||{};var M=window.WBMAP,svg=el('svg',{viewBox:'0 0 '+M.w+' '+M.h,class:'wbmap',role:'img','aria-label':'Map of West Bengal showing the districts where Meghna has worked'});
  var g=el('g',{});svg.appendChild(g);var byName={};
  M.districts.forEach(function(d){var p=el('path',{d:d.d,class:'d'+(WORK.indexOf(d.n)>-1?' work':'')});var t=el('title',{});t.textContent=d.n;p.appendChild(t);g.appendChild(p);byName[d.n]=p});
  var k=M.pts.kolkata;svg.appendChild(el('circle',{cx:k[0],cy:k[1],r:2.5,fill:'#8a8272'}));var kt=el('text',{x:k[0]+6,y:k[1]+3,class:'kol'});kt.textContent='Kolkata';svg.appendChild(kt);
  var shown={};
  ROLES.forEach(function(r){if(shown[r.dist])return;shown[r.dist]=1;var l=LBL[r.dist],pt=M.pts[r.pt];if(!l)return;var t=el('text',{x:pt[0]+l[0],y:pt[1]+l[1],class:'dl','text-anchor':l[2]});t.textContent=r.dist;svg.appendChild(t)});
  var marks={};
  ROLES.forEach(function(r){var pt=M.pts[r.pt],m=el('g',{class:'mk'+(r.study?' study':''),tabindex:0,role:'button','aria-label':r.org+', '+r.dist});
   if(r.now)m.appendChild(el('circle',{cx:pt[0],cy:pt[1],r:10,class:'pulse'}));
   m.appendChild(el('circle',{cx:pt[0],cy:pt[1],r:9,class:'c'}));var t=el('text',{x:pt[0],y:pt[1]});t.textContent=r.id;m.appendChild(t);
   var tt=el('title',{});tt.textContent=r.org+' — '+r.dist;m.appendChild(tt);
   function go(){api.select(r.id,true)}m.addEventListener('click',go);m.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
   svg.appendChild(m);marks[r.id]=m});
  host.appendChild(svg);
  var api={select:function(id,fromUser){Object.keys(marks).forEach(function(k){marks[k].classList.toggle('on',+k===id)});
    Object.keys(byName).forEach(function(n){byName[n].classList.remove('hot')});
    var r=ROLES.filter(function(x){return x.id===id})[0];if(r&&byName[r.dist])byName[r.dist].classList.add('hot');
    if(opt.onSelect)opt.onSelect(r,fromUser)}};
  return api;
 };
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.reveal').forEach(function(n){io.observe(n)})});
})();
