/* 東泳記 瀏覽計數：每個頁面只要加一行 <script src="track.js" defer></script>
   ①u 當日不重複 ②o 重開次數 ③r 隔天回訪；站長裝置不計；需執行 JS（過濾多數簡易爬蟲） */
(function(){
  var API='https://countapi.mileshilliard.com/api/v1/hit/';
  var P=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  function hit(t){new Image().src=API+'tp-'+P+'-'+t}
  try{
    var q=location.search;
    if(/[?&]owner=1/.test(q))localStorage.setItem('ownerMode','1');
    if(/[?&]owner=0/.test(q))localStorage.removeItem('ownerMode');
    if(localStorage.getItem('ownerMode')==='1')return;
    var d=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'});
    var last=localStorage.getItem('last:'+P);
    if(!sessionStorage.getItem('open:'+P)){sessionStorage.setItem('open:'+P,'1');hit('o')}
    if(last!==d){hit('u');if(last)hit('r');localStorage.setItem('last:'+P,d)}
  }catch(e){hit('u')}
})();
