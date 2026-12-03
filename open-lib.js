// Shared helpers for open mic / open decks / jam nights (data/open.json).
// Used by the guide (index.html) and the Gig Crew board (crew/index.html).
(function(){
  var DAYN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var KIND={mic:['🎤','Open mic'],decks:['🎧','Open decks'],jam:['🎸','Jam']};
  function dOf(s){return new Date(s+'T12:00:00')}
  function ymd(d){var z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)}
  function next(n,count,maxDays){count=count||3;maxDays=maxDays||120;var out=[],t=new Date();t.setHours(0,0,0,0);var r=n.rule||{};
    if(Array.isArray(n.dates))return n.dates.filter(function(x){return /^\d{4}-\d\d-\d\d$/.test(x)&&dOf(x)>=t}).sort().slice(0,count);
    for(var i=0;i<maxDays&&out.length<count;i++){var d=new Date(t);d.setDate(t.getDate()+i);if(d.getDay()!==r.day)continue;
      if(r.type==='weekly')out.push(ymd(d));
      else if(r.type==='nth'){if(Math.ceil(d.getDate()/7)===r.n)out.push(ymd(d))}
      else if(r.type==='last'){var x=new Date(d);x.setDate(d.getDate()+7);if(x.getMonth()!==d.getMonth())out.push(ymd(d))}
      else if(r.type==='fortnightly'&&r.anchor){var diff=Math.round((dOf(ymd(d))-dOf(r.anchor))/864e5);if(diff%14===0)out.push(ymd(d))}}
    return out}
  function ord(n){return ['','1st','2nd','3rd','4th','5th'][n]||n+'th'}
  function when(n){var r=n.rule||{};if(Array.isArray(n.dates))return 'One-off';
    return r.type==='weekly'?'Every '+DAYN[r.day]:r.type==='nth'?ord(r.n)+' '+DAYN[r.day]+' of the month':r.type==='last'?'Last '+DAYN[r.day]+' of the month':r.type==='fortnightly'?'Every other '+DAYN[r.day]:''}
  function label(n){return (KIND[n.kind]||KIND.mic)[1]}
  // A dated occurrence shaped like a gig, so crews can post it.
  function toGig(n,d){return {id:'open-'+n.id+'-'+d,date:d,time:n.time||'',artist:(n.name||label(n)).slice(0,120),venue:String(n.venue||'').slice(0,80),
    genre:n.kind==='decks'?'electronic':'folk',url:n.url||'',source:n.source||'',note:label(n)+' · '+when(n),open:true,kind:n.kind}}
  function gigs(list,days){var out=[];(list||[]).forEach(function(n){next(n,12,days||70).forEach(function(d){out.push(toGig(n,d))})});return out}
  window.OpenLib={next:next,when:when,label:label,toGig:toGig,gigs:gigs,KIND:KIND,ymd:ymd};
})();
