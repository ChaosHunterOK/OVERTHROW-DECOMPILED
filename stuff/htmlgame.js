var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
(function(){var blob,domain,is_hotlink,ref,ref1,ref2,ref3,upload_id,url;url=window.location!==window.parent.location?location.ancestorOrigins!=null?location.ancestorOrigins[0]:document.referrer:document.location.href;domain=url!=null?(ref=url.match(/\/\/([^\/]+)/))!=null?ref[1]:void 0:void 0;upload_id=(ref1=window.location.href)!=null?(ref2=ref1.match(/\/html\/(\d+)/))!=null?ref2[1]:void 0:void 0;is_hotlink=((ref3=document.location.href)!=null?ref3.match(/^https?:\/\/commondatastorage\.googleapis\.com\/itchio\//):void 0)?true:domain&&!(domain==="itch.io"||domain.match(/\.itch\.io$/))?true:void 0;is_hotlink=false;if(navigator.sendBeacon!=null){blob=new FormData;blob.append("domain",domain||"unknown-domain");if(upload_id){blob.append("upload_id",upload_id)}if(is_hotlink){blob.append("hotlink","1")}navigator.sendBeacon("https://web.archive.org/web/20221207025951/https://itch.io/html-callback",blob)}if(is_hotlink){if(upload_id){window.location="https://web.archive.org/web/20221207025951/https://itch.io/embed-hotlink/"+upload_id}else{window.location="https://web.archive.org/web/20221207025951/https://itch.io/embed-hotlink"}}}).call(this);

}

/*
     FILE ARCHIVED ON 02:59:51 Dec 07, 2022 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 14:47:39 Dec 09, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.334
  load_resource: 451.2
  Locations.resolve: 96.361
  PetaboxLoader3.datanode: 354.201
*/