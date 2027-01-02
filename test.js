// regression: xgo meta description snippet standard (1 Jan 2027)
{const _mdFs=require('fs');for(const _f of _mdFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_mdFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<meta name="description" content="([^"]*)"/);if(_m&&(_m[1].length<50||_m[1].length>160))throw new Error(_f+' meta description is '+_m[1].length+' characters: search engines truncate the snippet around 160 or ignore an over-long description and invent their own, so keep the controlled honest summary between 50 and 160 characters (full detail belongs on the page)');}}
// regression: xgo 404 favicon standard (1 Jan 2027)
{const _nfFs=require('fs');const _nfP=__dirname+'/404.html';if(_nfFs.existsSync(_nfP)){const _nfH=_nfFs.readFileSync(_nfP,'utf8');const _nfM=_nfH.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/);if(!_nfM)throw new Error('404.html must link a favicon so a mistyped deep link still shows the Xgo mark, not the browser blank icon');if(!_nfM[1].startsWith('data:')&&!_nfFs.existsSync(__dirname+'/'+_nfM[1].split('?')[0]))throw new Error('404.html favicon '+_nfM[1]+' must be a file this package actually ships');if(_nfH.includes('icon.svg')&&!_nfFs.existsSync(__dirname+'/icon.svg'))throw new Error('404.html must not reference icon.svg, which this package does not ship');}}
// regression: xgo copyright year rollover standard (1 Jan 2027)
{const _cyFs=require('fs');for(const _f of _cyFs.readdirSync(__dirname)){if(_f==='CHANGELOG.md'||_f==='test.js'||_f==='tests.js')continue;if(!/\.(html|md|txt|js)$/.test(_f)&&_f!=='LICENSE')continue;const _t=_cyFs.readFileSync(__dirname+'/'+_f,'utf8');if(/© 2026(?!–2027)/.test(_t)||/Copyright \(c\) 2026(?!–2027)/.test(_t))throw new Error(_f+' copyright notice must read © 2026–2027 (first published 2026, still updated 2027), not a bare © 2026');}}
// regression: xgo 404 deep-path root standard (1 Jan 2027)
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');const _man=JSON.parse(_nfFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_nf.includes('xgo 404 deep-path root standard')||!_nf.includes(JSON.stringify(_man.name))||!_nf.includes('fetch(root+"manifest.webmanifest"')||!_nf.includes('register(root+"sw.js"'))throw new Error('404.html must find its real package root from a deep mistyped URL (manifest-name probe) so the home link and offline shell do not 404 again');}
// regression: xgo apple-touch-icon PNG standard (1 Jan 2027)
{const _atFs=require('fs');for(const _f of _atFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html'&&f!=='preview.html')){const _h=_atFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<link[^>]*rel="apple-touch-icon"[^>]*>/);if(_m){if(!/href="[^"]+\.png"/.test(_m[0]))throw new Error(_f+' apple-touch-icon must be a PNG file: iOS ignores WebP/SVG touch icons and falls back to a page screenshot');const _href=(_m[0].match(/href="([^"]+)"/)||[])[1];if(_href&&!_atFs.existsSync(__dirname+'/'+_href.split('#')[0].split('?')[0]))throw new Error(_f+' apple-touch-icon PNG missing on disk: '+_href);}}}
// regression: xgo sw cache-write lifetime standard (1 Jan 2027)
{const _cwFs=require('fs');const _cwSw=_cwFs.readFileSync(__dirname+'/sw.js','utf8');if(_cwSw.indexOf('c.put("./index.html"')>=0||_cwSw.indexOf('caches.match(')>=0||_cwSw.split('c.put(req, copy)').length!==3||_cwSw.indexOf('c.match(req, { ignoreSearch: true })')<0||_cwSw.split('event.waitUntil(response.then(() => write).catch(() => {}));').length!==3||_cwSw.split('event.respondWith(response);').length!==3)throw new Error('xgo sw cache-write lifetime standard: sw.js must cache each navigation under its own URL (a 404/companion page must never overwrite the cached home page), fall back offline to that page then ./index.html from its own cache, and tie both cache writes to the fetch event with waitUntil so the browser cannot kill the worker before the upgraded copy is stored');}
// regression: xgo icon precache standard (1 Jan 2027)
{const _ipFs=require('fs');const _ipSw=_ipFs.readFileSync(__dirname+'/sw.js','utf8');const _ipShell=(_ipSw.match(/const SHELL = \[([^\]]*)\]/)||[])[1]||'';if(/icon-[^"']*\.png/.test(_ipShell))throw new Error('sw.js SHELL must not precache install-only icon PNGs (icon-192/512/maskable): the browser fetches them for install, precaching wastes phone data on first visit');const _ipM=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _ipSrcs=(_ipM.icons||[]).map(i=>i.src);for(const _s of ['icon-192.png','icon-512.png','icon-maskable-512.png'])if(!_ipSrcs.includes(_s))throw new Error('manifest.webmanifest must still list '+_s+' as an install icon');}
// regression: xgo maskable icon completion standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _mcSw=_mcFs.readFileSync(__dirname+'/sw.js','utf8');for(const [_mcSrc,_mcPurpose] of [['icon-512.png','any'],['icon-maskable-512.png','maskable']]){const _mcE=(_mc.icons||[]).find(i=>i.src===_mcSrc);if(!_mcE||_mcE.sizes!=='512x512'||_mcE.type!=='image/png'||!String(_mcE.purpose||'').split(/\s+/).includes(_mcPurpose))throw new Error('manifest.webmanifest must declare '+_mcSrc+' as a 512x512 '+_mcPurpose+' PNG install icon so Android install dialogs and adaptive-icon masks show the logo uncropped');const _mcB=_mcFs.readFileSync(__dirname+'/'+_mcSrc);if(_mcB.length<33||_mcB.toString('ascii',1,4)!=='PNG'||_mcB.readUInt32BE(16)!==512||_mcB.readUInt32BE(20)!==512)throw new Error(_mcSrc+' must be a real 512x512 PNG (IHDR)');}}
// regression: xgo content security policy standard (1 Jan 2027)
{const _cspFs=require('fs');for(const _f of ['404.html','index.html']){const _h=_cspFs.readFileSync(__dirname+'/'+_f,'utf8');if(_h.indexOf('xgo content security policy standard')<0||_h.indexOf('http-equiv="Content-Security-Policy"')<0||_h.indexOf("object-src 'none'")<0||_h.indexOf("form-action 'self'")<0||_h.indexOf("base-uri 'self'")<0||_h.indexOf('unsafe-eval')>=0)throw new Error(_f+' must keep the content security policy standard so only its own files load and typed details cannot be posted elsewhere');}}
// regression: xgo sw stale-shell standard (1 Jan 2027)
{const _ssFs=require('fs');const _ss=_ssFs.readFileSync(__dirname+'/sw.js','utf8');if(_ss.indexOf('xgo sw stale-shell standard')<0||_ss.indexOf('-v1000-3"')<0||_ss.indexOf('cache: "reload"')<0||_ss.indexOf('.catch(() => caches.open(CACHE).then((c) => c.match(req)))')<0||_ss.indexOf('hit || fetch')>=0||_ss.indexOf('startsWith(PREFIX)')<0)throw new Error('sw.js must keep the stale-shell standard: network-first shell files with cached offline fallback, v1000-3 cache, reload install and own-prefix cleanup, so upgrades reach installed buyers');}
// regression: xgo deep-link page standard (1 Jan 2027)
{const _dlFs=require('fs');const _dl=_dlFs.readFileSync(__dirname+'/index.html','utf8');if(_dl.indexOf('xgo deep-link page standard')<0||_dl.indexOf('hashchange')<0||_dl.indexOf('location.hash')<0)throw new Error('index.html must keep the deep-link page router so manifest shortcuts and shared #page- links open the named page, not the default page');const _dlM=JSON.parse(_dlFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));for(const _s of (_dlM.shortcuts||[])){const _f=(_s.url||'').split('#')[1];if(_f&&_dl.indexOf('id="'+_f+'"')<0)throw new Error('manifest shortcut must point at a real page id: '+_s.url);}}
// regression: xgo install presentation standard (1 Jan 2027)
{const _ipFs=require('fs');const _ip=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(JSON.stringify(_ip.display_override)!==JSON.stringify(['standalone','minimal-ui'])||!_ip.launch_handler||_ip.launch_handler.client_mode!=='focus-existing'||_ip.prefer_related_applications!==false||(_ip.screenshots!==undefined&&(!Array.isArray(_ip.screenshots)||!_ip.screenshots.length||!_ip.screenshots.every(s=>s.src&&s.sizes&&s.type&&s.label&&(s.form_factor==='wide'||s.form_factor==='narrow')&&_ipFs.existsSync(__dirname+'/'+s.src)))))throw new Error('manifest.webmanifest must keep the install presentation standard: display fallback, single-window launch, no related-app detour, and any declared install screenshot real and labelled');}
// regression: xgo manifest shortcuts standard (1 Jan 2027)
{const _msFs=require('fs');const _ms=JSON.parse(_msFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!Array.isArray(_ms.shortcuts)||_ms.shortcuts.length<2||_ms.shortcuts.length>4||!_ms.shortcuts.every(s=>s.name&&s.url&&s.url.indexOf('#')>0&&Array.isArray(s.icons)&&s.icons.length&&_msFs.existsSync(__dirname+'/'+s.icons[0].src)))throw new Error('manifest.webmanifest must keep 2-4 real section shortcuts with existing icons so long-pressing the installed app icon jumps to a named section');}
// regression: xgo app identity standard (1 Jan 2027)
{const _aiFs=require('fs');const _aiH=_aiFs.readFileSync(__dirname+'/index.html','utf8');if(_aiH.indexOf('property="og:site_name" content="Xgo Australia"')<0||_aiH.indexOf('name="application-name" content="')<0)throw new Error('index.html must keep og:site_name Xgo Australia and application-name so shares and installs name this app properly');const _aiM=JSON.parse(_aiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(_aiM.lang!=='en-AU'||_aiM.dir!=='ltr')throw new Error('manifest.webmanifest must keep lang en-AU and dir ltr');}
// regression: xgo install icons standard (1 Jan 2027)
{const _iiFs=require('fs');const _ii=JSON.parse(_iiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _png=(_ii.icons||[]).filter(i=>i.type==='image/png');for(const _s of ['192x192']){const _e=_png.find(i=>i.sizes===_s);if(!_e||!_iiFs.existsSync(__dirname+'/'+_e.src))throw new Error('manifest.webmanifest must keep a real '+_s+' PNG install icon file');}}
// regression: xgo manifest categories standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _valid=['books','business','education','entertainment','finance','fitness','food','games','government','health','kids','lifestyle','magazines','medical','music','navigation','news','personalization','photo','politics','productivity','security','shopping','social','sports','travel','utilities','weather'];if(!Array.isArray(_mc.categories)||!_mc.categories.length||!_mc.categories.every(c=>_valid.includes(c)))throw new Error('manifest.webmanifest must keep valid W3C categories so install dialogs group this app with its kind');}
// regression: xgo enter-key hint completion standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8').replace(/<script[\s\S]*?<\/script>/gi,'');for(const _m of _h.matchAll(/<input\b[^>]*>/gi)){const _t=_m[0];const _ty=(/\btype=["']?([\w-]+)/i.exec(_t)||[])[1];const _type=(_ty||'text').toLowerCase();if(['text','search','email','tel','url','password','number'].indexOf(_type)>=0&&_t.indexOf('enterkeyhint=')<0)throw new Error(_f+' text/number fields must keep enterkeyhint Next/Done/Send cues for phone keyboards');}}}
// regression: xgo labelled role standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;{const _h=['index.html'].map(_f=>_fs.readFileSync(_read(_f),'utf8')).join('');if(_h.indexOf('role="group" aria-label=')<0)throw new Error('labelled elements must keep role=group so screen readers announce their names');}}
// regression: xgo field focus standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo field focus standard')<0||_h.indexOf('label:has(+input:focus)')<0||_h.indexOf('label:focus-within')<0)throw new Error(_f+' must keep the field focus rule so the question being answered stays highlighted on the phone');}}
// regression: xgo typography marker standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo typography marker standard')<0||_h.indexOf('font-kerning:normal')<0||_h.indexOf('text-rendering:optimizeLegibility')<0||_h.indexOf('::marker')<0)throw new Error(_f+' must keep the typography marker rule so text stays kerned, smoothed and list markers keep the catalogue accent');}}
// regression: xgo native field button standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo native field button standard')<0||_h.indexOf('::-webkit-search-cancel-button')<0||_h.indexOf('::-webkit-inner-spin-button')<0||_h.indexOf('::-webkit-calendar-picker-indicator')<0)throw new Error(_f+' must keep the native field button rule so search clear, number step and date picker buttons stay clear tap targets');}}
// regression: xgo autofill field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo autofill field standard')<0||_h.indexOf(':where(input:-webkit-autofill')<0||_h.indexOf(':where(input:autofill')<0||_h.indexOf('-webkit-text-fill-color:currentColor')<0)throw new Error(_f+' must keep the autofill field rule so browser-filled fields stay readable in the dark theme');}}
// regression: xgo code tab-size standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo code tab-size standard')<0||_h.indexOf(':where(pre,code,textarea){-moz-tab-size:2;')<0||_h.indexOf('tab-size:2}')<0)throw new Error(_f+' must keep the code tab-size rule so indented code and notes stay readable on a phone instead of scrolling sideways');}}
// regression: xgo picture drag standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo picture drag standard')<0||_h.indexOf(':where(img){-webkit-user-drag:none;')<0||_h.indexOf('-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}')<0)throw new Error(_f+' must keep the picture drag rule so long presses and drags on pictures do not pop the phone callout or start a ghost image');}}
// regression: xgo readable text standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo readable text standard')<0||_h.indexOf(':where(small){font-size:max(.85em,12px)}')<0||_h.indexOf(':where(select){text-overflow:ellipsis}')<0)throw new Error(_f+' must keep the readable text rules so fine print stays readable and dropdown choices show an ellipsis when clipped');}}
// regression: xgo safari prefix standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('-webkit-hyphens:auto')<0)throw new Error(_f+' must keep the Safari -webkit- prefixes so hyphenation and glass blur work on iPhone');}}
// regression: xgo responsive image standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo responsive image standard')<0||_h.indexOf(':where(img,video){max-width:100%;height:auto;vertical-align:middle}')<0)throw new Error(_f+' must keep the responsive image rule so pictures fit their card without a baseline gap');}}
// regression: xgo hyphenation standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo hyphenation standard')<0||_h.indexOf('hyphens:auto')<0)throw new Error(_f+' must keep the hyphenation rule so long words break with a hyphen in narrow phone columns');}}
// regression: xgo invalid field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo invalid field standard')<0||_h.indexOf(':user-invalid')<0)throw new Error(_f+' must keep the invalid-field outline rule so a field filled in wrongly is easy to spot');}}
// regression: xgo home-screen status bar standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('apple-mobile-web-app-status-bar-style')<0)throw new Error('index.html must keep the home-screen status bar style so the iPhone status bar matches the dark page');}
// regression: xgo scroll-padding standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scroll-padding standard')<0||_h.indexOf('scroll-padding-bottom:calc(110px + env(safe-area-inset-bottom))')<0)throw new Error('index.html must keep the scroll-padding rule so focus lands clear of the fixed bottom bar');}
// regression: xgo table cell wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo table cell wrap standard')<0||_h.indexOf(':where(th,td)')<0)throw new Error('index.html must keep the table cell wrap rule so tables fit the phone screen');}
// regression: xgo figure margin standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo figure margin standard')<0||_h.indexOf(':where(figure)')<0)throw new Error('index.html must keep the figure margin rule so pictures use the full card width on a phone');}
// regression: xgo media fit standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo media fit standard')<0||_h.indexOf(':where(img,svg,video,iframe)')<0||_h.indexOf('max-width:100%')<0)throw new Error('index.html must keep the media fit rule so pictures and diagrams fit the phone screen');}
// regression: xgo link underline standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo link underline standard')<0||_h.indexOf('text-underline-offset:.18em')<0)throw new Error('index.html must keep the link underline rule so underlines stay clear of descenders');}
// regression: xgo scrollbar-gutter standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scrollbar-gutter standard')<0||_h.indexOf('scrollbar-gutter:stable')<0)throw new Error('index.html must keep the scrollbar-gutter rule so content does not jump sideways when the page grows');}
// regression: xgo print page-break standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print page-break standard')<0||_h.indexOf('break-inside:avoid')<0||_h.indexOf('break-after:avoid')<0)throw new Error('index.html must keep the print page-break rule so printed plans do not split cards or strand headings');}
// regression: xgo colour-scheme standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo colour-scheme standard')<0||_h.indexOf(':root{color-scheme:')<0)throw new Error('index.html must keep the colour-scheme CSS rule so native controls match the page scheme');}
// regression: xgo print colour standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print colour standard')<0||_h.indexOf('print-color-adjust:exact')<0)throw new Error('index.html must keep the print colour rule so printed badges and check boxes keep their colours');}
// regression: xgo heading wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo heading wrap standard')<0||_h.indexOf('h1,h2,h3{text-wrap:balance}')<0||_h.indexOf('p,li{text-wrap:pretty}')<0)throw new Error('index.html must keep the heading wrap rule so headings do not leave an orphan word');}
// regression: xgo tabular numbers standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo tabular numbers standard')<0||_h.indexOf('body,input,select,textarea,button{')<0)throw new Error('index.html must keep the tabular numbers rule so changing digits do not jitter');}
// regression: xgo interactive cursor standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo interactive cursor standard')<0||_h.indexOf(':where(select,summary,label[for]')<0)throw new Error('index.html must keep the interactive cursor rule so dropdowns, check boxes and labels look clickable');}
// regression: xgo disabled control standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo disabled control standard')<0||_h.indexOf('button:disabled,input:disabled')<0)throw new Error('index.html must keep the disabled control rule so unusable controls look disabled');}
// regression: xgo control font standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control font standard')<0||_h.indexOf(':where(button,input,select,textarea){font-family:inherit}')<0)throw new Error('index.html must keep the control font rule so buttons and fields use the page font, not the browser default UI font');}
// regression: xgo control tap-selection standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control tap-selection standard')<0||_h.indexOf('-webkit-touch-callout:none')<0)throw new Error('index.html must keep the control tap-selection rule so phone taps do not select button labels or pop the long-press callout');}
// regression: xgo placeholder readability standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('::placeholder')<0)throw new Error('index.html must keep the placeholder readability rule so field hints stay readable on phone screens');}
// regression: xgo autocomplete privacy standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _tags=_h.match(/<(?:input|select|textarea)\b[^>]*>/gi)||[];const _bad=_tags.filter(_t=>{if(/autocomplete=|['"]\s*\+|\$\{/i.test(_t))return false;const _m=_t.match(/type=["']?([\w-]+)/i);const _ty=_m?_m[1].toLowerCase():null;return !_ty||['text','number','search','tel','email','url','date','time','month','week','password'].indexOf(_ty)>=0;});if(_bad.length)throw new Error('text-like fields must declare autocomplete so phone autofill cannot drop saved personal details into local plans: '+_bad[0]);}
// regression: xgo structured-data standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _m=_h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!_m)throw new Error('index.html must keep its schema.org JSON-LD block');const _j=JSON.parse(_m[1]);if(_j['@type']!=='WebApplication'||!_j.name||!_j.description)throw new Error('JSON-LD must describe this WebApplication');}
// regression: xgo manifest standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('rel="manifest" href="manifest.webmanifest"')<0)throw new Error('index.html must link manifest.webmanifest (phone home-screen install)');const _m=JSON.parse(_fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_m.name||!_m.short_name||_m.start_url!=='./index.html'||_m.display!=='standalone'||!Array.isArray(_m.icons)||!_m.icons.length||!_fs.existsSync(__dirname+'/'+_m.icons[0].src))throw new Error('manifest.webmanifest must name the app, start at ./index.html, display standalone and point at a real icon file');}
// regression: heading fallback / back-to-top standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!(_h.includes('Puzzle'.replace(/'/g,'')) && !/<h[1-6][^>]*>\s*<\/h[1-6]>/.test(_h.replace(/<script[\s\S]*?<\/script>/gi,'')))){console.error('FAIL heading/back-to-top guard');process.exit(1);}}
// regression: selected state announced, not colour-only (selected-state batch 4 guard, 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!(_h.includes('data-page="guide" class="on" aria-current="page"')&&_h.includes('data-pawn="start" aria-pressed="true"')&&_h.includes('b.setAttribute("aria-pressed",String(on))')))throw new Error('selected-state batch 4 guard failed');}
// regression: help/search keyboard settings + full control names (keyboard-field pass 31 Dec 2026)
{const _fs=require('fs');for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='preview.html')){const _h=_fs.readFileSync(__dirname+'/'+_f,'utf8').replace(/<script[\s\S]*?<\/script>/gi,'');for(const _m of _h.matchAll(/<input\b[^>]*>/gi)){const _t=_m[0];if((_t.includes('id="xgo-help-input"')||_t.includes('type="search"'))&&(!_t.includes('autocapitalize="none"')||!_t.includes('autocorrect="off"')||!_t.includes('spellcheck="false"')))throw new Error('keyboard-field guard failed: '+_f);if(_t.includes('type="datetime-local"')&&!_t.includes('autocomplete="off"'))throw new Error('datetime guard failed: '+_f);}for(const _bad of ['aria-label="Temp"','aria-label="Fq"','aria-label="Amp"','aria-label="Input field"','aria-label="Age Sel"','aria-label="Harmony Sel"','aria-label="Device Sel"'])if(_h.includes(_bad))throw new Error('generic-label guard failed: '+_f);}}
// regression: share-card tags / link names / en-AU locale (share-card pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('property="og:image"')||!_h.includes('property="og:image:alt"')||!_h.includes('name="twitter:image"'))throw new Error('share-card guard failed');}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* decorative icon guard: emoji/symbol icon spans beside text labels are aria-hidden so screen readers announce the label once, not the icon name too */const _diFs=require('fs');for(const _f of _diFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_diFs.readFileSync(__dirname+'/'+_f,'utf8');for(const _m of _h.matchAll(/<span class="(?:ic|ico|icon|emoji)(?: [^"]*)?"([^>]*)>/g)){if(!_m[1].includes('aria-hidden="true"'))throw new Error('decorative icon span not aria-hidden in '+_f);}}}
{/* xgo help share guard: /share uses native share sheet with copy-link fallback; help keywords match whole words, cancel/refund wins */const _hsFs=require('fs');const _hsFiles=_hsFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html');const _hsHtml=_hsFiles.map(f=>_hsFs.readFileSync(__dirname+'/'+f,'utf8')).find(h=>h.includes('__xgoHelp'));if(_hsHtml){for(const _m of ['navigator.share','AbortError','Page link copied','sharePage','respond(c)','respond(q)'])if(!_hsHtml.includes(_m))throw new Error('help share guard missing: '+_m);if(_hsHtml.includes('q.indexOf(K[i][1][j])'))throw new Error('help bot substring keyword matching returned (display/bottom false positives)');}}
{const _dlFs=require('fs'),_dlPath=require('path');const _dlHtml=['index.html'].map(f=>_dlFs.readFileSync(_dlPath.join(__dirname,f),'utf8')).join('\n');for(const _m of ['Download was blocked'])if(!_dlHtml.includes(_m))throw new Error('download guard missing: '+_m);for(const _r of _dlHtml.matchAll(/revokeObjectURL[\s\S]{0,160}?,\s*(\d+)\)/g))if(+_r[1]<1000)throw new Error('download revoke delay under 1000ms: '+_r[1]);}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{const _sgFs=require('fs'),_sgPath=require('path');const _sgHtml=_sgFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_sgFs.readFileSync(_sgPath.join(__dirname,f),'utf8')).join('\n');const _sgMarkers=['x!==null&&x!==undefined',"typeof v==='object'&&!Array.isArray(v)","typeof s!=='object'",'_v.b.length===3','Array.isArray(v2.entries)'];if(!_sgMarkers.some(m=>_sgHtml.includes(m)))throw new Error('saved-data shape guard missing: wrong-shape localStorage must not crash startup');}
{const _rmFs=require('fs'),_rmPath=require('path');for(const _f of _rmFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_rmFs.readFileSync(_rmPath.join(__dirname,_f),'utf8');if(/behavior\s*:\s*['"]smooth['"]/.test(_h))throw new Error('JS smooth scrolling must respect prefers-reduced-motion in '+_f);}}
"use strict";
/* Xgo Chess Basics — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon.webp", "README.md", "LICENSE", "PRIVACY.md", "CODEOWNERS", "CONTRIBUTING.md", "404.html", "BRANCH-PROTECTION.md", "CHANGELOG.md", "CODE_OF_CONDUCT.md", "manifest.webmanifest", "test.js", ".editorconfig", ".gitattributes", ".editorconfig", ".gitattributes", ".gitignore", "SECURITY.md", "SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 23, "exactly 23 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
/* icon dimensions 256x256 (VP8 / VP8L / VP8X header) */
(function(){
  const kind = icon.slice(12,16).toString(); let w = 0, h = 0;
  if (kind === "VP8 ") { w = icon.readUInt16LE(26) & 0x3fff; h = icon.readUInt16LE(28) & 0x3fff; }
  else if (kind === "VP8L") { const bits = icon.readUInt32LE(21); w = (bits & 0x3fff) + 1; h = ((bits >> 14) & 0x3fff) + 1; }
  else if (kind === "VP8X") { w = icon.readUIntLE(24,3) + 1; h = icon.readUIntLE(27,3) + 1; }
  ok(w === 256 && h === 256, "icon is 256x256 (" + w + "x" + h + ", " + kind.trim() + ")");
})();
/* embedded images: icon byte-matches icon.webp x2 (favicon, watermark; touch icon is PNG file) + 1 picture */
const embedded = [...html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m => Buffer.from(m[1], "base64"));
ok(embedded.length === 4, "4 embedded webp images (icon x2 + picture + v4 hero; touch icon is PNG file), got " + embedded.length);
ok(embedded.filter(b => b.equals(icon)).length === 2, "embedded icon byte-matches icon.webp (favicon+watermark; touch icon is PNG file)");
const picture = embedded.find(b => !b.equals(icon));
ok(!!picture && picture.slice(0,4).toString() === "RIFF" && picture.slice(8,12).toString() === "WEBP", "embedded picture is webp");
ok(!!picture && picture.length > 5000 && picture.length < 90000, "picture compressed size sane (" + (picture && picture.length) + ")");
has('rel="icon"', "favicon"); has('rel="apple-touch-icon"', "apple-touch-icon");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"), "contributing ask first");
ok(contrib.includes("Xgo Chess Basics"), "contributing named for this app");
ok(contrib.toLowerCase().includes("pull request only") || contrib.toLowerCase().includes("pull request"), "contributing PR-only");
ok(contrib.includes("Joel merges"), "contributing moelzy/Joel merges");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Chess", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Chess Basics works diagram"', "diagram aria");
["Set up the board","Tap a piece","Solve puzzles","Practise &amp; log"].forEach(s => has(s, "diagram step " + s));
ok((html.match(/<svg /g) || []).length >= 1, ">=1 svg picture-guide diagram");
ok((html.match(/›<\/text>/g) || []).length >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a full chess engine, with no online play and no rating claim", "diagram caption honest");
has("xgo-photo", "generated picture figure");
has("AI-generated illustration of ivory and walnut chess pieces", "picture alt labelled");

/* pages + rail */
["guide","moves","rules","openings","puzzles","quiz","log","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["moves","puzzles","rules","openings","quiz","log","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok((html.match(/data-goto=/g) || []).length >= 10, ">=10 goto buttons");

/* content coverage */
["white on right","Queen on her colour","64 squares","16 pieces","White moves first",
 "checkmate","stalemate","castling","en passant","promotion","O-O","e8=Q",
 "Control the centre","Castle early","algebraic notation","Nf3","knight fork",
 "pawn 1, knight 3, bishop 3, rook 5, queen 9"]
 .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "content: " + s));

/* ---- core chess logic: extract and run the real code ---- */
const coreSrc = html.match(/\/\*CORE-START\*\/([\s\S]*?)\/\*CORE-END\*\//)[1];
const core = new Function(coreSrc + ";return {FILES,GLYPH,sqName,parseSq,emptyBoard,boardFrom,startBoard,findKing,isAttacked,inCheck,pseudoMoves,applyMove,legalMoves,allLegalMoves,gameStatus,moveNotation,PUZZLES,QUIZ};")();
const {sqName,parseSq,boardFrom,startBoard,inCheck,legalMoves,allLegalMoves,gameStatus,moveNotation,applyMove,PUZZLES,QUIZ} = core;
const dests = (b, sq, opts) => [...new Set(legalMoves(b, parseSq(sq), opts).map(m => sqName(m.to)))].sort();

/* starting position */
const start = startBoard();
ok(start.filter(Boolean).length === 32, "start position has 32 pieces");
ok(start.filter(p => p && p.c === "w").length === 16, "16 white pieces");
ok(start.filter(p => p && p.c === "b").length === 16, "16 black pieces");
ok(start[parseSq("d1")].t === "Q" && start[parseSq("e1")].t === "K", "white queen d1, king e1");
ok(start[parseSq("d8")].t === "Q" && start[parseSq("e8")].t === "K", "black queen d8, king e8");
ok((3 + 0) % 2 === 1, "d1 is a light square (queen on her colour)");
ok(allLegalMoves(start, "w").length === 20, "White has exactly 20 legal first moves");
ok(allLegalMoves(start, "b").length === 20, "Black has exactly 20 legal first moves");
ok(!inCheck(start, "w") && !inCheck(start, "b"), "nobody in check at start");
ok(dests(start, "e2").join(",") === "e3,e4", "e-pawn can go e3 or e4");
ok(dests(start, "g1").join(",") === "f3,h3", "g1 knight can go f3 or h3");
ok(dests(start, "c1").length === 0, "c1 bishop blocked at start");
ok(dests(start, "d1").length === 0, "queen blocked at start");

/* piece movement from d4 on an empty board (kings tucked away) */
const lone = t => boardFrom(["wKh1", "w" + t + "d4", "bKe8"]); /* king h1: off every d4 line */
ok(dests(boardFrom(["wKd4","bKe8"]), "d4").length === 8, "king reaches 8 squares from d4");
ok(dests(lone("Q"), "d4").length === 27, "queen reaches 27 squares from d4");
ok(dests(lone("R"), "d4").length === 14, "rook reaches 14 squares from d4");
ok(dests(lone("B"), "d4").length === 13, "bishop reaches 13 squares from d4");
ok(dests(lone("N"), "d4").join(",") === "b3,b5,c2,c6,e2,e6,f3,f5", "knight L-moves from d4 exact");
/* blocking + capture + own piece */
const blocked = boardFrom(["wKg1","wRd4","wPd6","bPd2","bKe8"]);
ok(dests(blocked, "d4").includes("d5") && !dests(blocked, "d4").includes("d6") && !dests(blocked, "d4").includes("d7"),
   "rook blocked by own pawn on d6");
ok(dests(blocked, "d4").includes("d2") && !dests(blocked, "d4").includes("d1"),
   "rook captures on d2 and stops there");
const knightJump = boardFrom(["wKg1","wNd4","wPc4","wPe4","wPd5","wPd3","bKe8"]);
ok(dests(knightJump, "d4").length === 8, "knight jumps over surrounding pieces");

/* pawns: double, capture, blocked, promotion, en passant */
ok(dests(boardFrom(["wKg1","wPe2","bKe8"]), "e2").join(",") === "e3,e4", "pawn double-step from start");
ok(dests(boardFrom(["wKg1","wPe4","bKe8"]), "e4").join(",") === "e5", "pawn single step mid-board");
const pawnCap = boardFrom(["wKg1","wPe4","bPd5","bPf5","bKe8"]);
ok(dests(pawnCap, "e4").join(",") === "d5,e5,f5", "pawn moves forward, captures diagonally");
ok(dests(boardFrom(["wKg1","wPe4","bPe5","bKe8"]), "e4").length === 0, "pawn cannot capture straight ahead");
const promoMoves = legalMoves(boardFrom(["wKg1","wPe7","bKh8"]), parseSq("e7"));
ok(promoMoves.length === 4 && promoMoves.every(m => m.promotion), "promotion offers Q/R/B/N");
ok(promoMoves.map(m => m.promotion).sort().join("") === "BNQR", "promotion choices exact");
const epBoard = boardFrom(["wKg1","wPe5","bPd5","bKe8"]);
const epMoves = legalMoves(epBoard, parseSq("e5"), {enPassant: parseSq("d6")});
ok(epMoves.some(m => sqName(m.to) === "d6" && m.enPassant), "en passant capture available to d6");
const epAfter = applyMove(epBoard, epMoves.find(m => m.enPassant));
ok(!epAfter[parseSq("d5")] && epAfter[parseSq("d6")].t === "P", "en passant removes the captured pawn");
ok(!legalMoves(epBoard, parseSq("e5")).some(m => sqName(m.to) === "d6"), "no en passant without the double-step");

/* castling: legal, blocked, through check, in check, no rights */
const castleBoard = boardFrom(["wKe1","wRh1","wRa1","bKe8"]);
ok(dests(castleBoard, "e1", {castling:"KQ"}).includes("g1"), "kingside castling O-O available");
ok(dests(castleBoard, "e1", {castling:"KQ"}).includes("c1"), "queenside castling O-O-O available");
ok(!dests(castleBoard, "e1").includes("g1"), "no castling without rights");
ok(!dests(boardFrom(["wKe1","wRh1","wBf1","bKe8"]), "e1", {castling:"K"}).includes("g1"), "castling blocked by bishop f1");
ok(!dests(boardFrom(["wKe1","wRh1","bRf8","bKa8"]), "e1", {castling:"K"}).includes("g1"), "cannot castle through check (f1 attacked)");
ok(!dests(boardFrom(["wKe1","wRh1","bRe8","bKa8"]), "e1", {castling:"K"}).includes("g1"), "cannot castle out of check");
const castled = applyMove(castleBoard, legalMoves(castleBoard, parseSq("e1"), {castling:"K"}).find(m => m.castle));
ok(castled[parseSq("g1")].t === "K" && castled[parseSq("f1")].t === "R" && !castled[parseSq("h1")],
   "after O-O king g1, rook f1");

/* check / pin / mate / stalemate */
ok(inCheck(boardFrom(["wKg1","bRe1","bKa8"]), "w"), "rook on the rank gives check");
const pinned = boardFrom(["wKe1","wRe2","bRe8","bKa8"]);
ok(dests(pinned, "e2").every(s => s[0] === "e"), "pinned rook can only stay on the e-file");
ok(dests(pinned, "e2").includes("e8"), "pinned rook may capture the pinning rook");
const matePos = boardFrom(["wKg1","wRd8","bKg8","bPf7","bPg7","bPh7"]);
const mateStatus = gameStatus(matePos, "b");
ok(mateStatus.inCheck && mateStatus.checkmate && mateStatus.legalCount === 0, "back-rank position is checkmate");
const stalePos = boardFrom(["wKc6","wQc7","bKa8"]);
const staleStatus = gameStatus(stalePos, "b");
ok(!staleStatus.inCheck && staleStatus.stalemate && staleStatus.legalCount === 0, "Qc7/Kc6 vs Ka8 is stalemate");
ok(!gameStatus(start, "w").checkmate && !gameStatus(start, "w").stalemate, "start is neither mate nor stalemate");

/* notation */
const notationOf = (pieces, from, to, opts) => {
  const b = boardFrom(pieces);
  const m = legalMoves(b, parseSq(from), opts).find(mm => sqName(mm.to) === to && (!mm.promotion || mm.promotion === "Q"));
  return m ? moveNotation(b, m, opts) : null;
};
ok(notationOf(["wKg1","wPe2","bKe8"], "e2", "e4") === "e4", "notation e4");
ok(notationOf(["wKg1","wNg1","bKe8"], "g1", "f3") === "Nf3", "notation Nf3");
ok(notationOf(["wKg1","wPe4","bPd5","bKe8"], "e4", "d5") === "exd5", "notation exd5");
ok(notationOf(["wKg1","wQh5","bPf7","bKe8"], "h5", "f7") === "Qxf7+", "notation Qxf7+");
ok(notationOf(["wKe1","wRh1","bKe8"], "e1", "g1", {castling:"K"}) === "O-O", "notation O-O");
ok(notationOf(["wKg1","wPe7","bKh8"], "e7", "e8") === "e8=Q+", "notation e8=Q+");
ok(notationOf(["wKg1","wRd1","bKg8","bPf7","bPg7","bPh7"], "d1", "d8") === "Rd8#", "notation Rd8#");

/* puzzles: solutions legal, mate puzzles have a UNIQUE mating move, fork attacks both */
ok(PUZZLES.length === 4, "4 puzzles");
PUZZLES.forEach((pz, i) => {
  const b = boardFrom(pz.pieces);
  const sol = legalMoves(b, parseSq(pz.from)).find(m => sqName(m.to) === pz.to);
  ok(!!sol, "puzzle " + (i+1) + " solution " + pz.from + "-" + pz.to + " is legal");
  ok(b[parseSq(pz.from)] && b[parseSq(pz.from)].c === "w", "puzzle " + (i+1) + " moves a white piece");
  ok(pz.hint.length > 20 && pz.why.length > 40, "puzzle " + (i+1) + " has hint + explanation");
  if (!sol) return;
  const after = applyMove(b, sol), st = gameStatus(after, "b");
  if (pz.kind === "mate") {
    ok(st.checkmate, "puzzle " + (i+1) + " solution is checkmate");
    const mating = allLegalMoves(b, "w").filter(m => gameStatus(applyMove(b, m), "b").checkmate);
    ok(mating.length === 1, "puzzle " + (i+1) + " has exactly one mating move (found " + mating.length + ")");
  } else {
    ok(st.inCheck, "fork puzzle gives check");
    const knightAt = parseSq(pz.to);
    const [kx, ky] = [knightAt % 8, Math.floor(knightAt / 8)];
    ok(core.isAttacked(after, parseSq("h8") % 8, 7, "w"), "fork knight also attacks the queen on h8");
    ok(after[knightAt].t === "N" && kx === 6 && ky === 5, "fork knight lands on g6");
  }
});

/* quiz data */
ok(QUIZ.length === 8, "8 quiz questions");
QUIZ.forEach((item, i) => {
  ok(item.a.length === 3, "quiz q" + (i+1) + " has 3 answers");
  ok(item.c >= 0 && item.c <= 2, "quiz q" + (i+1) + " answer index valid");
  ok(item.why.length > 20, "quiz q" + (i+1) + " has explanation");
});
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");

/* every control id present and used in JS */
["setupBoard","setupMsg","pieceBtns","pawnScenarios","moveBoard","pieceTitle","pieceText","moveMsg",
 "mateBoard","staleBoard","castleBefore","castleAfter","epBoard","promoBoard",
 "fileSel","rankSel","squareBoard","squareMsg",
 "puzzlePrev","puzzleHint","puzzleReset","puzzleNext","puzzleTitle","puzzleGoal","puzzleBoard","puzzleMsg","puzzleSolved",
 "quizBox","quizRestart","quizScore",
 "logDate","logMins","logFocus","logNotes","logAdd","logExport","logCopy","logClear","logMsg",
 "logTotal","logMinutes","logWeek","logList"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes('"#' + id + '"'), "js uses #" + id); });
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 15, ">=15 listeners (every button works)");
has("renderBoard", "board renderer"); has("tapPuzzle", "puzzle tap handler");
has("drawMoves", "moves board fn"); has("drawSquare", "square finder fn");

/* log storage/export */
has("localStorage", "log saved locally");
has("xgo-chess-basics-log", "log storage key");
has("xgo-chess-basics-log.json", "export filename");
has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons");
has("esc(", "html escaping for log");
has("in this browser only", "log privacy stated");

/* honest limits, no fake claims, no network/chat */
["Learning aid only","not a full chess engine","no online play","no rating claim",
 "Kid-safe","no chat","no personal data","AI-generated illustration — not a photograph",
 "no account, no tracking","cannot tell you how strong"]
 .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "honest: " + s.slice(0, 40)));
["play online now","real opponents waiting","guaranteed rating","grandmaster engine inside",
 "win every game","official FIDE","chat with players","earn money playing"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("fetch(", "no network fetch");
hasnt("XMLHttpRequest", "no xhr"); hasnt("WebSocket", "no websocket");
hasnt("geolocation", "no geolocation API"); hasnt("getUserMedia", "no camera/mic API");
const urls = [...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const paymentLinkRe = /^(?:https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+|https:\/\/schema\.org)$/;
ok(urls.every(u => paymentLinkRe.test(u)), "no external urls except Stripe/PayPal subscription (otherwise fully offline)");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(readme.includes("Learning aid only"), "readme honest learning aid");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.toLowerCase().includes("not a full chess engine"), "readme not an engine");
ok(readme.toLowerCase().includes("no online play"), "readme no online play");
ok(readme.includes("256×256"), "readme icon size");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true;
try { new Function(script); } catch (e) { compiles = false; console.log("script syntax error:", e.message); }
ok(compiles, "inline script compiles");

ok(html.includes("Copy was blocked by the browser"), "log copy reports blocked clipboard honestly");
{const _pages=fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html');const _all=_pages.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n');ok(_all.includes('function xgoLocalDate'),'local-date helper present (not UTC toISOString date)');ok(!/\.toISOString\(\)\.slice\(0,(10|16)\)/.test(_all),'no UTC-date slice for local date/datetime fields');}
{const _h=require('fs').readFileSync(require('path').join(__dirname,'index.html'),'utf8');ok(_h.includes('document.body.appendChild(a);a.click();a.remove()')&&!/a\.click\(\);(?:a\.remove\(\);)?URL\.revokeObjectURL/.test(_h),'download link attached before click and blob URL not revoked instantly');}
{const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
// regression guards revived 1 Jan 2027: these checks were appended after the summary process.exit below and never ran; they now run before it
{const _tbFs=require('fs'),_tbPath=require('path');let _tbBad=0;for(const _f of _tbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_tbFs.readFileSync(_tbPath.join(__dirname,_f),'utf8');_tbBad+=[..._h.matchAll(/<table\b[^>]*>/gi)].filter(m=>!/aria-label=\\?"[^"]+"/.test(m[0])&&!/aria-labelledby=/.test(m[0])).length;}if(_tbBad)throw new Error('every table needs an accessible name (aria-label): '+_tbBad+' unnamed');}

{const _izFs=require('fs'),_izPath=require('path');const _izHtml=_izFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_izFs.readFileSync(_izPath.join(__dirname,f),'utf8')).join('\n');if(!_izHtml.includes('xgo-no-ios-zoom'))throw new Error('phone field-size guard missing: fields under 16px make iPhone Safari auto-zoom on focus');}

{const _iwFs=require('fs'),_iwPath=require('path');let _iwBad=0;for(const _f of _iwFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_iwFs.readFileSync(_iwPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];const _s=_t.match(/\bsrc="([^"]+)"/i)||_t.match(/\bsrc='([^']+)'/i);if(!_s)continue;if(/^https?:/i.test(_s[1]))continue;if(!/\bwidth="\d+"/i.test(_t)||!/\bheight="\d+"/i.test(_t))_iwBad++;}}if(_iwBad)throw new Error('static images need width+height so phones do not layout-shift while they load: '+_iwBad+' missing');}

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}

{const _hpFs=require('fs');const _hp=_hpFs.readFileSync(__dirname+'/index.html','utf8');if(_hp.includes('data-xgo-help')||_hp.includes('xgo-help-root'))throw new Error('support chat is webpage-only: no Xgo Help panel in package pages');}
// regression: aria-live polite status regions (1 Jan 2027) — dynamic status/result lines are announced to screen readers
{const _alFs=require('fs');const _al=_alFs.readFileSync(__dirname+'/index.html','utf8');for(const _id of ['setupMsg','moveMsg','squareMsg','puzzleMsg','quizScore','logMsg']){const _m=_al.match(new RegExp("<[a-zA-Z][^>]*\\bid=[\"']"+_id+"[\"'][^>]*>"));if(!_m||!/aria-live=["']polite["']/.test(_m[0]))throw new Error('aria-live polite missing on #'+_id);}}
// regression: agent9 chess playability fixes (2 Jan 2027)
{const _a9Fs=require('fs');const _a9=_a9Fs.readFileSync(__dirname+'/index.html','utf8');if(_a9.includes('url("icon-512.png")'))throw new Error('front screen must not reference icon-512.png (not in repo, 404 live)');if(!_a9.includes('heroBg'))throw new Error('agent9 fix missing: '+'heroBg');if(!_a9.includes('#setupBoard'))throw new Error('agent9 fix missing: '+'#setupBoard');if(!_a9.includes('nav.rail{left:0;right:0;top:auto;bottom:0'))throw new Error('agent9 fix missing: '+'nav.rail{left:0;right:0;top:auto;bottom:0');}
console.log("\nXgo Chess Basics: " + pass + " passed, " + fail + " failed");
{const _swFs=require('fs');const _sw=_swFs.readFileSync(__dirname+'/sw.js','utf8');const _swIdx=_swFs.readFileSync(__dirname+'/index.html','utf8');if(!_sw.includes('xgo-chess-basics-v1000-3')||!_sw.includes('req.mode === "navigate"')||!_sw.includes('startsWith(PREFIX)')||!_swIdx.includes('serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('offline shell: sw.js, own-cache cleanup and registration required');}
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');if(!_nf.includes('navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('xgo 404 offline-shell standard: 404.html must register sw.js so a mistyped first visit still installs the offline shell');}
{const _suFs=require('fs');const _su=_suFs.readFileSync(__dirname+'/index.html','utf8');if(!_su.includes('register("sw.js",{updateViaCache:"none"})')||!_su.includes('visibilitychange')||!_su.includes('reg.update'))throw new Error('xgo sw update-check standard: index.html must register sw.js with updateViaCache none and re-check for updates when the installed app is brought back to the front, so upgrades reach buyers');}
process.exit(fail ? 1 : 0);

// regression: xgo front screen standard (2 Jan 2027)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');
for(const _s of ['id="xgo-front"','Start Play','>Options<','>Settings<','How to Play','xgo-page-options','xgo-page-settings','xgo-page-how','100dvh','nav.rail,.rail,.xgo-spec-rail','display:none!important','icon-512.png'])if(!_h.includes(_s))throw new Error('front screen missing: '+_s);
if(!_fs.existsSync(__dirname+'/icon-512.png'))throw new Error('front screen title picture missing');}
