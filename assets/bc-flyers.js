/* Buttercream Club — editable HTML flyers (shared by admin + public gallery).
   Each flyer is a 1080x1350 node built from editable text fields, rendered to a
   PNG with html2canvas for download/share. */
window.BC_FLYERS_DEFAULT = [
  {id:'hero',    layout:'photoTop',    photo:'8.jpg', eyebrow:'HAND-PIPED · EST. 2019', h1:'Small cakes,', h2:'big joy.', sub:'Small-batch · baked fresh every morning', cta:'Order online'},
  {id:'lineup',  layout:'lineup',      bg:'#FFEAD7',  eyebrow:'THE LINEUP',            h1:'Eight flavors,', h2:'zero shortcuts.', sub:'Order online · Build a box of six', cta:''},
  {id:'box',     layout:'box',         bg:'#43262A',  eyebrow:'THE SIGNATURE MOVE',     h1:'Build a box', h2:'of six.', sub:'Mix & match any six · order online', cta:'Club price — 10% off a full box'},
  {id:'new',     layout:'photoBottom', bg:'#FFF4E8',  photo:'2.jpg', eyebrow:'NOW PIPING', h1:'Salted Caramel', h2:'Swirl', sub:'Brown-butter cake · flaky salt', cta:'Order yours today'},
  {id:'fresh',   layout:'photoFull',   photo:'5.jpg', eyebrow:'', h1:'Fresh every', h2:'morning.', sub:'Real butter · real vanilla bean', cta:''},
  {id:'gift',    layout:'photoBottom', bg:'#FFEAD7',  photo:'4.jpg', eyebrow:'GIFTING & CATERING', h1:'The sweetest', h2:'little gift.', sub:'Boxes of 6 & 12 · order ahead for events', cta:''},
  {id:'quote',   layout:'quote',       bg:'#FFF4E8',  eyebrow:'', h1:'I came in for one and left with a dozen.', h2:'Respectfully ruined.', sub:'— Mara Q., regular since 2021', cta:''},
  {id:'visit',   layout:'visit',       bg:'#43262A',  photo:'3.jpg', eyebrow:'', h1:'Come say hi.', h2:'', sub:'14 Maple Lane · free sprinkles for kids', cta:''},
  {id:'club',    layout:'club',        bg:'#FF4F87',  eyebrow:'', h1:'Join the Club', h2:'', sub:'A flavor drop + a secret discount, once a month.', cta:'Sign up online'},
  {id:'ahead',   layout:'photoFull',   photo:'7.jpg', eyebrow:'CELEBRATIONS', h1:'Order ahead for', h2:'every celebration.', sub:'Birthdays · weddings · office treats', cta:''}
];
window.BC_FLYER_TITLES = {hero:'Small cakes, big joy',lineup:'Eight flavors',box:'Build a box of six',new:'New flavor',fresh:'Fresh every morning',gift:'The sweetest gift',quote:'Five-star crumb',visit:'Come say hi',club:'Join the Club',ahead:'Order ahead'};

window.bcFlyerCSS = `
.fl{width:1080px;height:1350px;position:relative;overflow:hidden;background:#FFF4E8;color:#43262A;font-family:'Nunito',system-ui,sans-serif;}
.fl *{box-sizing:border-box}
.fl .ph{position:absolute;left:0;width:1080px;object-fit:cover}
.fl .grad{position:absolute;inset:0}
.fl .brand{position:absolute;left:0;right:0;display:flex;align-items:center;justify-content:center;gap:16px}
.fl .brand .mk{width:56px;height:56px;border-radius:50%;background:#FF4F87;position:relative;flex:none}
.fl .brand .mk:before{content:'';position:absolute;left:14px;right:14px;top:30px;height:7px;border-bottom:3.2px solid #fff;border-radius:0 0 40px 40px}
.fl .brand .mk:after{content:'';position:absolute;left:25px;top:14px;width:6px;height:6px;border-radius:50%;background:#fff}
.fl .brand .bt{text-align:left}
.fl .brand .bt b{font-family:Georgia,serif;font-size:32px;display:block;line-height:1}
.fl .brand .bt span{font-family:'Nunito';font-size:14px;letter-spacing:5px;opacity:.7}
.fl .mid{position:absolute;left:70px;right:70px;text-align:center}
.fl .eyebrow{font-family:'Nunito';font-weight:800;letter-spacing:8px;font-size:25px;margin-bottom:18px}
.fl h1{font-family:Georgia,serif;font-weight:bold;line-height:1.04;margin:0;font-size:90px}
.fl h1.sm{font-size:64px}
.fl .accent{color:#FF4F87}
.fl .sub{font-family:'Nunito';font-weight:700;font-size:30px;margin-top:22px}
.fl .pill{display:inline-block;font-family:'Nunito';font-weight:800;font-size:34px;color:#fff;background:#FF4F87;border-radius:60px;padding:20px 44px;margin-top:30px}
.fl .foot{position:absolute;left:0;right:0;bottom:48px;text-align:center}
.fl .foot .u{font-family:'Nunito';font-weight:800;font-size:25px;letter-spacing:1px}
.fl .foot .a{font-family:'Nunito';font-size:20px;letter-spacing:2px;opacity:.75;margin-top:7px}
.fl .cuprow{display:flex;justify-content:center;gap:26px}
.fl .cuprow svg{height:230px;width:auto}
.fl .cupbox{border:2px solid #C8A24B;border-radius:26px;background:rgba(255,255,255,.06);padding:26px 20px;display:flex;flex-direction:column;gap:24px}
.fl .line{height:2px;background:#C8A24B}
`;

(function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});}
  function brand(top,color){ color=color||'#43262A';
    return '<div class="brand" style="top:'+top+'px"><div class="mk"></div><div class="bt" style="color:'+color+'"><b>Buttercream Club</b><span>HAND-PIPED CUPCAKES</span></div></div>';
  }
  function footer(S,color){ color=color||'#8A6A62';
    var site=(S&&S.shopName?S.shopName.toLowerCase().replace(/[^a-z]/g,''):'buttercreamclub')+'.com';
    var addr=((S&&S.address)?S.address.split(',')[0]:'14 Maple Lane')+' · '+((S&&S.phone)||'(555) 283-2253');
    return '<div class="foot" style="color:'+color+'"><div class="u">'+esc(site)+'</div><div class="a">'+esc(addr.toUpperCase())+'</div></div>';
  }
  function cuprow(flavors,idxs){ var c=window.bcCupcake; return '<div class="cuprow">'+idxs.map(function(i){return flavors[i]?c(flavors[i]):'';}).join('')+'</div>'; }

  window.bcFlyerHTML = function(f, S, flavors){
    flavors = flavors || (window.BC_DEFAULTS?window.BC_DEFAULTS.flavors:[]);
    var eb = f.eyebrow?'<div class="eyebrow">'+esc(f.eyebrow)+'</div>':'';
    var photo = f.photo?'<img class="ph" crossorigin="anonymous" src="'+(window.BC_FLYER_BASE||'')+'assets/reel/'+f.photo+'">':'';
    switch(f.layout){
      case 'photoTop':
        return '<img class="ph" crossorigin="anonymous" style="top:0;height:772px" src="'+(window.BC_FLYER_BASE||'')+'assets/reel/'+f.photo+'">'+
          '<div style="position:absolute;top:760px;left:0;right:0;bottom:0;background:#FFF4E8"></div>'+
          '<div class="line" style="position:absolute;top:760px;left:0;right:0;height:8px;background:#C8A24B"></div>'+
          brand(836)+
          '<div class="mid" style="top:952px">'+eb+'<h1 style="font-size:78px">'+esc(f.h1)+'</h1><h1 class="accent" style="font-size:78px">'+esc(f.h2)+'</h1>'+(f.sub?'<div class="sub">'+esc(f.sub)+'</div>':'')+'</div>'+
          footer(S);
      case 'photoFull':
        return photo.replace('class="ph"','class="ph" style="top:0;height:1350px"')+
          '<div class="grad" style="background:linear-gradient(180deg,rgba(26,14,12,.7) 0%,rgba(26,14,12,.12) 42%,rgba(26,14,12,.85) 100%)"></div>'+
          brand(80,'#fff')+
          '<div class="mid" style="bottom:200px;top:auto">'+(f.eyebrow?'<div class="eyebrow" style="color:#C8A24B">'+esc(f.eyebrow)+'</div>':'')+'<h1 style="color:#fff">'+esc(f.h1)+'</h1><h1 style="color:#C8A24B">'+esc(f.h2)+'</h1>'+(f.sub?'<div class="sub" style="color:#f3e4da">'+esc(f.sub)+'</div>':'')+'</div>'+
          footer(S,'#f3e4da');
      case 'photoBottom':
        var dark = f.bg==='#43262A';
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#FFF4E8')+'"></div>'+
          brand(80,dark?'#fff':'#43262A')+
          '<div class="mid" style="top:300px">'+(f.eyebrow?'<div class="eyebrow" style="color:'+(dark?'#C8A24B':'#E23A6E')+'">'+esc(f.eyebrow)+'</div>':'')+'<h1 style="color:'+(dark?'#fff':'#43262A')+'">'+esc(f.h1)+'</h1><h1 class="accent">'+esc(f.h2)+'</h1></div>'+
          '<img class="ph" crossorigin="anonymous" style="top:620px;height:560px;left:70px;width:940px;border-radius:30px" src="'+(window.BC_FLYER_BASE||'')+'assets/reel/'+f.photo+'">'+
          (f.cta?'<div class="mid" style="top:1200px"><span class="pill">'+esc(f.cta)+'</span></div>':(f.sub?'<div class="foot" style="bottom:120px;color:'+(dark?'#d8b9ae':'#8A6A62')+'"><div class="u">'+esc(f.sub)+'</div></div>':''))+
          footer(S,dark?'#d8b9ae':'#8A6A62');
      case 'lineup':
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#FFEAD7')+'"></div>'+brand(80)+
          '<div class="mid" style="top:270px">'+eb+'<h1 class="sm">'+esc(f.h1)+'</h1><h1 class="sm accent">'+esc(f.h2)+'</h1></div>'+
          '<div class="mid" style="top:470px">'+cuprow(flavors,[0,1,2])+'<div style="height:20px"></div>'+cuprow(flavors,[3,4,5])+'<div style="height:20px"></div>'+cuprow(flavors,[6,7])+'</div>'+
          (f.sub?'<div class="foot" style="bottom:120px;color:#43262A"><div class="u" style="font-size:30px">'+esc(f.sub)+'</div></div>':'')+footer(S);
      case 'box':
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#43262A')+'"></div>'+brand(80,'#fff')+
          '<div class="mid" style="top:260px">'+(f.eyebrow?'<div class="eyebrow" style="color:#C8A24B">'+esc(f.eyebrow)+'</div>':'')+'<h1 style="color:#fff">'+esc(f.h1)+'</h1><h1 class="accent">'+esc(f.h2)+'</h1></div>'+
          '<div class="mid" style="top:560px"><div class="cupbox">'+cuprow(flavors,[0,1,2])+cuprow(flavors,[4,5,6])+'</div></div>'+
          (f.cta?'<div class="mid" style="top:1130px"><div style="font-family:Georgia,serif;font-weight:bold;font-size:52px;color:#C8A24B">'+esc(f.cta)+'</div></div>':'')+
          (f.sub?'<div class="foot" style="bottom:120px;color:#e9c8bd"><div class="u" style="font-size:28px">'+esc(f.sub)+'</div></div>':'')+footer(S,'#d8b9ae');
      case 'quote':
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#FFF4E8')+'"></div>'+brand(80)+
          '<div class="mid" style="top:360px"><div style="font-family:Georgia,serif;font-size:150px;color:#C8A24B;line-height:0.5">&#8220;</div></div>'+
          '<div class="mid" style="top:500px"><h1 class="sm" style="font-style:italic">'+esc(f.h1)+'</h1><h1 class="sm accent" style="font-style:italic;margin-top:14px">'+esc(f.h2)+'</h1></div>'+
          '<div class="mid" style="top:860px"><div style="color:#C8A24B;font-size:44px;letter-spacing:6px">&#9733;&#9733;&#9733;&#9733;&#9733;</div>'+(f.sub?'<div class="sub">'+esc(f.sub)+'</div>':'')+'</div>'+
          '<div class="mid" style="top:1060px">'+cuprow(flavors,[4,0,2]).replace('cuprow','cuprow').replace(/height:230px/g,'')+'</div>'+footer(S);
      case 'visit':
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#43262A')+'"></div>'+brand(80,'#fff')+
          '<img class="ph" crossorigin="anonymous" style="top:300px;height:420px;left:90px;width:900px;border-radius:26px" src="'+(window.BC_FLYER_BASE||'')+'assets/reel/'+f.photo+'">'+
          '<div style="position:absolute;left:135px;top:790px;color:#fff;font-family:Georgia,serif;font-weight:bold;font-size:70px">'+esc(f.h1)+'</div>'+
          '<div class="line" style="position:absolute;left:135px;right:135px;top:880px"></div>'+
          '<div style="position:absolute;left:135px;right:135px;top:910px;color:#f3e4da;font-family:Nunito;font-weight:800;font-size:34px">'+
            '<div style="display:flex;justify-content:space-between;padding:10px 0">Mon – Thu<span style="color:#C8A24B">8a – 6p</span></div>'+
            '<div style="display:flex;justify-content:space-between;padding:10px 0">Fri – Sat<span style="color:#C8A24B">8a – 9p</span></div>'+
            '<div style="display:flex;justify-content:space-between;padding:10px 0">Sunday<span style="color:#C8A24B">9a – 3p</span></div></div>'+
          (f.sub?'<div style="position:absolute;left:135px;top:1170px;color:#d8b9ae;font-size:26px">'+esc(f.sub)+'</div>':'')+footer(S,'#d8b9ae');
      case 'club':
        return '<div style="position:absolute;inset:0;background:'+(f.bg||'#FF4F87')+'"></div>'+
          '<div style="position:absolute;left:60px;right:60px;top:60px;bottom:60px;background:#FFF4E8;border-radius:30px"></div>'+
          brand(170)+
          '<div class="mid" style="top:330px">'+cuprow(flavors,[7,4,2])+'</div>'+
          '<div class="mid" style="top:640px"><h1 class="sm">'+esc(f.h1)+'</h1>'+(f.sub?'<div class="sub">'+esc(f.sub)+'</div>':'')+(f.cta?'<div><span class="pill" style="background:#43262A">'+esc(f.cta)+'</span></div>':'')+'</div>'+
          footer(S);
      default: return '<div class="mid" style="top:600px"><h1>'+esc(f.h1)+'</h1></div>';
    }
  };
})();
