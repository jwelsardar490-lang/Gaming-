(function(){
  var id = 'mn-dreagon-root';
  var ex = document.getElementById(id);
  if (ex) {
    var op = ex.shadowRoot && ex.shadowRoot.querySelector('#panel');
    if (op) {
      var opening = op.style.display === 'none';
      op.style.display = opening ? 'block' : 'none';
      if (opening) {
        var signal = document.createElement('div');
        signal.id = 'mn-dreagon-signal';
        signal.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;pointer-events:none;width:72px;height:112px;background:transparent;';
        var green = Math.random() >= 0.5, c = green ? '#18d66b' : '#ff334f';
        signal.innerHTML = '<svg width="52" height="104" viewBox="0 0 52 104" xmlns="http://www.w3.org/2000/svg"><path d="M26 5V99" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/><rect x="13" y="28" width="26" height="48" rx="1" fill="' + c + '"/></svg>';
        (document.body || document.documentElement).appendChild(signal);
        setTimeout(function(){ if (signal.parentNode) signal.parentNode.removeChild(signal); }, 2000);
      }
    }
    return;
  }
  var h = document.createElement('div');
  h.id = id;
  h.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647;';
  (document.body || document.documentElement).appendChild(h);
  var sh = h.attachShadow({mode: 'open'});

  // Brief, background-free random signal candle.
  function showRandomSignal() {
    var old = document.getElementById('mn-dreagon-signal');
    if (old) old.remove();
    var signal = document.createElement('div');
    signal.id = 'mn-dreagon-signal';
    signal.setAttribute('aria-label', 'Random signal candle');
    signal.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;pointer-events:none;display:flex;align-items:center;justify-content:center;width:72px;height:112px;background:transparent;';
    var isCall = Math.random() >= 0.5;
    var color = isCall ? '#18d66b' : '#ff334f';
    var top = isCall ? 23 : 13;
    var bodyTop = isCall ? 34 : 27;
    var bodyHeight = isCall ? 42 : 54;
    signal.innerHTML = '<svg width="52" height="104" viewBox="0 0 52 104" xmlns="http://www.w3.org/2000/svg"><path d="M26 5V99" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/><rect x="13" y="' + bodyTop + '" width="26" height="' + bodyHeight + '" rx="1" fill="' + color + '"/></svg>';
    (document.body || document.documentElement).appendChild(signal);
    setTimeout(function(){ if (signal.parentNode) signal.parentNode.removeChild(signal); }, 2000);
  }
  var av = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
    '<defs><radialGradient id="g" cx="50%" cy="45%" r="55%">' +
    '<stop offset="0%" stop-color="#ffb347"/><stop offset="55%" stop-color="#ff4500"/>' +
    '<stop offset="100%" stop-color="#2a0500"/></radialGradient></defs>' +
    '<circle cx="50" cy="50" r="48" fill="url(#g)" stroke="#29ff7a" stroke-width="4"/>' +
    '<path d="M22 58 Q30 28 50 24 Q70 28 78 58 Q66 48 58 56 Q50 40 42 56 Q34 48 22 58Z" fill="#2b0700" opacity=".88"/>' +
    '<circle cx="40" cy="50" r="4" fill="#ffdd55"/><circle cx="60" cy="50" r="4" fill="#ffdd55"/>' +
    '<path d="M34 68 Q50 78 66 68" stroke="#ffdd55" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<text x="50" y="90" text-anchor="middle" font-size="10" font-weight="bold" fill="#ffe699" font-family="monospace">MN DREAGON</text></svg>'
  );

  sh.innerHTML =
    '<style>' +
    '*{box-sizing:border-box;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace}' +
    '.orbWrap{position:fixed;left:24px;top:42%;pointer-events:auto;cursor:grab;user-select:none;-webkit-user-select:none;display:flex;flex-direction:column;align-items:center;touch-action:none}' +
    '.orbWrap:active{cursor:grabbing}' +
    '.orbImg{width:74px;height:74px;border-radius:50%;border:2px solid rgb(41,255,122);box-shadow:0 0 22px rgba(41,255,122,.85),0 0 42px rgba(255,100,0,.45);overflow:hidden;animation:pulse 2.4s infinite}' +
    '.orbImg img{width:100%;height:100%;object-fit:cover;pointer-events:none}' +
    '@keyframes pulse{50%{box-shadow:0 0 28px rgba(41,255,122,1),0 0 48px rgba(255,100,0,.65)}}' +
    '.orbBadge{margin-top:5px;padding:3px 10px;border-radius:12px;font-size:10px;font-weight:bold;color:rgb(230,255,242);background:rgba(3,18,11,.92);border:1px solid rgb(41,255,122)}' +
    '.panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:350px;max-width:94vw;pointer-events:auto;user-select:none;-webkit-user-select:none;display:none;background:radial-gradient(circle at 50% 0,rgb(9,42,26),rgb(2,11,8) 75%);border:1.5px solid rgb(41,255,122);border-radius:18px;padding:12px;color:rgb(215,255,232);box-shadow:0 0 26px rgba(41,255,122,.4)}' +
    '.hdr{display:flex;align-items:center;gap:10px;padding-bottom:10px;border-bottom:1px solid rgba(41,255,122,.22);cursor:move;touch-action:none}' +
    '.logo{width:44px;height:44px;border-radius:50%;border:1.5px solid rgb(41,255,122);overflow:hidden;flex-shrink:0}' +
    '.logo img{width:100%;height:100%;pointer-events:none}' +
    '.ttl{flex:1}.ttl h2{margin:0;font-size:16px;letter-spacing:1px}.ttl p{margin:2px 0 0;font-size:9px;color:rgb(115,215,165)}' +
    '.ring{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold;color:rgb(41,255,122);background:conic-gradient(rgb(41,255,122) 36%,rgba(41,255,122,.15) 0);flex-shrink:0}' +
    '.min{width:26px;height:26px;border-radius:7px;border:1px solid rgba(41,255,122,.4);background:rgba(41,255,122,.08);color:rgb(41,255,122);cursor:pointer;font-size:16px;line-height:1}' +
    '.box{margin-top:10px;border:1px solid rgba(41,255,122,.25);border-radius:12px;padding:8px;background:rgba(3,18,11,.75)}' +
    '.tags{display:flex;justify-content:space-between;font-size:9px;color:rgb(165,255,210);margin-bottom:6px;gap:6px;flex-wrap:wrap}' +
    '.pill{border:1px solid rgba(41,255,122,.3);border-radius:6px;padding:2px 6px;background:rgba(41,255,122,.08)}' +
    '.chartWrap{position:relative;height:125px}canvas{width:100%;height:100%;display:block}' +
    '.chartOrb{position:absolute;left:8px;top:14px;width:64px;height:64px;border-radius:50%;border:2px solid rgb(41,255,122);overflow:hidden;pointer-events:none}' +
    '.chartOrb img{width:100%;height:100%}' +
    '.orbLabel{position:absolute;left:2px;top:82px;font-size:9px;font-weight:bold;padding:2px 7px;border:1px solid rgb(41,255,122);border-radius:8px;background:rgba(2,15,9,.92);pointer-events:none}' +
    '.secTitle{margin:10px 0 5px;font-size:10px;letter-spacing:1.5px;color:rgb(125,225,175)}' +
    '.stream{display:grid;grid-template-columns:52px 1fr;gap:8px;align-items:center}' +
    '.core{height:58px;border:1px solid rgba(41,255,122,.3);border-radius:10px;display:flex;align-items:center;justify-content:center}' +
    '.core i{display:block;width:8px;height:44px;border-radius:6px;background:rgb(41,255,122);box-shadow:0 0 16px rgb(41,255,122)}' +
    '.meta{display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:9px;color:rgb(170,245,205)}' +
    '.wave{grid-column:1/-1;height:24px}' +
    '.cards{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px}' +
    '.card{border:1px solid rgba(41,255,122,.25);border-radius:9px;padding:6px 4px;text-align:center;background:rgba(41,255,122,.05)}' +
    '.card b{display:block;font-size:12px}.card span{font-size:8px;color:rgb(125,215,168)}' +
    '.sync{margin-top:10px;font-size:10px;color:rgb(41,255,122)}' +
    '.bar{height:6px;border-radius:6px;background:rgba(41,255,122,.18);margin:6px 0;overflow:hidden}' +
    '.fill{height:100%;width:36%;background:linear-gradient(90deg,rgb(20,160,90),rgb(41,255,122))}' +
    '.foot{text-align:center;font-size:9px;color:rgb(135,205,170)}' +
    '</style>' +
    '<div class="orbWrap" id="orbWrap"><div class="orbImg"><img src="' + av + '" alt="MN DREAGON"></div><div class="orbBadge">MN DREAGON</div></div>' +
    '<div class="panel" id="panel">' +
      '<div class="hdr" id="drag">' +
        '<div class="logo"><img src="' + av + '" alt="Logo"></div>' +
        '<div class="ttl"><h2>MN DREAGON</h2><p>CANDLE HACK • QUANT CORE</p></div>' +
        '<div class="ring" id="ring"><span id="pct">36%</span></div>' +
        '<button class="min" id="minBtn" type="button">−</button>' +
      '</div>' +
      '<div id="body">' +
        '<div class="box">' +
          '<div class="tags"><span class="pill">• LIVE CANDLE FLOW</span><span class="pill" id="clock">LIVE FLOW - 00:00:00</span></div>' +
          '<div class="chartWrap"><canvas id="candleCv"></canvas><div class="chartOrb"><img src="' + av + '" alt="Orb"></div><div class="orbLabel">MN DREAGON</div></div>' +
        '</div>' +
        '<div class="secTitle">MARKET STREAM</div>' +
        '<div class="box stream">' +
          '<div class="core"><i></i></div>' +
          '<div class="meta"><div>CYCLE <b>06 SEC</b></div><div>ENGINE <b>ACTIVE</b></div><div>MODE <b>AUTO</b></div><div>STATE <b>SCAN</b></div></div>' +
          '<canvas class="wave" id="waveCv"></canvas>' +
        '</div>' +
        '<div class="cards">' +
          '<div class="card"><b id="tSec">06 SEC</b><span>TIMER</span></div>' +
          '<div class="card"><b>02</b><span>CYCLE</span></div>' +
          '<div class="card"><b>60 FPS</b><span>ENGINE</span></div>' +
        '</div>' +
        '<div class="sync">● SYNCING CANDLE STREAM</div>' +
        '<div class="bar"><div class="fill" id="fill"></div></div>' +
        '<div class="foot">DEVELOPER : MN DREAGON</div>' +
      '</div>' +
    '</div>';

  var p = sh.querySelector('#panel'), b = sh.querySelector('#body'), ow = sh.querySelector('#orbWrap'),
      dh = sh.querySelector('#drag'), mb = sh.querySelector('#minBtn'), pe = sh.querySelector('#pct'),
      rg = sh.querySelector('#ring'), ce = sh.querySelector('#clock'), fe = sh.querySelector('#fill'),
      te = sh.querySelector('#tSec'), cc = sh.querySelector('#candleCv'), wc = sh.querySelector('#waveCv');

  var od = false, mv = false, sx = 0, sy = 0, ol = 0, ot = 0;
  function os(x, y) { var r = ow.getBoundingClientRect(); od = true; mv = false; sx = x; sy = y; ol = r.left; ot = r.top; }
  function om(x, y) {
    if (!od) return;
    var dx = x - sx, dy = y - sy;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) mv = true;
    ow.style.left = Math.max(0, Math.min(window.innerWidth - 84, ol + dx)) + 'px';
    ow.style.top = Math.max(0, Math.min(window.innerHeight - 100, ot + dy)) + 'px';
  }
  function oe() {
    if (!od) return;
    od = false;
    if (!mv) {
      var opening = p.style.display !== 'block';
      p.style.display = opening ? 'block' : 'none';
      if (opening) showRandomSignal();
    }
  }
  ow.addEventListener('mousedown', function(e){ os(e.clientX, e.clientY); });
  window.addEventListener('mousemove', function(e){ om(e.clientX, e.clientY); });
  window.addEventListener('mouseup', oe);
  ow.addEventListener('touchstart', function(e){ var t = e.touches[0]; os(t.clientX, t.clientY); }, {passive: true});
  window.addEventListener('touchmove', function(e){ if (!od) return; var t = e.touches[0]; om(t.clientX, t.clientY); }, {passive: true});
  window.addEventListener('touchend', oe);

  var pd = false, psx = 0, psy = 0, pl = 0, pt = 0;
  function ps(x, y) {
    var r = p.getBoundingClientRect();
    pd = true;
    p.style.transform = 'none';
    p.style.left = r.left + 'px';
    p.style.top = r.top + 'px';
    psx = x; psy = y; pl = r.left; pt = r.top;
  }
  function pm(x, y) {
    if (!pd) return;
    p.style.left = Math.max(0, Math.min(window.innerWidth - p.offsetWidth, pl + (x - psx))) + 'px';
    p.style.top = Math.max(0, Math.min(window.innerHeight - 60, pt + (y - psy))) + 'px';
  }
  function pe2() { pd = false; }
  dh.addEventListener('mousedown', function(e){ if (e.target === mb) return; ps(e.clientX, e.clientY); });
  window.addEventListener('mousemove', function(e){ pm(e.clientX, e.clientY); });
  window.addEventListener('mouseup', pe2);
  dh.addEventListener('touchstart', function(e){ if (e.target === mb) return; var t = e.touches[0]; ps(t.clientX, t.clientY); }, {passive: true});
  window.addEventListener('touchmove', function(e){ if (!pd) return; var t = e.touches[0]; pm(t.clientX, t.clientY); }, {passive: true});
  window.addEventListener('touchend', pe2);

  mb.addEventListener('click', function(e){
    e.stopPropagation();
    b.style.display = b.style.display === 'none' ? 'block' : 'none';
    mb.textContent = b.style.display === 'none' ? '+' : '−';
  });

  var cd = [], lv = 50;
  function gc(pc) {
    var cl = pc + (Math.random() - 0.49) * 14;
    return { o: pc, c: cl, h: Math.max(pc, cl) + Math.random() * 8, l: Math.min(pc, cl) - Math.random() * 8 };
  }
  for (var i = 0; i < 16; i++) { var c = gc(lv); cd.push(c); lv = c.c; }

  function sz(cv) {
    var d = window.devicePixelRatio || 1, r = cv.getBoundingClientRect();
    var tw = Math.max(1, Math.floor(r.width * d)), th = Math.max(1, Math.floor(r.height * d));
    if (cv.width !== tw || cv.height !== th) { cv.width = tw; cv.height = th; }
    var x = cv.getContext('2d');
    x.setTransform(d, 0, 0, d, 0, 0);
    return x;
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  var wp = 0;
  function dr() {
    var n = new Date();
    ce.textContent = 'LIVE FLOW - ' + pad2(n.getHours()) + ':' + pad2(n.getMinutes()) + ':' + pad2(n.getSeconds());
    if (p.style.display !== 'none') {
      var dpr = window.devicePixelRatio || 1;
      var x = sz(cc), w = cc.width / dpr, h = cc.height / dpr;
      x.clearRect(0, 0, w, h);
      x.strokeStyle = 'rgba(41,255,122,0.08)';
      for (var gx = 0; gx < w; gx += 26) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, h); x.stroke(); }
      for (var gy = 0; gy < h; gy += 24) { x.beginPath(); x.moveTo(0, gy); x.lineTo(w, gy); x.stroke(); }
      var mn = Infinity, mx = -Infinity;
      for (var j = 0; j < cd.length; j++) { if (cd[j].l < mn) mn = cd[j].l; if (cd[j].h > mx) mx = cd[j].h; }
      var pdg = 10, sc = (h - pdg * 2) / ((mx - mn) || 1), cw = w / cd.length;
      for (var idx = 0; idx < cd.length; idx++) {
        var k = cd[idx], xx = idx * cw + cw / 2;
        var yo = h - pdg - (k.o - mn) * sc, yc = h - pdg - (k.c - mn) * sc;
        var yh = h - pdg - (k.h - mn) * sc, yl = h - pdg - (k.l - mn) * sc;
        var col = k.c >= k.o ? 'rgb(41,255,122)' : 'rgb(255,45,95)';
        x.strokeStyle = col; x.beginPath(); x.moveTo(xx, yh); x.lineTo(xx, yl); x.stroke();
        var tp = Math.min(yo, yc), bh = Math.max(3, Math.abs(yc - yo)), bw = Math.max(5, cw * 0.55);
        x.fillStyle = col; x.fillRect(xx - bw / 2, tp, bw, bh);
      }
      var wx = sz(wc), ww = wc.width / dpr, wh = wc.height / dpr;
      wx.clearRect(0, 0, ww, wh);
      wx.strokeStyle = 'rgb(41,255,122)'; wx.lineWidth = 1.5; wx.beginPath();
      for (var px = 0; px <= ww; px += 4) {
        var py = wh / 2 + Math.sin((px + wp) * 0.09) * 6 + Math.sin((px + wp) * 0.21) * 3;
        if (px === 0) wx.moveTo(px, py); else wx.lineTo(px, py);
      }
      wx.stroke();
    }
    wp += 2;
    requestAnimationFrame(dr);
  }
  requestAnimationFrame(dr);

  var cs = Date.now();
  setInterval(function() {
    var el = (Date.now() - cs) % 6000;
    var rt = el / 6000;
    var pct = Math.max(1, Math.round(rt * 100));
    var rm = Math.max(1, Math.ceil(6 - rt * 6));
    pe.textContent = pct + '%';
    rg.style.background = 'conic-gradient(rgb(41,255,122) ' + pct + '%, rgba(41,255,122,.15) 0)';
    fe.style.width = (rt * 100) + '%';
    te.textContent = '0' + rm + ' SEC';
    if (el < 120) { cd.shift(); cd.push(gc(cd[cd.length - 1].c)); }
  }, 100);
})();
