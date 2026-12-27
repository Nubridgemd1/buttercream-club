/* Shared hand-piped cupcake SVG — used by the shop and the admin console */
window.BC_SPRINKLES = ['#FF4F87','#49C6A2','#FFC24B','#8A6BE6','#4FB2F0','#F0344B'];
window.bcCupcake = function(f){
  var S = window.BC_SPRINKLES;
  var sprinkles = '';
  if(f.topType==='sprinkles'){
    var pts=[[44,52],[60,46],[76,54],[52,62],[68,60],[60,70],[40,64],[80,66]];
    for(var i=0;i<pts.length;i++){
      var c=S[i%S.length], rot=(i*53)%180-90;
      sprinkles+='<rect x="'+(pts[i][0]-4)+'" y="'+(pts[i][1]-1.6)+'" width="8" height="3.2" rx="1.6" fill="'+c+'" transform="rotate('+rot+' '+pts[i][0]+' '+pts[i][1]+')"/>';
    }
  }
  var topper='';
  if(f.topType==='cherry'){
    topper='<path d="M60 40 q4 -9 10 -10" stroke="#8a4a26" stroke-width="2.2" fill="none" stroke-linecap="round"/>'+
           '<circle cx="60" cy="41" r="7.5" fill="'+f.top+'"/><circle cx="57" cy="38.5" r="2.3" fill="#fff" opacity=".55"/>';
  } else if(f.topType==='drizzle'){
    topper='<path d="M38 60 q6 10 10 2 q5 11 11 1 q6 11 12 1 q5 9 10 2" stroke="'+f.top+'" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".85"/>';
  }
  return '<svg viewBox="0 0 120 142" role="img" aria-label="'+(f.name||'cupcake')+'">'+
    '<path d="M30 82 L90 82 L83 132 Q82.4 136 78 136 L42 136 Q37.6 136 37 132 Z" fill="'+f.liner+'"/>'+
    '<g stroke="'+f.linerDk+'" stroke-width="3.4" opacity=".55" stroke-linecap="round">'+
      '<line x1="44" y1="86" x2="42" y2="132"/><line x1="54" y1="86" x2="53" y2="133"/>'+
      '<line x1="66" y1="86" x2="67" y2="133"/><line x1="76" y1="86" x2="78" y2="132"/></g>'+
    '<path d="M30 82 L90 82 L88 90 L32 90 Z" fill="#fff" opacity=".18"/>'+
    '<ellipse cx="60" cy="82" rx="31" ry="8" fill="'+f.frostDark+'"/>'+
    '<g fill="'+f.frost+'"><circle cx="35" cy="70" r="16"/><circle cx="85" cy="70" r="16"/>'+
      '<circle cx="60" cy="74" r="19"/><circle cx="48" cy="57" r="15"/><circle cx="73" cy="57" r="15"/><circle cx="61" cy="47" r="13"/></g>'+
    '<g fill="'+f.frostDark+'" opacity=".30"><circle cx="84" cy="74" r="12"/><circle cx="62" cy="79" r="13"/></g>'+
    '<circle cx="49" cy="55" r="5.5" fill="#fff" opacity=".45"/>'+ sprinkles + topper +'</svg>';
};
