/* BCSync — cross-device content sync for Buttercream Club.
   Reads/writes key→JSON. Uses Supabase when configured, always caches to
   localStorage so the site works instantly and offline.

   TO TURN ON CROSS-DEVICE SYNC (admin edits appear on every device):
   1. Create a free Supabase project, then a table `site_content` with:
        key   text primary key
        value jsonb
      and an open RLS policy for anon read + upsert (see SUPABASE-SETUP.sql).
   2. Paste the project URL and the anon/publishable key below. */
window.BCSync = (function(){
  var SUPABASE_URL = '';   // e.g. https://xxxxxxxx.supabase.co
  var SUPABASE_KEY = '';   // anon / publishable key
  var TABLE = 'site_content';
  var PREFIX = 'bc_';
  var ON = !!(SUPABASE_URL && SUPABASE_KEY);

  function hdr(extra){ var h={apikey:SUPABASE_KEY, Authorization:'Bearer '+SUPABASE_KEY}; if(extra) for(var k in extra) h[k]=extra[k]; return h; }
  function lsGet(k){ try{ var v=localStorage.getItem(PREFIX+k); return v?JSON.parse(v):null; }catch(e){ return null; } }
  function lsSet(k,v){ try{ localStorage.setItem(PREFIX+k, JSON.stringify(v)); }catch(e){} }

  async function get(key){
    if(ON){
      try{
        var r=await fetch(SUPABASE_URL+'/rest/v1/'+TABLE+'?key=eq.'+encodeURIComponent(key)+'&select=value', {headers:hdr()});
        if(r.ok){ var a=await r.json(); var v=(a&&a[0])?a[0].value:null; if(v!=null) lsSet(key,v); return v; }
      }catch(e){}
    }
    return lsGet(key);
  }
  async function set(key, value){
    lsSet(key, value);
    if(ON){
      try{
        var r=await fetch(SUPABASE_URL+'/rest/v1/'+TABLE, {
          method:'POST',
          headers:hdr({'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'}),
          body:JSON.stringify({key:key, value:value})
        });
        return r.ok;
      }catch(e){ return false; }
    }
    return false; // saved locally only
  }
  return { get:get, set:set, configured:function(){ return ON; } };
})();
