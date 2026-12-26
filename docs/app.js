var Ox=Object.create;var xh=Object.defineProperty;var Ux=Object.getOwnPropertyDescriptor;var Fx=Object.getOwnPropertyNames;var Bx=Object.getPrototypeOf,zx=Object.prototype.hasOwnProperty;var Hx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ka=(n,e)=>{for(var t in e)xh(n,t,{get:e[t],enumerable:!0})},Vx=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Fx(e))!zx.call(n,s)&&s!==t&&xh(n,s,{get:()=>e[s],enumerable:!(i=Ux(e,s))||i.enumerable});return n};var Xp=(n,e,t)=>(t=n!=null?Ox(Bx(n)):{},Vx(e||!n||!n.__esModule?xh(t,"default",{value:n,enumerable:!0}):t,n));var cp=Hx((XP,ap)=>{"use strict";var fe={};fe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};fe.localCName=fe.generateIdentifier();fe.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};fe.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};fe.getDescription=function(n){let e=fe.splitSections(n);return e&&e[0]};fe.getMediaSections=function(n){let e=fe.splitSections(n);return e.shift(),e};fe.matchPrefix=function(n,e){return fe.splitLines(n).filter(t=>t.indexOf(e)===0)};fe.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};fe.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};fe.parseIceOptions=function(n){return n.substring(14).split(" ")};fe.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};fe.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};fe.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};fe.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};fe.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};fe.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};fe.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};fe.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};fe.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};fe.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};fe.getMid=function(n){let e=fe.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};fe.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};fe.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:fe.matchPrefix(n+e,"a=fingerprint:").map(fe.parseFingerprint)}};fe.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};fe.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};fe.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?fe.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};fe.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};fe.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};fe.getCryptoParameters=function(n,e){return fe.matchPrefix(n+e,"a=crypto:").map(fe.parseCryptoLine)};fe.getIceParameters=function(n,e){let t=fe.matchPrefix(n+e,"a=ice-ufrag:")[0],i=fe.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};fe.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};fe.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=fe.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=fe.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=fe.parseRtpMap(a),l=fe.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?fe.parseFmtp(l[0]):{},c.rtcpFeedback=fe.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(fe.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}fe.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(fe.parseExtmap(r))});let s=fe.matchPrefix(n,"a=rtcp-fb:* ").map(fe.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};fe.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=fe.writeRtpMap(s),t+=fe.writeFmtp(s),t+=fe.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=fe.writeExtmap(s)}),t};fe.parseRtpEncodingParameters=function(n){let e=[],t=fe.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=fe.matchPrefix(n,"a=ssrc:").map(u=>fe.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=fe.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&a&&(h.rtx={ssrc:a}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&o&&e.push({ssrc:o});let l=fe.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};fe.parseRtcpParameters=function(n){let e={},t=fe.matchPrefix(n,"a=ssrc:").map(r=>fe.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=fe.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=fe.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};fe.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};fe.parseMsid=function(n){let e,t=fe.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=fe.matchPrefix(n,"a=ssrc:").map(s=>fe.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};fe.parseSctpDescription=function(n){let e=fe.parseMLine(n),t=fe.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=fe.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=fe.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};fe.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};fe.generateSessionId=function(){return Math.random().toString().substr(2,22)};fe.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=fe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};fe.getDirection=function(n,e){let t=fe.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?fe.getDirection(e):"sendrecv"};fe.getKind=function(n){return fe.splitLines(n)[0].split(" ")[0].substring(2)};fe.isRejected=function(n){return n.split(" ",2)[1]==="0"};fe.parseMLine=function(n){let t=fe.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};fe.parseOLine=function(n){let t=fe.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};fe.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=fe.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof ap=="object"&&(ap.exports=fe)});var gt,Zp,Gx,ts,vh,ic,jp,ec,Jp,bh,yh,Wx,ho=Symbol.for("pv"),sc={},rc=[],$x=/^m(i|n|o|s|text|space)$/,Kp=Array.isArray,Mh=rc.slice,Ps=Object.assign;function Rs(n){n&&n.parentNode&&n.remove()}function Qp(n,e,t){var i,s,r,o={},a=arguments.length;for(r in e)r=="key"?i=e[r]:r=="ref"&&typeof n!="function"?s=e[r]:o[r]=e[r];return a>2&&(o.children=a>3?Mh.call(arguments,2):t),uo(n,o,i,s,null)}function uo(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ho,__v:s||++Zp,__i:-1,__u:0};return!s&&gt.vnode&&gt.vnode(r),r}function oc(n){return n.children}function tc(n,e){this.props=n,this.context=e,this.__g=0}function Is(n,e){if(e!=null){for(var t;e<n.__k.length;e++)if((t=n.__k[e])&&t.__e)return t.__e;if(typeof n.type!="function"||n.props.__P)return null}return n.__&&Is(n.__,n.__i+1)}function qp(n){(8&n.__g||(n.__g|=8,ts.push(n),ic++))&&vh==gt.debounceRendering||((vh=gt.debounceRendering)||queueMicrotask)(em)}function em(){try{for(var n,e,t,i,s,r,o,a=1;ts.length;)if(gt.__k&&gt.__k(),ts.length>a&&ts.sort(jp),n=ts.shift(),a=ts.length,n&&8&n.__g&&(s=n.__P)&&(i=(e=n.__v).__e,r=[],o=[],(t=Ps({constructor:ho},e)).__v=e.__v+1,gt.vnode&&gt.vnode(t),Sh(s,t,e,n.__n,s.namespaceURI,32&e.__u?[i]:null,r,i||Is(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,sm(r,t,o),e.__=e.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(ic=ts.length)&&(vh||queueMicrotask)(em)}}function tm(n,e,t,i,s,r,o,a,c,l,u){var h,f,d,p,x,g,_,y=i.__k||rc;for(Kp(e)||(e=[e]),c=Xx(t,e,y,c,g=e.length),h=0;h<g;h++)(d=t.__k[h])!=null&&(f=~d.__i&&y[d.__i]||sc,d.__i=h,_=Sh(n,d,f,s,r,o,a,c,l,u),p=d.__e,(f.ref!=d.ref||8&f.__u)&&(f.ref&&wh(f.ref,null,d,f),d.ref&&u.push(d.ref,d.__c||p,d)),x=x||p,!(4&d.__u)||d.__v&&c&&c==f.__e&&typeof d.type=="function"?typeof d.type=="function"&&_!==void 0?c=_:p&&(c=p.nextSibling):c=nm(d,c,n,!f.__v),f.__&&(f.__=f.__e=null),d.__u&=-21);return t.__e=x,c}function Xx(n,e,t,i,s){var r,o,a,c,l,u,h,f,d,p=t.length,x=p,g=0,_=0,y=n.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=y[r]=uo(null,o):Kp(o)?o=y[r]=uo(oc,{children:o}):o.constructor===ho&&o.__b?o=y[r]=uo(o.type,o.props,o.key,o.ref,o.__v):y[r]=o,c=r+g,o.__=n,o.__b=n.__b+1,a=null,~(l=o.__i=qx(o,t,c,x))&&(x--,(a=t[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(s>p?g--:s<p&&g++),typeof o.type!="function"&&(o.__u|=4))):y[r]=null;if(_){for(u=[],h=[],r=0;r<s;r++)if((o=y[r])&&16&o.__u){for(g=0,f=u.length;g<f;)u[d=g+f>>1]<o.__i?g=d+1:f=d;u[g]=o.__i,h[r]=g+1}for(g=u.length;r--;)h[r]&&(h[r]==g?g--:y[r].__u|=4)}if(x)for(r=0;r<p;r++)!(a=t[r])||2&a.__u||(a.__e==i&&(i=Is(a)),Th(a,a));return i}function nm(n,e,t,i){var s,r,o,a,c;if(typeof n.type=="function"){if(n.props.__P)return e;if(s=n.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=n,e=nm(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=Is(n))&&!e.parentNode&&(e=null),a=n.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(a!=c&&(!i&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function qx(n,e,t,i){var s,r=n.key,o=n.type,a=e[t],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return t;if(i>(c?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Yp(n,e,t){t==null&&(t=""),e[0]=="-"?n.setProperty(e,t):n[e]=t}function Qa(n,e,t,i,s){var r,o;if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||Yp(n.style,e);if(t)for(e in t)i&&t[e]===i[e]||Yp(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(n.__e||(n.__e={}))[e]=t,t&&typeof i=="function"||(o=yh[e]||(yh[e]=Yx(e)),(n.__a||(n.__a={}))[e]=bh,r=e!=(e=e.replace(Jp,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?n.addEventListener(e,o,r):n.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{return void(n[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t)}}function Yx(n){return function(e){var t=this.__e;if(t){if(t=t[n],e[ec]==null)e[ec]=bh++;else if(e[ec]<this.__a[n])return;return t(gt.event?gt.event(e):e)}}}function Sh(n,e,t,i,s,r,o,a,c,l){var u,h,f,d,p,x,g,_,y,b,S,E,M,m,v,T,w,R,L=e.type;if(e.constructor!==ho)return null;128&t.__u&&(c=32&t.__u,u=t.__c.__z)&&(e.__u|=c,h=r=[],u.nodeType==8?a=nc(u,r):r.push(u),a=r[0]||a),(u=gt.__b)&&u(e);e:if(typeof L=="function"){f=o.length;try{if(_=e.props,y=(u=L.prototype)&&u.render,b=(u=L.contextType)&&i[u.__c],S=u?b?b.props.value:u.__:i,(d=t.__c)?(e.__c=d,2&d.__g&&(d.__g|=1)):(y?e.__c=d=new L(_,S):(e.__c=d=new tc(_,S),d.constructor=L,d.render=jx),b&&b.sub(d),d.state||(d.state={}),d.__n=i,d.__g|=8,d.__h=[],d.__k=[]),y&&(d.__s||(d.__s=d.state),L.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Ps({},d.__s)),Ps(d.__s,L.getDerivedStateFromProps(_,d.__s)))),p=d.props,x=d.state,d.__v=e,t.__c){if(_!==p&&y&&!L.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(_,S),e.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(_,d.__s,S)===!1){e.__v!=t.__v&&(d.props=_,d.state=d.__s,d.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(I){I&&(I.__=e)}),rc.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Is(t);break e}d.componentWillUpdate&&d.componentWillUpdate(_,d.__s,S),y&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(p,x,g)})}else y&&!L.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),y&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=S,d.props=_,d.__P=n,d.__g&=-5,E=gt.__r,M=y?1:25;do d.__g&=-9,E&&E(e),u=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--M);y&&(rc.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(i=Ps({},i,d.getChildContext())),y&&t.__c&&d.getSnapshotBeforeUpdate&&(g=d.getSnapshotBeforeUpdate(p,x)),m=u&&u.type===oc&&u.key==null?u.props.children:u,_.__P&&(u=a,s=(n=_.__P).namespaceURI,c=r=null,t.props&&t.props.__P!=n&&(t.__k.some(function(I){I&&Th(I,I)}),t.__k=null),a=t.__k&&Is(t,0)),a=tm(n,m,e,t,i,s,r,o,a,c,l),_.__P&&(e.__e=null,a=u),e.__u&=-161,h&&h.some(Rs),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(I){if(o.length=f,e.__v=null,c||r)if(I&&I.then){if(e.__u|=128|c,r){for(~(w=r.indexOf(a||void 0))||(w=r.length);(R=r[w-1])&&R.nodeType==8;)w--;for(;w<r.length;w++)if(R=r[w])if(r[w]=null,v){if(R==T)break}else{if(R.nodeType!=8)break;R.data.startsWith("$s")&&(T=nc(v=R))}}if(!v){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;v=a}(u=nc(v=e.__c.__z||(e.__c.__z=v)))?(e.__e=v,a=u):e.__e=a,a=a&&a.nextSibling}else r&&r.some(Rs);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(k){k&&(k.__=e)}),I&&I.then||im(e),(u=t.__c)&&u.__v!=e&&((e.__c=u).__v=e),gt.__e(I,e,t)}}else a=e.__e=Zx(t.__e,e,t,i,s,r,o,c,l,n);return(u=gt.diffed)&&u(e),a}function nc(n,e){if(n&&n.nodeType==8&&n.data.startsWith("$s"))for(var t=1;n=n.nextSibling;){if(n.nodeType==8){if(n.data.startsWith("$s"))t++;else if(n.data.startsWith("/$s")&&!--t)return n}e&&e.push(n)}}function im(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(im))}function sm(n,e,t){for(var i=0;i<t.length;)wh(t[i++],t[i++],t[i++]);gt.__c&&gt.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(r){r.call(s)})}catch(r){gt.__e(r,s.__v)}})}function Zx(n,e,t,i,s,r,o,a,c,l){var u,h,f,d,p,x,g,_,y=t.props||sc,b=e.props,S=e.type;if(S=="svg"?s="http://www.w3.org/2000/svg":S=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((p=r[u])&&(S?p.localName==S:p.nodeType==3)){n=p,r[u]=null;break}}if(!n){if(_=l.ownerDocument||document,!S)return _.createTextNode(b);n=_.createElementNS(s,S,b.is?b:l),a&&(gt.__m&&gt.__m(e,r),a=!1),r=null}if(S){if(l=S=="template"&&n.content||n,r=S=="textarea"&&b.defaultValue!=null?null:r&&Mh.call(l.childNodes),!a&&r)for(y={},u=0;u<n.attributes.length;u++)y[(p=n.attributes[u]).name]=p.value;for(u in y)p=y[u],u=="dangerouslySetInnerHTML"?f=p:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||Qa(n,u,null,p,s);for(u in b)p=b[u],u=="children"?d=p:u=="dangerouslySetInnerHTML"?h=p:u=="value"?x=p:u=="checked"?g=p:a&&typeof p!="function"||y[u]===p||Qa(n,u,p,y[u],s);h?(a||f&&(h.__html==f.__html||h.__html==n.innerHTML)||(n.innerHTML=h.__html),e.__k=[]):(f&&(n.textContent=""),(S=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&$x.test(S))&&(s="http://www.w3.org/1999/xhtml"),tm(l,d,e,t,i,s,r,o,r?r[0]:t.__k&&Is(t,0),a,c),r&&r.some(Rs)),a&&S!="textarea"||(u="value",S=="progress"&&x==null?n.removeAttribute(u):x==null||x===n[u]&&(S!="progress"||x)||Qa(n,u,x,y[u],s),u="checked",g!=null&&g!=n[u]&&Qa(n,u,g,y[u],s))}else y===b||a&&n.data==b||(n.data=b);return n}function wh(n,e,t,i){try{typeof n=="function"?e?e.__x=n(e)||1:i&&(i=i.__c||i.__e)&&(e=i.__x)&&(i.__x=null,typeof e=="function"?e():n(null)):n.current=e}catch(s){gt.__e(s,t)}}function Th(n,e,t){var i,s,r,o;if(gt.unmount&&gt.unmount(n),!(i=n.ref)||i.current&&i.current!=n.__e||wh(i,null,e,n),i=n.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(a){gt.__e(a,e)}i.__P=i.__n=null}if(i=n.__k)for(o=0;o<i.length;o++)i[o]&&Th(i[o],e,typeof n.type!="function"||t&&!n.props.__P);t||((i=n.__c)&&(i=i.__z)&&(s=nc(i,r=[]))&&(i==n.__e&&r.some(Rs),Rs(s),Rs(i)),Rs(n.__e)),n.__e=n.__c=n.__=null}function jx(n,e,t){return this.constructor(n,t)}function Eh(n,e){var t,i,s,r;gt.__&&gt.__(n,e),e.nodeType==9&&(e=e.documentElement),i=(t=n&&32&n.__u)?null:e.__k,e.__k=uo(oc,{children:[n]}),s=[],r=[],Sh(e,e.__k,i||sc,sc,e.namespaceURI,i?null:e.firstChild?Mh.call(e.childNodes):null,s,i?i.__e:e.firstChild,t,r),sm(s,e.__k,r),e.__k.props.children=null}gt={__e:function(n,e,t,i){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(n)),s.componentDidCatch&&(s.componentDidCatch(n,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){n=a}}throw ic=0,n}},Zp=0,Gx=function(n){return n!=null&&n.constructor===ho},tc.prototype.setState=function(n,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Ps({},this.state)),typeof n=="function"&&(n=n(Ps({},t),this.props)),n&&(Ps(t,n),this.__v&&(e&&this.__k.push(e),qp(this)))},tc.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),qp(this))},tc.prototype.render=oc,ts=[],ic=0,jp=function(n,e){return n.__v.__b-e.__v.__b},ec=Symbol(),Jp=/(PointerCapture)$|Capture$/i,bh=0,yh={},Wx=0;var Hm=0,lf=1,Vm=2;var Vs=1,Gm=2,Br=3,hs=0,ln=1,Ci=2,Xi=0,zr=1,fs=2,uf=3,hf=4,Wm=5;var Gs=100,$m=101,Xm=102,qm=103,Ym=104,Zm=200,jm=201,Jm=202,Km=203,ff=204,df=205,Qm=206,e0=207,t0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,Uc=0,Fc=1,Bc=2,wr=3,zc=4,Hc=5,Vc=6,Gc=7,pf=0,c0=1,l0=2,Ri=0,Jo=1,Ko=2,Qo=3,ea=4,ta=5,na=6,Ws=7;var mf=300,qi=301,ds=302,ia=303,sa=304,Wc=1e3,Mi=1001,$c=1002,At=1003,vl=1004;var gf=1005;var an=1006,u0=1007;var $s=1008;var Pn=1009,_f=1010,xf=1011,Hr=1012,yl=1013,li=1014,Sn=1015,Zt=1016,bl=1017,Ml=1018,Xs=1020,vf=35902,yf=35899,bf=1021,Mf=1022,ui=1023,wi=1026,Pi=1027,Sl=1028,wl=1029,ps=1030,Tl=1031;var El=1033,ra=33776,oa=33777,aa=33778,ca=33779,Al=35840,Cl=35841,Rl=35842,Pl=35843,Il=36196,kl=37492,Ll=37496,Dl=37488,Nl=37489,la=37490,Ol=37491,Ul=37808,Fl=37809,Bl=37810,zl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,$l=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,jl=37821,Jl=36492,Kl=36494,Ql=36495,eu=36283,tu=36284,ua=36285,nu=36286;var So=2300,Xc=2301,Nc=2302,Kh=2303,Qh=2400,ef=2401,tf=2402;var h0=3200;var iu=0,f0=1,Yi="",Bn="srgb",wo="srgb-linear",To="linear",at="srgb";var Oc=7680;var d0=519,p0=512,m0=513,g0=514,Sf=515,_0=516,x0=517,wf=518,Tf=519,v0=35044;var Ef="300 es",qn=2e3,Tr=2001;function Jx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Kx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kx.Float16Array=Float16Array);function Qx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){let n=Eo("canvas");return n.style.display="block",n}var rm={},Er=null;function Af(...n){let e="THREE."+n.shift();Er?Er("log",e,...n):console.log(e,...n)}function b0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=b0(n);let e="THREE."+n.shift();if(Er)Er("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=b0(n);let e="THREE."+n.shift();if(Er)Er("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Si(...n){let e=n.join(" ");e in rm||(rm[e]=!0,We(...n))}function M0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var S0={[Uc]:Uc,[Bc]:Vc,[zc]:zc,[wr]:Hc,[Fc]:Fc,[Vc]:Bc,[Gc]:Gc,[Hc]:wr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],om=1234567,vo=Math.PI/180,Ar=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function Cf(n,e){return(n%e+e)%e}function ev(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tv(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function nv(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function iv(n,e=1){return e-Math.abs(Cf(n,e*2)-e)}function sv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ov(n,e){return n+Math.floor(Math.random()*(e-n+1))}function av(n,e){return n+Math.random()*(e-n)}function cv(n){return n*(.5-Math.random())}function lv(n){n!==void 0&&(om=n);let e=om+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uv(n){return n*vo}function hv(n){return n*Ar}function fv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ha(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*u,a*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function w0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function T0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var jn={DEG2RAD:vo,RAD2DEG:Ar,generateUUID:Vr,clamp:Ze,euclideanModulo:Cf,mapLinear:ev,inverseLerp:tv,lerp:yo,damp:nv,pingpong:iv,smoothstep:sv,smootherstep:rv,randInt:ov,randFloat:av,randFloatSpread:cv,seededRandom:lv,degToRad:uv,radToDeg:hv,isPowerOfTwo:fv,ceilPowerOfTwo:dv,floorPowerOfTwo:ha,setQuaternionFromProperEuler:pv,normalize:T0,denormalize:w0},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||c!==f||l!==d||u!==p){let g=c*f+l*d+u*p+h*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let _=1-a;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);_=Math.sin(_*y)/b,a=Math.sin(a*y)/b,c=c*_+f*a,l=l*_+d*a,u=u*_+p*a,h=h*_+x*a}else{c=c*_+f*a,l=l*_+d*a,u=u*_+p*a,h=h*_+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new O,am=new Yn,Xe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],_=s[6],y=s[1],b=s[4],S=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*x+a*y+c*E,r[3]=o*g+a*b+c*M,r[6]=o*_+a*S+c*m,r[1]=l*x+u*y+h*E,r[4]=l*g+u*b+h*M,r[7]=l*_+u*S+h*m,r[2]=f*x+d*y+p*E,r[5]=f*g+d*b+p*M,r[8]=f*_+d*S+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(e,t)),this}rotate(e){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-e)),this}translate(e,t){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Xe,cm=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lm=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mv(){let n={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wo]:{primaries:e,whitePoint:i,transfer:To,toXYZ:cm,fromXYZ:lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:at,toXYZ:cm,fromXYZ:lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var et=mv();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=Eo("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gv=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rh(s[o].image)):r.push(Rh(s[o]))}else r=Rh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var _v=0,Ph=new O,Rn=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=an,o=$s,a=ui,c=Pn,l=n.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=Vr(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wc:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wc:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=mf;Rn.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,S=(d+1)/2,E=(_+1)/2,M=(u+f)/4,m=(h+x)/4,v=(p+g)/4;return b>S&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=m/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=M/s,r=v/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=v/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Yc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ao=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,p,x,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=h,_[14]=f,_[3]=d,_[7]=p,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ur.setFromMatrixColumn(e,0).length(),r=1/ur.setFromMatrixColumn(e,1).length(),o=1/ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xv,e,vv)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(i,Un),ns.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(i,Un)),ns.normalize(),ac.crossVectors(Un,ns),s[0]=ns.x,s[4]=ac.x,s[8]=Un.x,s[1]=ns.y,s[5]=ac.y,s[9]=Un.y,s[2]=ns.z,s[6]=ac.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],_=i[14],y=i[3],b=i[7],S=i[11],E=i[15],M=s[0],m=s[4],v=s[8],T=s[12],w=s[1],R=s[5],L=s[9],I=s[13],k=s[2],U=s[6],Y=s[10],N=s[14],Z=s[3],H=s[7],$=s[11],ee=s[15];return r[0]=o*M+a*w+c*k+l*Z,r[4]=o*m+a*R+c*U+l*H,r[8]=o*v+a*L+c*Y+l*$,r[12]=o*T+a*I+c*N+l*ee,r[1]=u*M+h*w+f*k+d*Z,r[5]=u*m+h*R+f*U+d*H,r[9]=u*v+h*L+f*Y+d*$,r[13]=u*T+h*I+f*N+d*ee,r[2]=p*M+x*w+g*k+_*Z,r[6]=p*m+x*R+g*U+_*H,r[10]=p*v+x*L+g*Y+_*$,r[14]=p*T+x*I+g*N+_*ee,r[3]=y*M+b*w+S*k+E*Z,r[7]=y*m+b*R+S*U+E*H,r[11]=y*v+b*L+S*Y+E*$,r[15]=y*T+b*I+S*N+E*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],_=e[15],y=c*d-l*f,b=a*d-l*h,S=a*f-c*h,E=o*d-l*u,M=o*f-c*u,m=o*h-a*u;return t*(x*y-g*b+_*S)-i*(p*y-g*E+_*M)+s*(p*b-x*E+_*m)-r*(p*S-x*M+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],_=e[15],y=t*a-i*o,b=t*c-s*o,S=t*l-r*o,E=i*c-s*a,M=i*l-r*a,m=s*l-r*c,v=u*x-h*p,T=u*g-f*p,w=u*_-d*p,R=h*g-f*x,L=h*_-d*x,I=f*_-d*g,k=y*I-b*L+S*R+E*w-M*T+m*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/k;return e[0]=(a*I-c*L+l*R)*U,e[1]=(s*L-i*I-r*R)*U,e[2]=(x*m-g*M+_*E)*U,e[3]=(f*M-h*m-d*E)*U,e[4]=(c*w-o*I-l*T)*U,e[5]=(t*I-s*w+r*T)*U,e[6]=(g*S-p*m-_*b)*U,e[7]=(u*m-f*S+d*b)*U,e[8]=(o*L-a*w+l*v)*U,e[9]=(i*w-t*L-r*v)*U,e[10]=(p*M-x*S+_*y)*U,e[11]=(h*S-u*M-d*y)*U,e[12]=(a*T-o*R-c*v)*U,e[13]=(t*R-i*T+s*v)*U,e[14]=(x*b-p*E-g*y)*U,e[15]=(u*E-h*b+f*y)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,x=o*u,g=o*h,_=a*h,y=c*l,b=c*u,S=c*h,E=i.x,M=i.y,m=i.z;return s[0]=(1-(x+_))*E,s[1]=(d+S)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(f+_))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+b)*m,s[9]=(g-y)*m,s[10]=(1-(f+x))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ur.set(s[0],s[1],s[2]).length(),a=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let l=1/o,u=1/a,h=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===qn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===qn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Tr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ur=new O,ii=new ct,xv=new O(0,0,0),vv=new O(1,1,1),ns=new O,ac=new O,Un=new O,um=new ct,hm=new Yn,Ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(um,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hm.setFromEuler(this),this.setFromQuaternion(hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yv=0,fm=new O,hr=new Yn,Ui=new ct,cc=new O,fo=new O,bv=new O,Mv=new Yn,dm=new O(1,0,0),pm=new O(0,1,0),mm=new O(0,0,1),gm={type:"added"},Sv={type:"removed"},fr={type:"childadded",child:null},Ih={type:"childremoved",child:null},kh=!0,Lh=!0,cn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ei,i=new Yn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=kh,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(pm,e)}rotateZ(e){return this.rotateOnAxis(mm,e)}translateOnAxis(e,t){return fm.copy(e).applyQuaternion(this.quaternion),this.position.add(fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(pm,e)}translateZ(e){return this.translateOnAxis(mm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cc.copy(e):cc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(fo,cc,this.up):Ui.lookAt(cc,fo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ui),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gm),fr.child=e,this.dispatchEvent(fr),fr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sv),Ih.child=e,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gm),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,bv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,Mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=e}};cn.DEFAULT_UP=new O(0,1,0);var Gt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),_=this._getHandJoint(l,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Cf(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Dh(o,r,e+1/3),this.g=Dh(o,r,e),this.b=Dh(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let i=E0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return et.workingToColorSpace(dn.copy(this),e),Math.round(Ze(dn.r*255,0,255))*65536+Math.round(Ze(dn.g*255,0,255))*256+Math.round(Ze(dn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Bn){et.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(ks),si.s===0&&(si.h=ks.h),ks.s===0&&(ks.h=si.h);let i=yo(si.h,ks.h,t),s=yo(si.s,ks.s,t),r=yo(si.l,ks.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new ve;ve.NAMES=E0;var Co=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ro=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new O,Fi=new O,Nh=new O,Bi=new O,dr=new O,pr=new O,_m=new O,Oh=new O,Uh=new O,Fh=new O,Bh=new bt,zh=new bt,Hh=new bt,Po=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Fi.subVectors(i,t),Nh.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Fi),c=ri.dot(Nh),l=Fi.dot(Fi),u=Fi.dot(Nh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Bh.setScalar(0),zh.setScalar(0),Hh.setScalar(0),Bh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(zh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Fi.subVectors(e,t),ri.cross(Fi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),pr.subVectors(r,i),Oh.subVectors(e,i);let c=dr.dot(Oh),l=pr.dot(Oh);if(c<=0&&l<=0)return t.copy(i);Uh.subVectors(e,s);let u=dr.dot(Uh),h=pr.dot(Uh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(dr,o);Fh.subVectors(e,r);let d=dr.dot(Fh),p=pr.dot(Fh);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(pr,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return _m.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(_m,a);let _=1/(g+x+f);return o=x*_,a=f*_,t.copy(i).addScaledVector(dr,o).addScaledVector(pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lc.copy(i.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(po),uc.subVectors(this.max,po),mr.subVectors(e.a,po),gr.subVectors(e.b,po),_r.subVectors(e.c,po),!Vh(Tv,mr,gr,_r,uc)))return!1;is.subVectors(gr,mr),ss.subVectors(_r,gr),Ls.subVectors(mr,_r);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ls.z,Ls.y,is.z,0,-is.x,ss.z,0,-ss.x,Ls.z,0,-Ls.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ls.y,Ls.x,0];return Vh(t,mr,gr,_r,uc)?(hc.crossVectors(is,ss),t=[hc.x,hc.y,hc.z],Vh(t,mr,gr,_r,uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new O,new O,new O,new O,new O,new O,new O,new O],oi=new O,lc=new Ai,mr=new O,gr=new O,_r=new O,is=new O,ss=new O,Ls=new O,po=new O,uc=new O,hc=new O,Ds=new O,Tv=[1,0,0,0,1,0,0,0,1];function Vh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=e.dot(Ds),l=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Vt=new O,fc=new we,Ev=0,Wt=class extends Ti{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ev++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=v0,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?Rf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):w0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):T0(e,this.array)}};var Us=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fs=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Av=new Ai,mo=new O,Gh=new O,ci=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Av.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Gh)),this.expandByPoint(mo.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cv=0,Xn=new ct,Wh=new cn,xr=new O,Fn=new Ai,go=new Ai,yi=new O,dc=new O,pc=new O,Lt=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jx(e)?Fs:Us)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(dc.addVectors(this.boundingBox.min,Fn.min),pc.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(dc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(dc.addVectors(Fn.min,go.min),pc.addVectors(Fn.max,go.max),Fn.expandByPoint(dc),Fn.expandByPoint(pc)):(Fn.expandByPoint(go.min),Fn.expandByPoint(go.max))}Fn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)yi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yi.fromBufferAttribute(a,l),c&&(xr.fromBufferAttribute(e,l),yi.add(xr)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new O,c[T]=new O;let u=new O,h=new O,f=new O,d=new we,p=new we,x=new we,g=new O,_=new O;function y(T,w,R){l[T]=l[w]=l[R]=1,u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,R),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),_.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),a[T].add(g),a[w].add(g),a[R].add(g),c[T].add(_),c[w].add(_),c[R].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,w=b.length;T<w;++T){let R=b[T],L=R.start,I=R.count;for(let k=L,U=Math.min(e.count,L+I);k<U;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new O,E=new O,M=new O,m=new O;function v(T){M.fromBufferAttribute(s,T),m.copy(M);let w=a[T];S.copy(w),S.sub(M.multiplyScalar(M.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),E.crossVectors(m,w);let L=E.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,L)}for(let T=0,w=i.count;T<w;++T)l[T]&&v(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let _=0;_<u;_++)f[p++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new O,Rv=new O,Pv=new Xe,ai=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$h.subVectors(i,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pv.getNormalMatrix(e),s=this.coplanarPoint($h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iv=0,Gi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=zr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ff,this.blendDst=df,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oc,this.stencilZFail=Oc,this.stencilZPass=Oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new O,Xh=new O,mc=new O,gc=new O,Ir=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Xh.copy(e).add(t).multiplyScalar(.5),mc.copy(t).sub(e).normalize(),gc.copy(this.origin).sub(Xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mc),a=gc.dot(this.direction),c=-gc.dot(mc),l=gc.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xh).addScaledVector(mc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,_=i.x-o.x,y=i.y-o.y,b=i.z-o.z,S=Math.abs(c),E=Math.abs(l),M=Math.abs(u),m,v,T,w,R,L,I,k,U,Y,N,Z;if(S>=E&&S>=M?(T=c,L=h,U=p,Z=_,c>=0?(m=l,v=u,w=f,R=d,I=x,k=g,Y=y,N=b):(m=u,v=l,w=d,R=f,I=g,k=x,Y=b,N=y)):E>=M?(T=l,L=f,U=x,Z=y,l>=0?(m=u,v=c,w=d,R=h,I=g,k=p,Y=b,N=_):(m=c,v=u,w=h,R=d,I=p,k=g,Y=_,N=b)):(T=u,L=d,U=g,Z=b,u>=0?(m=c,v=l,w=h,R=f,I=p,k=x,Y=_,N=y):(m=l,v=c,w=f,R=h,I=x,k=p,Y=y,N=_)),T===0)return null;let H=m/T,$=v/T,ee=1/T,he=w-H*L,Te=R-$*L,G=I-H*U,me=k-$*U,re=Y-H*Z,Pe=N-$*Z,ge=re*me-Pe*G,He=he*Pe-Te*re,st=G*Te-me*he;if(s){if(ge<0||He<0||st<0)return null}else if((ge<0||He<0||st<0)&&(ge>0||He>0||st>0))return null;let Ue=ge+He+st;if(Ue===0)return null;let nt=ee*(ge*L+He*U+st*Z);return(Ue>0?nt<0:nt>0)?null:this.at(nt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kr=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xm=new ct,Ns=new Ir,_c=new ci,vm=new O,xc=new O,vc=new O,yc=new O,ym=new O,bm=new O,Mm=new O,bc=new we,Mc=new we,Sc=new we,qh=new bt,wc=new bt,Sm=new O,Tc=new O,wt=class extends cn{constructor(e=new Lt,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){wc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(qh.fromBufferAttribute(o[l],t),a?wc.addScaledVector(qh,h):wc.addScaledVector(qh.sub(i),h))}i.add(wc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(_c.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(_c,vm)===null||Ns.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(xm.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(xm),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],_=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,E=b;S<E;S+=3){let M=a.getX(S),m=a.getX(S+1),v=a.getX(S+2);s=Ec(this,_,e,i,l,u,h,M,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,_=x;g<_;g+=3){let y=a.getX(g),b=a.getX(g+1),S=a.getX(g+2);s=Ec(this,o,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],_=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,E=b;S<E;S+=3){let M=S,m=S+1,v=S+2;s=Ec(this,_,e,i,l,u,h,M,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,_=x;g<_;g+=3){let y=g,b=g+1,S=g+2;s=Ec(this,o,e,i,l,u,h,y,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function kv(n,e,t,i,s,r,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===hs,a),c===null)return null;Tc.copy(a),Tc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Tc);return l<t.near||l>t.far?null:{distance:l,point:Tc.clone(),object:n}}function Ec(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,xc),n.getVertexAttribute("position",c,vc),n.getVertexAttribute("position",l,yc);let u=kv(n,e,t,i,xc,vc,yc,Sm);if(u){let h=new O;Po.getBarycoord(Sm,xc,vc,yc,h),s&&(n.getVertexAttribute("uv",a,bc),n.getVertexAttribute("uv",c,Mc),n.getVertexAttribute("uv",l,Sc),u.uv=new we().addScaledVector(bc,h.x).addScaledVector(Mc,h.y).addScaledVector(Sc,h.z)),r&&(n.getVertexAttribute("uv1",a,bc),n.getVertexAttribute("uv1",c,Mc),n.getVertexAttribute("uv1",l,Sc),u.uv1=new we().addScaledVector(bc,h.x).addScaledVector(Mc,h.y).addScaledVector(Sc,h.z)),o&&(n.getVertexAttribute("normal",a,ym),n.getVertexAttribute("normal",c,bm),n.getVertexAttribute("normal",l,Mm),u.normal=new O().addScaledVector(ym,h.x).addScaledVector(bm,h.y).addScaledVector(Mm,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};Po.getNormal(xc,vc,yc,f.normal),u.face=f,u.barycoord=h}return u}var Bs=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=At,u=At,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new ct,wm=new ct,Ac=[],Tm=new Ai,Lv=new ct,_o=new wt,xo=new ci,Dr=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),Tm.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),xo.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),wm.multiplyMatrices(i,vr),_o.matrixWorld=wm,_o.raycast(e,Ac);for(let o=0,a=Ac.length;o<a;o++){let c=Ac[o];c.instanceId=r,c.object=this,t.push(c)}Ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Sl,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new ci,Dv=new we(.5,.5),Cc=new O,os=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],_=r[11],y=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,_-p,E-y).normalize(),s[1].setComponents(l+o,d+u,_+p,E+y).normalize(),s[2].setComponents(l+a,d+h,_+x,E+b).normalize(),s[3].setComponents(l-a,d-h,_-x,E-b).normalize(),i)s[4].setComponents(c,f,g,S).normalize(),s[5].setComponents(l-c,d-f,_-g,E-S).normalize();else if(s[4].setComponents(l-c,d-f,_-g,E-S).normalize(),t===qn)s[5].setComponents(l+c,d+f,_+g,E+S).normalize();else if(t===Tr)s[5].setComponents(c,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Dv.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cc.x=s.normal.x>0?e.max.x:e.min.x,Cc.y=s.normal.y>0?e.max.y:e.min.y,Cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Em=new ct,jc=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new os),i[s].setFromProjectionMatrix(Em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Jc=class extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Am=new ct,nf=new Ir,Rc=new ci,Pc=new O,Nr=class extends cn{constructor(e=new Lt,t=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;Am.copy(s).invert(),nf.copy(e.ray).applyMatrix4(Am);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);Pc.fromBufferAttribute(h,g),Cm(Pc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Pc.fromBufferAttribute(h,p),Cm(Pc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cm(n,e,t,i,s,r,o){let a=nf.distanceSqToPoint(n);if(a<t){let c=new O;nf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Io=class extends Rn{constructor(e=[],t=qi,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Wi=class extends Rn{constructor(e,t,i=li,s,r,o,a=At,c=At,l,u=wi,h=1){if(u!==wi&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ko=class extends Wi{constructor(e,t=li,i=qi,s,r,o=At,a=At,c,l=wi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},as=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function p(x,g,_,y,b,S,E,M,m,v,T){let w=S/m,R=E/v,L=S/2,I=E/2,k=M/2,U=m+1,Y=v+1,N=0,Z=0,H=new O;for(let $=0;$<Y;$++){let ee=$*R-I;for(let he=0;he<U;he++){let Te=he*w-L;H[x]=Te*y,H[g]=ee*b,H[_]=k,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[_]=M>0?1:-1,u.push(H.x,H.y,H.z),h.push(he/m),h.push(1-$/v),N+=1}}for(let $=0;$<v;$++)for(let ee=0;ee<m;ee++){let he=f+ee+U*$,Te=f+ee+U*($+1),G=f+(ee+1)+U*($+1),me=f+(ee+1)+U*$;c.push(he,Te,me),c.push(Te,G,me),Z+=6}a.addGroup(d,Z,T),d+=Z,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Do=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new we;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Kc=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new O,S=new O,E=new O;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],S),d(t[M+2],E),c(b,S,E,y)}function c(y,b,S,E){let M=E+1,m=[];for(let v=0;v<=M;v++){m[v]=[];let T=y.clone().lerp(S,v/M),w=b.clone().lerp(S,v/M),R=M-v;for(let L=0;L<=R;L++)L===0&&v===M?m[v][L]=T:m[v][L]=T.clone().lerp(w,L/R)}for(let v=0;v<M;v++)for(let T=0;T<2*(M-v)-1;T++){let w=Math.floor(T/2);T%2===0?(f(m[v][w+1]),f(m[v+1][w]),f(m[v][w])):(f(m[v][w+1]),f(m[v+1][w+1]),f(m[v+1][w]))}}function l(y){let b=new O;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(y),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let y=new O;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let S=g(y)/2/Math.PI+.5,E=_(y)/Math.PI+.5;o.push(S,1-E)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let b=o[y+0],S=o[y+2],E=o[y+4],M=Math.max(b,S,E),m=Math.min(b,S,E);M>.9&&m<.1&&(b<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let S=y*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function p(){let y=new O,b=new O,S=new O,E=new O,M=new we,m=new we,v=new we;for(let T=0,w=0;T<r.length;T+=9,w+=6){y.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),M.set(o[w+0],o[w+1]),m.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),E.copy(y).add(b).add(S).divideScalar(3);let R=g(E);x(M,w+0,y,R),x(m,w+2,b,R),x(v,w+4,S,R)}}function x(y,b,S,E){E<0&&y.x===1&&(o[b]=y.x-1),S.x===0&&S.z===0&&(o[b]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new we:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,c=new ct;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},No=class extends Zn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends No{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Rm=new O,Pm=new O,Yh=new Pf,Zh=new Pf,jh=new Pf,$i=class extends Zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Pm.subVectors(s[0],s[1]).add(s[0]),l=Pm);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Rm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Yh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,g),Zh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,g),jh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Zh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),jh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Yh.calc(c),Zh.calc(c),jh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Im(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Nv(n,e){let t=1-n;return t*t*e}function Ov(n,e){return 2*(1-n)*n*e}function Uv(n,e){return n*n*e}function bo(n,e,t,i){return Nv(n,e)+Ov(n,t)+Uv(n,i)}function Fv(n,e){let t=1-n;return t*t*t*e}function Bv(n,e){let t=1-n;return 3*t*t*n*e}function zv(n,e){return 3*(1-n)*n*n*e}function Hv(n,e){return n*n*n*e}function Mo(n,e,t,i,s){return Fv(n,e)+Bv(n,t)+zv(n,i)+Hv(n,s)}var el=class extends Zn{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends Zn{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(e,s.x,r.x,o.x,a.x),Mo(e,s.y,r.y,o.y,a.y),Mo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Zn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Zn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Zn{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Zn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(bo(e,s.x,r.x,o.x),bo(e,s.y,r.y,o.y),bo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Im(a,c.x,l.x,u.x,h.x),Im(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},Vv=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:$i,CubicBezierCurve:el,CubicBezierCurve3:tl,EllipseCurve:No,LineCurve:nl,LineCurve3:il,QuadraticBezierCurve:sl,QuadraticBezierCurve3:Oo,SplineCurve:rl});var Uo=class n extends Kc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fo=class n extends Lt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new O,f=new we,d=new O,p=new O,x=new O,g=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-g,d.z=_*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,d.x=_*1,d.y=-g,d.z=_*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let b=i+y*u*s,S=Math.sin(b),E=Math.cos(b);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*S,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let m=c[3*M+0]*S,v=c[3*M+1],T=c[3*M+0]*E;l.push(m,v,T)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let S=b+y*e.length,E=S,M=S+e.length,m=S+e.length+1,v=S+1;r.push(E,M,v),r.push(m,v,M)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var zs=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],x=[],g=[];for(let _=0;_<u;_++){let y=_*f-o;for(let b=0;b<l;b++){let S=b*h-r;p.push(S,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let y=0;y<a;y++){let b=y+l*_,S=y+l*(_+1),E=y+1+l*(_+1),M=y+1+l*_;d.push(b,S,M),d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bo=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,f=new O,d=[],p=[],x=[],g=[];for(let _=0;_<=i;_++){let y=[],b=_/i,S=o+b*a,E=e*Math.cos(S),M=Math.sqrt(e*e-E*E),m=0;_===0&&o===0?m=.5/t:_===i&&c===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let T=v/t,w=s+T*r;h.x=-M*Math.cos(w),h.y=E,h.z=M*Math.sin(w),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(T+m,1-b),y.push(l++)}u.push(y)}for(let _=0;_<i;_++)for(let y=0;y<t;y++){let b=u[_][y+1],S=u[_][y],E=u[_+1][y],M=u[_+1][y+1];(_!==0||o>0)&&d.push(b,S,M),(_!==i-1||c<Math.PI)&&d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zo=class n extends Lt{constructor(e=new Oo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new we,u=new O,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function x(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),y(),_()}function g(b){u=e.getPointAt(b/t,u);let S=o.normals[b],E=o.binormals[b];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,v=Math.sin(m),T=-Math.cos(m);c.x=T*S.x+v*E.x,c.y=T*S.y+v*E.y,c.z=T*S.z+v*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function _(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let E=(s+1)*(b-1)+(S-1),M=(s+1)*b+(S-1),m=(s+1)*b+S,v=(s+1)*(b-1)+S;p.push(E,M,v),p.push(M,m,v)}}function y(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)l.x=b/t,l.y=S/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Vv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(km(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(km(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let s in i)e[s]=i[s]}return e}function km(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function If(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Zi={clone:qs,merge:pn},Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Or=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends Gi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ve(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ol=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ef:r=e,a=2*t-i;break;case tf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ef:o=e,c=2*i-t;break;case tf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,_=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let E=0;E!==a;++E)r[E]=_*o[u+E]+y*o[l+E]+b*o[c+E]+S*o[h+E];return r}},ll=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ul=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends cs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],_=d*f+p*2,y=h[_],b=h[_+1],S=e*f+p*2,E=u[S],M=u[S+1],m=qv(i,t,y,E,s);r[p]=A0(m,x,b,M,g)}return r}};function A0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Xv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function qv(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=A0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Xv(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ic(e.settings)&&(i.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case Xc:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return Nc;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ic(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ic(this.settings)&&(Dm(this.settings.inTangents,e),Dm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ge("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Qx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Xc;var ls=class extends zn{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=So;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="color";var dl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};dl.prototype.ValueTypeName="number";var pl=class extends cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vo=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends zn{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=So;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};ml.prototype.ValueTypeName="vector";var gl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new gl,_l=class{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends Ur{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jh=new ct,Nm=new O,Om=new O,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Jh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kc=new O,Lc=new Yn,bi=new O,$o=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kc,Lc,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Lc,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kc,Lc,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kc,Lc,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new O,Um=new we,Fm=new we,on=class extends $o{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Fm),t.subVectors(Fm,Um)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sf=class extends Wo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Xo=class extends Ur{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends $o{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rf=class extends Wo{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new rf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=-90,Mr=1,Fr=class extends cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(br,Mr,e,t);s.layers=this.layers,this.add(s);let r=new on(br,Mr,e,t);r.layers=this.layers,this.add(r);let o=new on(br,Mr,e,t);o.layers=this.layers,this.add(o);let a=new on(br,Mr,e,t);a.layers=this.layers,this.add(a);let c=new on(br,Mr,e,t);c.layers=this.layers,this.add(c);let l=new on(br,Mr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yv(){this._document.hidden===!1&&this.reset()}var kf="\\[\\]\\.:\\/",Zv=new RegExp("["+kf+"]","g"),Lf="[^"+kf+"]",jv="[^"+kf.replace("\\.","")+"]",Jv=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Kv=/(WCOD+)?/.source.replace("WCOD",jv),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),ey=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),ty=new RegExp("^"+Jv+Kv+Qv+ey+"$"),ny=["material","materials","bones","map"],Dc=["__proto__","constructor","prototype"],of=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(e){let t=ty.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ny.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dc.includes(i)||Dc.includes(t.objectIndex)||Dc.includes(s)||Dc.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=of;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qE=new Float32Array(1);var Bm=new ct,Zo=class{constructor(e,t,i=0,s=1/0){this.ray=new Ir(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bm),this}intersectObject(e,t=!0,i=[]){return af(e,this,i,t),i.sort(zm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)af(e[s],this,i,t);return i.sort(zm),i}};function zm(n,e){return n.distance-e.distance}function af(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)af(r[o],e,t,!0)}}var jo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Df(n,e,t,i){let s=iy(i);switch(t){case bf:return n*e;case Sl:return n*e/s.components*s.byteLength;case wl:return n*e/s.components*s.byteLength;case ps:return n*e*2/s.components*s.byteLength;case Tl:return n*e*2/s.components*s.byteLength;case Mf:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case El:return n*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Pl:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Il:case kl:case Dl:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:case la:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jl:case Kl:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16;case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ua:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iy(n){switch(n){case Pn:case _f:return{byteLength:1,components:1};case Hr:case xf:case Zt:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case li:case yl:case Sn:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function j0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function uy(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,my=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_y=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,by=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ty=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ny=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,By=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ky=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,l1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_b=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ib=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Db=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ob=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:hy,alphahash_pars_fragment:fy,alphamap_fragment:dy,alphamap_pars_fragment:py,alphatest_fragment:my,alphatest_pars_fragment:gy,aomap_fragment:_y,aomap_pars_fragment:xy,batching_pars_vertex:vy,batching_vertex:yy,begin_vertex:by,beginnormal_vertex:My,bsdfs:Sy,iridescence_fragment:wy,bumpmap_pars_fragment:Ty,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ay,clipping_planes_pars_vertex:Cy,clipping_planes_vertex:Ry,color_fragment:Py,color_pars_fragment:Iy,color_pars_vertex:ky,color_vertex:Ly,common:Dy,defaultnormal_vertex:Ny,displacementmap_pars_vertex:Oy,displacementmap_vertex:Uy,emissivemap_fragment:Fy,emissivemap_pars_fragment:By,colorspace_fragment:zy,colorspace_pars_fragment:Hy,envmap_fragment:Vy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Wy,envmap_pars_vertex:$y,envmap_physical_pars_fragment:n1,envmap_vertex:Xy,fog_vertex:qy,fog_pars_vertex:Yy,fog_fragment:Zy,fog_pars_fragment:jy,gradientmap_pars_fragment:Jy,lightmap_pars_fragment:Ky,lights_lambert_fragment:Qy,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:c1,lights_fragment_begin:l1,lights_fragment_maps:u1,lights_fragment_end:h1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:x1,map_particle_fragment:v1,map_particle_pars_fragment:y1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:w1,morphnormal_vertex:T1,morphtarget_pars_vertex:E1,morphtarget_vertex:A1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:k1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:U1,opaque_fragment:F1,packing:B1,premultiplied_alpha_fragment:z1,project_vertex:H1,dithering_fragment:V1,dithering_pars_fragment:G1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:X1,shadowmap_pars_vertex:q1,shadowmap_vertex:Y1,shadowmask_pars_fragment:Z1,skinbase_vertex:j1,skinning_pars_vertex:J1,skinning_vertex:K1,skinnormal_vertex:Q1,specularmap_fragment:eb,specularmap_pars_fragment:tb,tonemapping_fragment:nb,tonemapping_pars_fragment:ib,transmission_fragment:sb,transmission_pars_fragment:rb,uv_pars_fragment:ob,uv_pars_vertex:ab,uv_vertex:cb,worldpos_vertex:lb,background_vert:ub,background_frag:hb,backgroundCube_vert:fb,backgroundCube_frag:db,cube_vert:pb,cube_frag:mb,depth_vert:gb,depth_frag:_b,distance_vert:xb,distance_frag:vb,equirect_vert:yb,equirect_frag:bb,linedashed_vert:Mb,linedashed_frag:Sb,meshbasic_vert:wb,meshbasic_frag:Tb,meshlambert_vert:Eb,meshlambert_frag:Ab,meshmatcap_vert:Cb,meshmatcap_frag:Rb,meshnormal_vert:Pb,meshnormal_frag:Ib,meshphong_vert:kb,meshphong_frag:Lb,meshphysical_vert:Db,meshphysical_frag:Nb,meshtoon_vert:Ob,meshtoon_frag:Ub,points_vert:Fb,points_frag:Bb,shadow_vert:zb,shadow_frag:Hb,sprite_vert:Vb,sprite_frag:Gb},pa=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new as(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Xi});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===$s&&(t.minFilter=an),new Fr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new wt(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qi||e.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(n,e,t){return new pa(n,{minFilter:$s,generateMipmaps:e,type:Zt,colorSpace:wo,depthBuffer:t})}function Wr(n,e,t){return new It({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:ln,blending:Xi,depthTest:!1,depthWrite:!1})}function R0(n){return Wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function P0(n){return Wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wb=256,I0=256,$b=512,Uf=class{constructor(e){this._cubeMapGenerator=new ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ha(6/r),16),Wb),a=Math.min(2*o,I0),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=au(o,!1,!1),i.texture.minFilter=an);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xb());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ha(s),I0),$b);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xb(){return Wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ki={basic:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:pn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:pn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:pn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ve(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:pn([Ae.points,Ae.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:pn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:pn([Ae.common,Ae.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:pn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:pn([Ae.sprite,Ae.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:pn([Ae.common,Ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:pn([Ae.lights,Ae.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ki.physical={uniforms:pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var su={r:0,b:0,g:0},qb=new ct,J0=new Xe;J0.set(-1,0,0,0,1,0,0,0,1);function Yb(n,e,t,i,s,r){let o=new ve(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===qi||m===ds||m===ia||m===sa)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,m=d.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(E,m));let v=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==v){let T=M.image;if(!(T&&(M.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new Uf(n)),m.renderTarget=p.fromTexture(M,v,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function _(E){let M=!1,m=x(E);m===null?b(o,a):m&&m.isColor&&(b(m,1),M=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,M){let m=x(M);m&&m.isCubeTexture?(l===void 0&&(l=new wt(new as(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:qs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(J0),l.material.toneMapped=et.getTransfer(m.colorSpace)!==at,(u!==m||h!==m.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new wt(new zs(2,2),new It({name:"BackgroundMaterial",uniforms:qs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=et.getTransfer(m.colorSpace)!==at,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,M){E.getRGB(su,If(n)),t.buffers.color.setClear(su.r,su.g,su.b,M,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:_,addToRenderList:y,dispose:S}}function Zb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,L,I,k,U){let Y=!1,N=h(R,k,I,L);r!==N&&(r=N,l(r.object)),Y=d(R,k,I,U),Y&&p(R,k,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(R,L,I,k),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function h(R,L,I,k){let U=k.wireframe===!0,Y=i[L.id];Y===void 0&&(Y={},i[L.id]=Y);let N=R.isInstancedMesh===!0?R.id:0,Z=Y[N];Z===void 0&&(Z={},Y[N]=Z);let H=Z[I.id];H===void 0&&(H={},Z[I.id]=H);let $=H[U];return $===void 0&&($=f(c()),H[U]=$),$}function f(R){let L=[],I=[],k=[];for(let U=0;U<t;U++)L[U]=0,I[U]=0,k[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:k,object:R,attributes:{},index:null}}function d(R,L,I,k){let U=r.attributes,Y=L.attributes,N=0,Z=I.getAttributes();for(let H in Z)if(Z[H].location>=0){let ee=U[H],he=Y[H];if(he===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function p(R,L,I,k){let U={},Y=L.attributes,N=0,Z=I.getAttributes();for(let H in Z)if(Z[H].location>=0){let ee=Y[H];ee===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),U[H]=he,N++}r.attributes=U,r.attributesNum=N,r.index=k}function x(){let R=r.newAttributes;for(let L=0,I=R.length;L<I;L++)R[L]=0}function g(R){_(R,0)}function _(R,L){let I=r.newAttributes,k=r.enabledAttributes,U=r.attributeDivisors;I[R]=1,k[R]===0&&(n.enableVertexAttribArray(R),k[R]=1),U[R]!==L&&(n.vertexAttribDivisor(R,L),U[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let I=0,k=L.length;I<k;I++)L[I]!==R[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function b(R,L,I,k,U,Y,N){N===!0?n.vertexAttribIPointer(R,L,I,U,Y):n.vertexAttribPointer(R,L,I,k,U,Y)}function S(R,L,I,k){x();let U=k.attributes,Y=I.getAttributes(),N=L.defaultAttributeValues;for(let Z in Y){let H=Y[Z];if(H.location>=0){let $=U[Z];if($===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let ee=$.normalized,he=$.itemSize,Te=e.get($);if(Te===void 0)continue;let G=Te.buffer,me=Te.type,re=Te.bytesPerElement,Pe=me===n.INT||me===n.UNSIGNED_INT||$.gpuType===yl;if($.isInterleavedBufferAttribute){let ge=$.data,He=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,st=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ue=0;Ue<H.locationSize;Ue++)_(H.location+Ue,ge.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)g(H.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Ue=0;Ue<H.locationSize;Ue++)b(H.location+Ue,he/H.locationSize,me,ee,He*re,(st+he/H.locationSize*Ue)*re,Pe)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<H.locationSize;ge++)_(H.location+ge,$.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ge=0;ge<H.locationSize;ge++)b(H.location+ge,he/H.locationSize,me,ee,he*re,he/H.locationSize*ge*re,Pe)}}else if(N!==void 0){let ee=N[Z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(H.location,ee);break;case 3:n.vertexAttrib3fv(H.location,ee);break;case 4:n.vertexAttrib4fv(H.location,ee);break;default:n.vertexAttrib1fv(H.location,ee)}}}}y()}function E(){T();for(let R in i){let L=i[R];for(let I in L){let k=L[I];for(let U in k){let Y=k[U];for(let N in Y)u(Y[N].object),delete Y[N];delete k[U]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let I in L){let k=L[I];for(let U in k){let Y=k[U];for(let N in Y)u(Y[N].object),delete Y[N];delete k[U]}}delete i[R.id]}function m(R){for(let L in i){let I=i[L];for(let k in I){let U=I[k];if(U[R.id]===void 0)continue;let Y=U[R.id];for(let N in Y)u(Y[N].object),delete Y[N];delete U[R.id]}}}function v(R){for(let L in i){let I=i[L],k=R.isInstancedMesh===!0?R.id:0,U=I[k];if(U!==void 0){for(let Y in U){let N=U[Y];for(let Z in N)u(N[Z].object),delete N[Z];delete U[Y]}delete I[k],Object.keys(I).length===0&&delete i[L]}}}function T(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function jb(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ui&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Pn&&m!==Sn&&!v&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:M}}function Kb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ai,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,_=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let y=r?0:i,b=y*4,S=_.clippingState||null;c.value=S,S=u(p,f,b,d);for(let E=0;E!==b;++E)S[E]=t[E];_.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let _=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let b=0,S=d;b!==x;++b,S+=4)o.copy(h[b]).applyMatrix4(y,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var k0=256,Qb=3,eM=20,K0=256,Q0=16,tM=3,nM=new O,iM=new ve,cu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=nM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(iM));let g=new Fr(i,s,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,ha(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===ds?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),i=Math.log2(e)-Qb;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sM(),this._integrationMaterial=rM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Q0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(K0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function sM(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${K0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rM(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function oM(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function aM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ia||d===sa)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new pa(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ia||d===sa,x=d===qi||d===ds;if(p||x){let g=t.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new cu(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new cu(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===ia?f.mapping=qi:d===sa&&(f.mapping=ds),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function cM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Si("WebGLRenderer: "+i+" extension not supported."),s}}}function lM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,b=g.count>=65535?Fs:Us,S=new b(Math.ceil(y/3)*6,1),E=S.array;if(x!==null){let m=x.array;_=x.version;for(let v=0,T=0;v<y;v+=3){let w=m[v+0],R=m[v+1],L=m[v+2];E[T++]=w,E[T++]=R,E[T++]=R,E[T++]=L,E[T++]=L,E[T++]=w}}else{_=g.version;for(let m=0,v=0;m<y;m+=3){let T=m+0,w=m+1,R=m+2;E[v++]=T,E[v++]=w,E[v++]=w,E[v++]=R,E[v++]=R,E[v++]=T}}S.version=_;let M=r.get(p);M&&e.remove(M),r.set(p,S)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function uM(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fM(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let T=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*E*4*h),m=new Ao(M,S,E,h);m.type=Sn,m.needsUpdate=!0;let v=b*4;for(let w=0;w<h;w++){let R=g[w],L=_[w],I=y[w],k=S*E*4*w;for(let U=0;U<R.count;U++){let Y=U*v;d===!0&&(s.fromBufferAttribute(R,U),M[k+Y+0]=s.x,M[k+Y+1]=s.y,M[k+Y+2]=s.z,M[k+Y+3]=0),p===!0&&(s.fromBufferAttribute(L,U),M[k+Y+4]=s.x,M[k+Y+5]=s.y,M[k+Y+6]=s.z,M[k+Y+7]=0),x===!0&&(s.fromBufferAttribute(I,U),M[k+Y+8]=s.x,M[k+Y+9]=s.y,M[k+Y+10]=s.z,M[k+Y+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:m,size:new we(S,E)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dM(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var pM={[Jo]:"LINEAR_TONE_MAPPING",[Ko]:"REINHARD_TONE_MAPPING",[Qo]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[na]:"AGX_TONE_MAPPING",[Ws]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function mM(n,e,t,i,s,r){let o=new zt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Lt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new Or({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new wt(u,h),d=new Hs(-1,1,1,-1,0,1),p=null,x=null,g=!1,_,y=null,b=[],S=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),c!==null&&c.setSize(M,m);for(let v=0;v<b.length;v++){let T=b[v];T.setSize&&T.setSize(M,m)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let m=o.width,v=o.height;b.length>0&&a===null&&(a=new zt(m,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),c=new zt(m,v,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(w=>w.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Wi(m,v),r===!0&&(l.format=Pi,l.type=Xs)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(m,v),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,m){if(g||M.toneMapping===Ri&&b.length===0)return!1;if(y=m,m!==null){let v=m.width,T=m.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return S===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Ri,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=_,g=!0;let m=performance.now(),v=(m-E)/1e3;E=m;let T=o,w=a;for(let R=0;R<b.length;R++){let L=b[R];L.enabled!==!1&&(L.render(M,w,T,v),L.needsSwap!==!1&&(T=w,w=w===a?c:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},et.getTransfer(p)===at&&(h.defines.SRGB_TRANSFER="");let R=pM[x];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,M.setRenderTarget(y),M.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var eg=new Rn,tg=new Wi(1,1),ng=new ko(1),ig=new Ao,sg=new Zc,rg=new Io,L0=[],D0=[],N0=new Float32Array(16),O0=new Float32Array(9),U0=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=L0[s];if(r===void 0&&(r=new Float32Array(s),L0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uu(n,e){let t=D0[e];t===void 0&&(t=new Int32Array(e),D0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function yM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;U0.set(i),n.uniformMatrix2fv(this.addr,!1,U0),Jt(t,i)}}function bM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;O0.set(i),n.uniformMatrix3fv(this.addr,!1,O0),Jt(t,i)}}function MM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;N0.set(i),n.uniformMatrix4fv(this.addr,!1,N0),Jt(t,i)}}function SM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function TM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function AM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function RM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function hu(n){return n.version===0&&(n.compareFunction=Tf,n.needsUpdate=!0),n}function IM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hu(tg):r=eg,t.setTexture2D(e||r,s)}function kM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sg,s)}function LM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hu(ng):r=rg,t.setTextureCube(e||r,s)}function DM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ig,s)}function NM(n){switch(n){case 5126:return gM;case 35664:return _M;case 35665:return xM;case 35666:return vM;case 35674:return yM;case 35675:return bM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return AM;case 36294:return CM;case 36295:return RM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}function OM(n,e){n.uniform1fv(this.addr,e)}function UM(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function FM(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function BM(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function zM(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function HM(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function VM(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function GM(n,e){n.uniform1iv(this.addr,e)}function WM(n,e){n.uniform2iv(this.addr,e)}function $M(n,e){n.uniform3iv(this.addr,e)}function XM(n,e){n.uniform4iv(this.addr,e)}function qM(n,e){n.uniform1uiv(this.addr,e)}function YM(n,e){n.uniform2uiv(this.addr,e)}function ZM(n,e){n.uniform3uiv(this.addr,e)}function jM(n,e){n.uniform4uiv(this.addr,e)}function JM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=hu(tg):o=eg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function KM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sg,r[o])}function QM(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=hu(ng):o=rg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function eS(n,e,t){let i=this.cache,s=e.length,r=uu(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ig,r[o])}function tS(n){switch(n){case 5126:return OM;case 35664:return UM;case 35665:return FM;case 35666:return BM;case 35674:return zM;case 35675:return HM;case 35676:return VM;case 5124:case 35670:return GM;case 35667:case 35671:return WM;case 35668:case 35672:return $M;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return ZM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return eS}}var Ff=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=NM(t.type)}},Bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tS(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function F0(n,e){n.seq.push(e),n.map[e.id]=e}function nS(n,e,t){let i=n.name,s=i.length;for(Nf.lastIndex=0;;){let r=Nf.exec(i),o=Nf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){F0(t,l===void 0?new Ff(a,n,e):new Bf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new zf(a),F0(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);nS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function B0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var iS=37297,sS=0;function rS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var z0=new Xe;function oS(n){et._getMatrix(z0,et.workingColorSpace,n);let e=`mat3( ${z0.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case To:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function H0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rS(n.getShaderSource(e),a)}else return r}function aS(n,e){let t=oS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cS={[Jo]:"Linear",[Ko]:"Reinhard",[Qo]:"Cineon",[ea]:"ACESFilmic",[na]:"AgX",[Ws]:"Neutral",[ta]:"Custom"};function lS(n,e){let t=cS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new O;function uS(){et.getLuminanceCoefficients(ru);let n=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function fS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function da(n){return n!==""}function V0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(n){return n.replace(pS,mS)}function mS(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hf(t)}var gS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(n){return n.replace(gS,_S)}function _S(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xS={[Vs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function vS(n){return xS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yS={[ds]:"ENVMAP_MODE_REFRACTION"};function bS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MS={[pf]:"ENVMAP_BLENDING_MULTIPLY",[c0]:"ENVMAP_BLENDING_MIX",[l0]:"ENVMAP_BLENDING_ADD"};function SS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":MS[n.combine]||"ENVMAP_BLENDING_NONE"}function wS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=vS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bS(t),h=SS(t),f=hS(t),d=fS(r),p=s.createProgram(),x,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(da).join(`
`),g.length>0&&(g+=`
`)):(x=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[$0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ri?lS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,aS("linearToOutputTexel",t.outputColorSpace),uS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Hf(o),o=V0(o,t),o=G0(o,t),a=Hf(a),a=V0(a,t),a=G0(a,t),o=W0(o),a=W0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+x+o,b=_+g+a,S=B0(s,s.VERTEX_SHADER,y),E=B0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(w){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(E)||"",k=R.trim(),U=L.trim(),Y=I.trim(),N=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,E);else{let H=H0(s,S,"vertex"),$=H0(s,E,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+H+`
`+$)}else k!==""?We("WebGLProgram: Program Info Log:",k):(U===""||Y==="")&&(Z=!1);Z&&(w.diagnostics={runnable:N,programLog:k,vertexShader:{log:U,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(S),s.deleteShader(E),m=new Gr(s,p),v=dS(s,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,iS)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var TS=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Gf(e),t.set(e,i)),i}},Gf=class{constructor(e){this.id=TS++,this.code=e,this.usedTimes=0}};function ES(n){return n===ps||n===la||n===ua}function AS(n,e,t,i,s,r){let o=new Rr,a=new Vf,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,v,T,w,R,L){let I=w.fog,k=R.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=e.get(m.envMap||U,Y),Z=f[m.type],H=i.precision;m.precision!==null&&(H=i.getMaxPrecision(m.precision),H!==m.precision&&We("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=$!==void 0?$.length:0,he=0;k.morphAttributes.position!==void 0&&(he=1),k.morphAttributes.normal!==void 0&&(he=2),k.morphAttributes.color!==void 0&&(he=3);let Te,G,me,re;if(Z){let oe=ki[Z];Te=oe.vertexShader,G=oe.fragmentShader}else{Te=m.vertexShader,G=m.fragmentShader;let oe=a.getVertexShaderStage(m),Ee=a.getFragmentShaderStage(m);a.update(m,oe,Ee),me=oe.id,re=Ee.id}let Pe=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),He=R.isInstancedMesh===!0,st=R.isBatchedMesh===!0,Ue=!!m.map,nt=!!m.matcap,ft=!!N,je=ft&&N.isPMREMTexture===!0,qt=!!m.aoMap,Mt=!!m.lightMap,An=!!m.bumpMap&&m.wireframe===!1,_t=!!m.normalMap,Ln=!!m.displacementMap,Bt=!!m.emissiveMap,sn=!!m.metalnessMap,rn=!!m.roughnessMap,yn=m.anisotropy>0,z=m.clearcoat>0,bn=m.diffuseRoughness>0,xt=m.dispersion>0,vt=m.retroreflectivity>0,ye=m.iridescence>0,kt=m.sheen>0,Fe=m.transmission>0,Ve=yn&&!!m.anisotropyMap,P=z&&!!m.clearcoatMap,A=z&&!!m.clearcoatNormalMap,W=z&&!!m.clearcoatRoughnessMap,ae=bn&&!!m.diffuseRoughnessMap,ie=ye&&!!m.iridescenceMap,_e=ye&&!!m.iridescenceThicknessMap,be=kt&&!!m.sheenColorMap,ne=kt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,xe=!!m.specularColorMap,Re=!!m.specularIntensityMap,D=Fe&&!!m.transmissionMap,te=Fe&&!!m.thicknessMap,ce=!!m.gradientMap,de=!!m.alphaMap,F=m.alphaTest>0,V=!!m.alphaHash,K=!!m.extensions,j=Ri;m.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(j=n.toneMapping);let ue=je?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,le={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Te,fragmentShader:G,defines:m.defines,customVertexShaderID:me,customFragmentShaderID:re,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:st,batchingColor:st&&R._colorsTexture!==null,instancing:He,instancingColor:He&&R.instanceColor!==null,instancingMorph:He&&R.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ue,matcap:nt,envMap:ft,envMapMode:ft&&N.mapping,envMapPMREM:je,envMapMaxLod:je?ue.length-1:null,envMapSize:je?ue[0].width:null,aoMap:qt,lightMap:Mt,bumpMap:An,normalMap:_t,displacementMap:Ln,emissiveMap:Bt,normalMapObjectSpace:_t&&m.normalMapType===f0,normalMapTangentSpace:_t&&m.normalMapType===iu,packedNormalMap:_t&&m.normalMapType===iu&&ES(m.normalMap.format),metalnessMap:sn,roughnessMap:rn,anisotropy:yn,anisotropyMap:Ve,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:bn,diffuseRoughnessMap:ae,dispersion:xt,retroreflection:vt,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:_e,sheen:kt,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:Q,specularColorMap:xe,specularIntensityMap:Re,transmission:Fe,transmissionMap:D,thicknessMap:te,gradientMap:ce,opaque:m.transparent===!1&&m.blending===zr&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:F,alphaHash:V,combine:m.combine,mapUv:Ue&&d(m.map.channel),aoMapUv:qt&&d(m.aoMap.channel),lightMapUv:Mt&&d(m.lightMap.channel),bumpMapUv:An&&d(m.bumpMap.channel),normalMapUv:_t&&d(m.normalMap.channel),displacementMapUv:Ln&&d(m.displacementMap.channel),emissiveMapUv:Bt&&d(m.emissiveMap.channel),metalnessMapUv:sn&&d(m.metalnessMap.channel),roughnessMapUv:rn&&d(m.roughnessMap.channel),anisotropyMapUv:Ve&&d(m.anisotropyMap.channel),clearcoatMapUv:P&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(m.sheenRoughnessMap.channel),specularMapUv:Q&&d(m.specularMap.channel),specularColorMapUv:xe&&d(m.specularColorMap.channel),specularIntensityMapUv:Re&&d(m.specularIntensityMap.channel),transmissionMapUv:D&&d(m.transmissionMap.channel),thicknessMapUv:te&&d(m.thicknessMap.channel),alphaMapUv:de&&d(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_t||yn),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(Ue||de),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&_t===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:he,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Ue&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===at,decodeVideoTextureEmissive:Bt&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===at,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ci,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:K&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&m.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function x(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let T in m.defines)v.push(T),v.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(g(v,m),_(v,m)),v.push(m.customProgramCacheKey),v.join()}function g(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function _(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let v=f[m.type],T;if(v){let w=ki[v];T=Zi.clone(w.uniforms)}else T=m.uniforms;return T}function b(m,v){let T=u.get(v);return T!==void 0?++T.usedTimes:(T=new wS(n,v,m,s),l.push(T),u.set(v,T)),T}function S(m){if(--m.usedTimes===0){let v=l.indexOf(m);l[v]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:M}}function CS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function RS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function X0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function q0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,_){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:_},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=_),e++,y}function c(f,d,p,x,g,_,y){y.reversedDepth===!0&&(g=-g);let b=a(f,d,p,x,g,_);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(f,d,p,x,g,_){let y=a(f,d,p,x,g,_);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||RS),i.length>1&&i.sort(d||X0),s.length>1&&s.sort(d||X0)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function PS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new q0,n.set(i,[o])):s>=r.length?(o=new q0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function IS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ve};break;case"SpotLight":t={position:new O,direction:new O,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function kS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var LS=0;function DS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function NS(n){let e=new IS,t=kS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ct,o=new ct;function a(l){let u=0,h=0,f=0,d=0,p=0,x=0,g=0,_=0,y=0,b=0,S=0,E=0,M=0,m=0,v=0,T=0;l.sort(DS);for(let R=0,L=l.length;R<L;R++){let I=l[R],k=I.color,U=I.intensity,Y=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ps?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=k.r*U,h+=k.g*U,f+=k.b*U;else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,$=t.get(I);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=N;let ee=H.getViewportCount();for(let he=0;he<ee;he++)i.sunShadowMatrix[x+he]=H.getMatrix(he),i.sunShadowCascade[x+he]=H._cascadeData[he];x+=ee,p++}i.sun[d]=Z,d++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,$=t.get(I);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=I.shadow.matrix,E++}i.directional[g]=Z,g++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(k).multiplyScalar(U),Z.distance=Y,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[y]=Z;let H=I.shadow;if(I.map&&(i.spotLightMap[v]=I.map,v++,H.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[y]=H.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=N,m++}y++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(k).multiplyScalar(U),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=Z,b++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let H=I.shadow,$=t.get(I);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[_]=$,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=I.shadow.matrix,M++}i.point[_]=Z,_++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(U),Z.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[S]=Z,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==_||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==S||w.numSunShadows!==p||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==m||w.numSpotMaps!==v)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=b,i.point.length=_,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-T,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=T,w.sunLength=d,w.directionalLength=g,w.pointLength=_,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=S,w.numSunShadows=p,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=m,w.numSpotMaps=v,i.version=LS++)}function c(l,u){let h=0,f=0,d=0,p=0,x=0,g=0,_=u.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let S=l[y];if(S.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),h++}else if(S.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),f++}else if(S.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),g++}}}return{setup:a,setupView:c,state:i}}function Y0(n){let e=new NS(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function OS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Y0(n),e.set(s,[a])):r>=o.length?(a=new Y0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var US=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,BS=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],zS=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Z0=new ct,fa=new O,Of=new O;function HS(n,e,t){let i=new os,s=new we,r=new we,o=new bt,a=new ol,c=new al,l={},u=t.maxTextureSize,h={[hs]:ln,[ln]:hs,[Ci]:Ci},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:US,fragmentShader:FS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let _=this.type;this.render=function(M,m,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Gm&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let T=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=_!==this.type;I&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(U=>U.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,U=M.length;k<U;k++){let Y=M[k],N=Y.shadow;if(N===void 0){We("WebGLShadowMap:",Y,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Z=N.getFrameExtents();s.multiply(Z),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,N.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Br){if(Y.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new zt(s.x,s.y,{format:ps,type:Zt,minFilter:an,magFilter:an,generateMipmaps:!1}),N.map.texture.name=Y.name+".shadowMap",N.map.depthTexture=new Wi(s.x,s.y,Sn),N.map.depthTexture.name=Y.name+".shadowMapDepth",N.map.depthTexture.format=wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At}else Y.isPointLight?(N.map=new pa(s.x),N.map.depthTexture=new ko(s.x,li)):(N.map=new zt(s.x,s.y),N.map.depthTexture=new Wi(s.x,s.y,li)),N.map.depthTexture.name=Y.name+".shadowMap",N.map.depthTexture.format=wi,this.type===Vs?(N.map.depthTexture.compareFunction=H?wf:Sf,N.map.depthTexture.minFilter=an,N.map.depthTexture.magFilter=an):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=At,N.map.depthTexture.magFilter=At);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let $=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Y.isPointLight!==!0&&N.updateMatrices(Y,v);let ee=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let he=0;he<$;he++){let Te=N.getCamera(he);if(Y.isPointLight){let G=N.camera,me=N.matrix,re=Y.distance||G.far;re!==G.far&&(G.far=re,G.updateProjectionMatrix()),fa.setFromMatrixPosition(Y.matrixWorld),G.position.copy(fa),Of.copy(G.position),Of.add(BS[he]),G.up.copy(zS[he]),G.lookAt(Of),G.updateMatrixWorld(),me.makeTranslation(-fa.x,-fa.y,-fa.z),Z0.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Z0,G.coordinateSystem,G.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,he),n.clear();else{he===0&&(n.setRenderTarget(N.map),n.clear());let G=N.getViewport(he);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),L.viewport(o)}i=N.getFrustum(he),S(m,v,Te,Y,ee,this.type)}N.isPointLightShadow!==!0&&this.type===Br&&y(N,v),N.needsUpdate=!1}_=this.type,g.needsUpdate=!1,n.setRenderTarget(T,w,R)};function y(M,m){let v=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new zt(s.x,s.y,{format:ps,type:Zt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,v,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,v,d,x,null)}function b(M,m,v,T){let w=null,R=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=v.isPointLight===!0?c:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=w.uuid,I=m.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let U=k[I];U===void 0&&(U=w.clone(),k[I]=U,m.addEventListener("dispose",E)),w=U}if(w.visible=m.visible,w.wireframe=m.wireframe,T===Br?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:h[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=n.properties.get(w);L.light=v}return w}function S(M,m,v,T,w,R){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Br)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let k=e.update(M),U=M.material;if(Array.isArray(U)){let Y=k.groups;for(let N=0,Z=Y.length;N<Z;N++){let H=Y[N],$=U[H.materialIndex];if($&&$.visible){let ee=b(M,$,T,R);M.onBeforeShadow(n,M,m,v,k,ee,H),n.renderBufferDirect(v,null,k,ee,M,H),M.onAfterShadow(n,M,m,v,k,ee,H)}}}else if(U.visible){let Y=b(M,U,T,R);M.onBeforeShadow(n,M,m,v,k,Y,null),n.renderBufferDirect(v,null,k,Y,M,null),M.onAfterShadow(n,M,m,v,k,Y,null)}}let I=M.children;for(let k=0,U=I.length;k<U;k++)S(I[k],m,v,T,w,R)}function E(M){M.target.removeEventListener("dispose",E);for(let v in l){let T=l[v],w=M.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function VS(n,e){function t(){let D=!1,te=new bt,ce=null,de=new bt(0,0,0,0);return{setMask:function(F){ce!==F&&!D&&(n.colorMask(F,F,F,F),ce=F)},setLocked:function(F){D=F},setClear:function(F,V,K,j,ue){ue===!0&&(F*=j,V*=j,K*=j),te.set(F,V,K,j),de.equals(te)===!1&&(n.clearColor(F,V,K,j),de.copy(te))},reset:function(){D=!1,ce=null,de.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,ce=null,de=null,F=null;return{setReversed:function(V){if(te!==V){let K=e.get("EXT_clip_control");V?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),te=V;let j=F;F=null,this.setClear(j)}},getReversed:function(){return te},setTest:function(V){V?ge(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(V){ce!==V&&!D&&(n.depthMask(V),ce=V)},setFunc:function(V){if(te&&(V=S0[V]),de!==V){switch(V){case Uc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case Bc:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case zc:n.depthFunc(n.EQUAL);break;case Hc:n.depthFunc(n.GEQUAL);break;case Vc:n.depthFunc(n.GREATER);break;case Gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=V}},setLocked:function(V){D=V},setClear:function(V){F!==V&&(F=V,te&&(V=1-V),n.clearDepth(V))},reset:function(){D=!1,ce=null,de=null,F=null,te=!1}}}function s(){let D=!1,te=null,ce=null,de=null,F=null,V=null,K=null,j=null,ue=null;return{setTest:function(le){D||(le?ge(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(le){te!==le&&!D&&(n.stencilMask(le),te=le)},setFunc:function(le,oe,Ee){(ce!==le||de!==oe||F!==Ee)&&(n.stencilFunc(le,oe,Ee),ce=le,de=oe,F=Ee)},setOp:function(le,oe,Ee){(V!==le||K!==oe||j!==Ee)&&(n.stencilOp(le,oe,Ee),V=le,K=oe,j=Ee)},setLocked:function(le){D=le},setClear:function(le){ue!==le&&(n.clearStencil(le),ue=le)},reset:function(){D=!1,te=null,ce=null,de=null,F=null,V=null,K=null,j=null,ue=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,g=!1,_=null,y=null,b=null,S=null,E=null,M=null,m=null,v=new ve(0,0,0),T=0,w=!1,R=null,L=null,I=null,k=null,U=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=Z>=2);let $=null,ee={},he=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),G=new bt().fromArray(he),me=new bt().fromArray(Te);function re(D,te,ce,de){let F=new Uint8Array(4),V=n.createTexture();n.bindTexture(D,V),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let K=0;K<ce;K++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(te+K,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return V}let Pe={};Pe[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(wr),_t(!1),Ln(lf),ge(n.CULL_FACE),Mt(Xi);function ge(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function He(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function st(D,te){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===te&&f[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),f[n.DRAW_FRAMEBUFFER]=te,f[n.READ_FRAMEBUFFER]=te,!0):f[D]===te?!1:(n.bindFramebuffer(D,te),f[D]=te,!0)}function Ue(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function nt(D,te){let ce=p,de=!1;if(D){ce=d.get(te),ce===void 0&&(ce=[],d.set(te,ce));let F=D.textures;if(ce.length!==F.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let V=0,K=F.length;V<K;V++)ce[V]=n.COLOR_ATTACHMENT0+V;ce.length=F.length,de=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,de=!0);de&&n.drawBuffers(ce)}function ft(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let je={[Gs]:n.FUNC_ADD,[$m]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};je[qm]=n.MIN,je[Ym]=n.MAX;let qt={[Zm]:n.ZERO,[jm]:n.ONE,[Jm]:n.SRC_COLOR,[ff]:n.SRC_ALPHA,[i0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[df]:n.ONE_MINUS_SRC_ALPHA,[n0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[s0]:n.CONSTANT_COLOR,[r0]:n.ONE_MINUS_CONSTANT_COLOR,[o0]:n.CONSTANT_ALPHA,[a0]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(D,te,ce,de,F,V,K,j,ue,le){if(D===Xi){g===!0&&(He(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),D!==Wm){if(D!==_||le!==w){if((y!==Gs||E!==Gs)&&(n.blendEquation(n.FUNC_ADD),y=Gs,E=Gs),le)switch(D){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",D);break}else switch(D){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uf:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hf:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",D);break}b=null,S=null,M=null,m=null,v.set(0,0,0),T=0,_=D,w=le}return}F=F||te,V=V||ce,K=K||de,(te!==y||F!==E)&&(n.blendEquationSeparate(je[te],je[F]),y=te,E=F),(ce!==b||de!==S||V!==M||K!==m)&&(n.blendFuncSeparate(qt[ce],qt[de],qt[V],qt[K]),b=ce,S=de,M=V,m=K),(j.equals(v)===!1||ue!==T)&&(n.blendColor(j.r,j.g,j.b,ue),v.copy(j),T=ue),_=D,w=!1}function An(D,te){D.side===Ci?He(n.CULL_FACE):ge(n.CULL_FACE);let ce=D.side===ln;te&&(ce=!ce),_t(ce),D.blending===zr&&D.transparent===!1?Mt(Xi):Mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;a.setTest(de),de&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),sn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function _t(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function Ln(D){D!==Hm?(ge(n.CULL_FACE),D!==L&&(D===lf?n.cullFace(n.BACK):D===Vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),L=D}function Bt(D){D!==I&&(N&&n.lineWidth(D),I=D)}function sn(D,te,ce){D?(ge(n.POLYGON_OFFSET_FILL),(k!==te||U!==ce)&&(k=te,U=ce,o.getReversed()&&(te=-te,ce=-ce),n.polygonOffset(te,ce))):He(n.POLYGON_OFFSET_FILL)}function rn(D){D?ge(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function yn(D){D===void 0&&(D=n.TEXTURE0+Y-1),$!==D&&(n.activeTexture(D),$=D)}function z(D,te,ce){ce===void 0&&($===null?ce=n.TEXTURE0+Y-1:ce=$);let de=ee[ce];de===void 0&&(de={type:void 0,texture:void 0},ee[ce]=de),(de.type!==D||de.texture!==te)&&($!==ce&&(n.activeTexture(ce),$=ce),n.bindTexture(D,te||Pe[D]),de.type=D,de.texture=te)}function bn(){let D=ee[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ye(){try{n.texSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function kt(){try{n.texSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function P(){try{n.texStorage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function A(){try{n.texStorage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function W(){try{n.texImage2D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ae(){try{n.texImage3D(...arguments)}catch(D){Ge("WebGLState:",D)}}function ie(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function _e(D,te){h[D]!==te&&(n.pixelStorei(D,te),h[D]=te)}function be(D){G.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),G.copy(D))}function ne(D){me.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),me.copy(D))}function Q(D,te){let ce=l.get(te);ce===void 0&&(ce=new WeakMap,l.set(te,ce));let de=ce.get(D);de===void 0&&(de=n.getUniformBlockIndex(te,D.name),n.uniformBlockBinding(te,de,de),ce.set(D,de))}function xe(D,te,ce){let F=l.get(te).get(D);c[F]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,F,ce),c[F]=ce)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,ee={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,_=null,y=null,b=null,S=null,E=null,M=null,m=null,v=new ve(0,0,0),T=0,w=!1,R=null,L=null,I=null,k=null,U=null,G.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:He,bindFramebuffer:st,getBoundFramebuffer:Ue,drawBuffers:nt,useProgram:ft,setBlending:Mt,setMaterial:An,setFlipSided:_t,setCullFace:Ln,setLineWidth:Bt,setPolygonOffset:sn,setScissorTest:rn,activeTexture:yn,bindTexture:z,unbindTexture:bn,compressedTexImage2D:xt,compressedTexImage3D:vt,texImage2D:W,texImage3D:ae,pixelStorei:_e,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:A,texSubImage2D:ye,texSubImage3D:kt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ve,scissor:be,viewport:ne,reset:Re}}function GS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,A){return g?new OffscreenCanvas(P,A):Eo("canvas")}function y(P,A,W){let ae=1,ie=Ve(P);if((ie.width>W||ie.height>W)&&(ae=W/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ae*ie.width),be=Math.floor(ae*ie.height);f===void 0&&(f=_(_e,be));let ne=A?_(_e,be):f;return ne.width=_e,ne.height=be,ne.getContext("2d").drawImage(P,0,0,_e,be),We("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+be+")."),ne}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function b(P){return P.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,A,W,ae,ie,_e=!1){if(P!==null){if(n[P]!==void 0)return n[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;ae&&(be=e.get("EXT_texture_norm16"),be||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=A;if(A===n.RED&&(W===n.FLOAT&&(ne=n.R32F),W===n.HALF_FLOAT&&(ne=n.R16F),W===n.UNSIGNED_BYTE&&(ne=n.R8),W===n.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),W===n.SHORT&&be&&(ne=be.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ne=n.R8UI),W===n.UNSIGNED_SHORT&&(ne=n.R16UI),W===n.UNSIGNED_INT&&(ne=n.R32UI),W===n.BYTE&&(ne=n.R8I),W===n.SHORT&&(ne=n.R16I),W===n.INT&&(ne=n.R32I)),A===n.RG&&(W===n.FLOAT&&(ne=n.RG32F),W===n.HALF_FLOAT&&(ne=n.RG16F),W===n.UNSIGNED_BYTE&&(ne=n.RG8),W===n.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),W===n.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ne=n.RG8UI),W===n.UNSIGNED_SHORT&&(ne=n.RG16UI),W===n.UNSIGNED_INT&&(ne=n.RG32UI),W===n.BYTE&&(ne=n.RG8I),W===n.SHORT&&(ne=n.RG16I),W===n.INT&&(ne=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),W===n.UNSIGNED_INT&&(ne=n.RGB32UI),W===n.BYTE&&(ne=n.RGB8I),W===n.SHORT&&(ne=n.RGB16I),W===n.INT&&(ne=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),W===n.UNSIGNED_INT&&(ne=n.RGBA32UI),W===n.BYTE&&(ne=n.RGBA8I),W===n.SHORT&&(ne=n.RGBA16I),W===n.INT&&(ne=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),W===n.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),A===n.RGBA){let Q=_e?To:et.getTransfer(ie);W===n.FLOAT&&(ne=n.RGBA32F),W===n.HALF_FLOAT&&(ne=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ne=Q===at?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),W===n.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(P,A){let W;return P?A===null||A===li||A===Xs?W=n.DEPTH24_STENCIL8:A===Sn?W=n.DEPTH32F_STENCIL8:A===Hr&&(W=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===li||A===Xs?W=n.DEPTH_COMPONENT24:A===Sn?W=n.DEPTH_COMPONENT32F:A===Hr&&(W=n.DEPTH_COMPONENT16),W}function v(P,A){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==At&&P.minFilter!==an?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function T(P){let A=new WeakRef(P);i.get(P).__ref=A,p.add(A),x.register(P,A,A)}function w(P){let A=i.get(P).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function R(P){I(P.target)}function L(P){k(P.target)}function I(P){P.removeEventListener("dispose",R),w(P),Y(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function k(P){P.removeEventListener("dispose",L),w(P),Z(P)}function U(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):I(A))}p.clear(),h.clear()}function Y(P){let A=i.get(P);if(A.__webglInit===void 0)return;let W=P.source,ae=d.get(W);if(ae){let ie=ae[A.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&N(P),Object.keys(ae).length===0&&d.delete(W)}i.remove(P)}function N(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let W=P.source,ae=d.get(W);delete ae[A.__cacheKey],o.memory.textures--}function Z(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&I(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let _e=0;_e<A.__webglFramebuffer[ie].length;_e++)n.deleteFramebuffer(A.__webglFramebuffer[ie][_e]);else n.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)n.deleteFramebuffer(A.__webglFramebuffer[ie]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ae=P.textures;for(let ie=0,_e=ae.length;ie<_e;ie++){let be=i.get(ae[ie]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(P)}let H=0;function $(){H=0}function ee(){return H}function he(P){H=P}function Te(){let P=H;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function G(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function me(P,A){let W=i.get(P);if(P.isVideoTexture&&kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ae=P.image;if(ae===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,P,A);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function re(P,A){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,A);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function Pe(P,A){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Mt(W,P,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function ge(P,A){let W=i.get(P);if(P.version>0&&W.__version!==P.version){An(W,P,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let He={[Wc]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[$c]:n.MIRRORED_REPEAT},st={[At]:n.NEAREST,[vl]:n.NEAREST_MIPMAP_NEAREST,[gf]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[u0]:n.LINEAR_MIPMAP_NEAREST,[$s]:n.LINEAR_MIPMAP_LINEAR},Ue={[p0]:n.NEVER,[Tf]:n.ALWAYS,[m0]:n.LESS,[Sf]:n.LEQUAL,[g0]:n.EQUAL,[wf]:n.GEQUAL,[_0]:n.GREATER,[x0]:n.NOTEQUAL};function nt(P,A){let W=A.magFilter,ae=A.minFilter;if(A.type===Sn&&A.format!==wi&&A.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((W!==At||ae!==At&&ae!==vl)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=At,ae=ae!==At&&ae!==an&&A.mipmaps.length>0?vl:At),n.texParameteri(P,n.TEXTURE_WRAP_S,He[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,He[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,He[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,st[W]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,st[ae]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ue[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===At||A.minFilter!==gf&&A.minFilter!==$s||A.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ft(P,A){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",R),T(A));let ae=A.source,ie=d.get(ae);ie===void 0&&(ie={},d.set(ae,ie));let _e=G(A);if(_e!==P.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[_e].usedTimes++;let be=ie[P.__cacheKey];be!==void 0&&(ie[P.__cacheKey].usedTimes--,be.usedTimes===0&&N(A)),P.__cacheKey=_e,P.__webglTexture=ie[_e].texture}return W}function je(P,A,W){return Math.floor(Math.floor(P/W)/A)}function qt(P,A,W,ae){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,ae,A.data);else{_e.sort((Re,D)=>Re.start-D.start);let be=0;for(let Re=1;Re<_e.length;Re++){let D=_e[be],te=_e[Re],ce=D.start+D.count,de=je(te.start,A.width,4),F=je(D.start,A.width,4);te.start<=ce+1&&de===F&&je(te.start+te.count-1,A.width,4)===de?D.count=Math.max(D.count,te.start+te.count-D.start):(++be,_e[be]=te)}_e.length=be+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Re=0,D=_e.length;Re<D;Re++){let te=_e[Re],ce=Math.floor(te.start/4),de=Math.ceil(te.count/4),F=ce%A.width,V=Math.floor(ce/A.width),K=de,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,F,V,K,j,W,ae,A.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Mt(P,A,W){let ae=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ae=n.TEXTURE_3D);let ie=ft(P,A),_e=A.source;t.bindTexture(ae,P.__webglTexture,n.TEXTURE0+W);let be=i.get(_e);if(_e.version!==be.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let j=et.getPrimaries(et.workingColorSpace),ue=A.colorSpace===Yi?null:et.getPrimaries(A.colorSpace),le=A.colorSpace===Yi||j===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=y(A.image,!1,s.maxTextureSize);Q=Fe(A,Q);let xe=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),D=M(A.internalFormat,xe,Re,A.normalized,A.colorSpace,A.isVideoTexture);nt(ae,A);let te,ce=A.mipmaps,de=A.isVideoTexture!==!0,F=be.__version===void 0||ie===!0,V=_e.dataReady,K=v(A,Q);if(A.isDepthTexture)D=m(A.format===Pi,A.type),F&&(de?t.texStorage2D(n.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,xe,Re,null));else if(A.isDataTexture)if(ce.length>0){de&&F&&t.texStorage2D(n.TEXTURE_2D,K,D,ce[0].width,ce[0].height);for(let j=0,ue=ce.length;j<ue;j++)te=ce[j],de?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,te.width,te.height,xe,Re,te.data):t.texImage2D(n.TEXTURE_2D,j,D,te.width,te.height,0,xe,Re,te.data);A.generateMipmaps=!1}else de?(F&&t.texStorage2D(n.TEXTURE_2D,K,D,Q.width,Q.height),V&&qt(A,Q,xe,Re)):t.texImage2D(n.TEXTURE_2D,0,D,Q.width,Q.height,0,xe,Re,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){de&&F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,K,D,ce[0].width,ce[0].height,Q.depth);for(let j=0,ue=ce.length;j<ue;j++)if(te=ce[j],A.format!==ui)if(xe!==null)if(de){if(V)if(A.layerUpdates.size>0){let le=Df(te.width,te.height,A.format,A.type);for(let oe of A.layerUpdates){let Ee=te.data.subarray(oe*le/te.data.BYTES_PER_ELEMENT,(oe+1)*le/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,oe,te.width,te.height,1,xe,Ee)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,te.width,te.height,Q.depth,xe,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,D,te.width,te.height,Q.depth,0,te.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,te.width,te.height,Q.depth,xe,Re,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,D,te.width,te.height,Q.depth,0,xe,Re,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{de&&F&&t.texStorage2D(n.TEXTURE_2D,K,D,ce[0].width,ce[0].height);for(let j=0,ue=ce.length;j<ue;j++)te=ce[j],A.format!==ui?xe!==null?de?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,te.width,te.height,xe,te.data):t.compressedTexImage2D(n.TEXTURE_2D,j,D,te.width,te.height,0,te.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,te.width,te.height,xe,Re,te.data):t.texImage2D(n.TEXTURE_2D,j,D,te.width,te.height,0,xe,Re,te.data)}else if(A.isDataArrayTexture)if(de){if(F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,K,D,Q.width,Q.height,Q.depth),V)if(A.layerUpdates.size>0){let j=Df(Q.width,Q.height,A.format,A.type);for(let ue of A.layerUpdates){let le=Q.data.subarray(ue*j/Q.data.BYTES_PER_ELEMENT,(ue+1)*j/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,Q.width,Q.height,1,xe,Re,le)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xe,Re,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,xe,Re,Q.data);else if(A.isData3DTexture)de?(F&&t.texStorage3D(n.TEXTURE_3D,K,D,Q.width,Q.height,Q.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xe,Re,Q.data)):t.texImage3D(n.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,xe,Re,Q.data);else if(A.isFramebufferTexture){if(F)if(de)t.texStorage2D(n.TEXTURE_2D,K,D,Q.width,Q.height);else{let j=Q.width,ue=Q.height;for(let le=0;le<K;le++)t.texImage2D(n.TEXTURE_2D,le,D,j,ue,0,xe,Re,null),j>>=1,ue>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==j){j.appendChild(Q),h.add(A),j.onpaint=Ee=>{let Ie=Ee.changedElements;for(let Pt of h)Ie.includes(Pt.image)&&(Pt.needsUpdate=!0)},j.requestPaint();return}let ue;try{ue=j.getElementImageDefaultSize(Q)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;j.requestPaint();return}let le=Math.ceil(ue.width),oe=Math.ceil(ue.height);if(le===0||oe===0)return;(F||P.__width!==le||P.__height!==oe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,le,oe,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=le,P.__height=oe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:le,height:oe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&F){let j=Ve(ce[0]);t.texStorage2D(n.TEXTURE_2D,K,D,j.width,j.height)}for(let j=0,ue=ce.length;j<ue;j++)te=ce[j],de?V&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,xe,Re,te):t.texImage2D(n.TEXTURE_2D,j,D,xe,Re,te);A.generateMipmaps=!1}else if(de){if(F){let j=Ve(Q);t.texStorage2D(n.TEXTURE_2D,K,D,j.width,j.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Re,Q)}else t.texImage2D(n.TEXTURE_2D,0,D,xe,Re,Q);b(A)&&A.mipmapsAutoUpdate===!0&&S(ae),be.__version=_e.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function An(P,A,W){if(A.image.length!==6)return;let ae=ft(P,A),ie=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let _e=i.get(ie);if(ie.version!==_e.__version||ae===!0){t.activeTexture(n.TEXTURE0+W);let be=et.getPrimaries(et.workingColorSpace),ne=A.colorSpace===Yi?null:et.getPrimaries(A.colorSpace),Q=A.colorSpace===Yi||be===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Re=A.image[0]&&A.image[0].isDataTexture,D=[];for(let oe=0;oe<6;oe++)!xe&&!Re?D[oe]=y(A.image[oe],!0,s.maxCubemapSize):D[oe]=Re?A.image[oe].image:A.image[oe],D[oe]=Fe(A,D[oe]);let te=D[0],ce=r.convert(A.format,A.colorSpace),de=r.convert(A.type),F=M(A.internalFormat,ce,de,A.normalized,A.colorSpace),V=A.isVideoTexture!==!0,K=_e.__version===void 0||ae===!0,j=ie.dataReady,ue=v(A,te);nt(n.TEXTURE_CUBE_MAP,A);let le;if(A.isDepthTexture){if(F=m(A.format===Pi,A.type),K)if(V)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,F,te.width,te.height);else for(let oe=0;oe<6;oe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,F,te.width,te.height,0,ce,de,null)}else if(xe){V&&K&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,F,te.width,te.height);for(let oe=0;oe<6;oe++){le=D[oe].mipmaps;for(let Ee=0;Ee<le.length;Ee++){let Ie=le[Ee];A.format!==ui?ce!==null?V?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee,0,0,Ie.width,Ie.height,ce,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee,F,Ie.width,Ie.height,0,Ie.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee,0,0,Ie.width,Ie.height,ce,de,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee,F,Ie.width,Ie.height,0,ce,de,Ie.data)}}}else{if(le=A.mipmaps,V&&K){le.length>0&&ue++;let oe=Ve(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,F,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Re){V?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,D[oe].width,D[oe].height,ce,de,D[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,F,D[oe].width,D[oe].height,0,ce,de,D[oe].data);for(let Ee=0;Ee<le.length;Ee++){let Pt=le[Ee].image[oe].image;V?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee+1,0,0,Pt.width,Pt.height,ce,de,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee+1,F,Pt.width,Pt.height,0,ce,de,Pt.data)}}else{V?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ce,de,D[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,F,ce,de,D[oe]);for(let Ee=0;Ee<le.length;Ee++){let Ie=le[Ee];V?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee+1,0,0,ce,de,Ie.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ee+1,F,ce,de,Ie.image[oe])}}}b(A)&&A.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),_e.__version=ie.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function _t(P,A,W,ae,ie,_e){let be=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),Q=M(W.internalFormat,be,ne,W.normalized,W.colorSpace),xe=i.get(A),Re=i.get(W);if(Re.__renderTarget=A,!xe.__hasExternalTextures){let D=Math.max(1,A.width>>_e),te=Math.max(1,A.height>>_e);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,Q,D,te,A.depth,0,be,ne,null):t.texImage2D(ie,_e,Q,D,te,0,be,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ie,Re.__webglTexture,0,vt(A)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ie,Re.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(P,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let ae=A.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,_e=m(A.stencilBuffer,ie),be=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(A),_e,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(A),_e,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,P)}else{let ae=A.textures;for(let ie=0;ie<ae.length;ie++){let _e=ae[ie],be=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),Q=M(_e.internalFormat,be,ne,_e.normalized,_e.colorSpace);ye(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(A),Q,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(A),Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(P,A,W){let ae=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(A.depthTexture);ie.__renderTarget=A;let _e=ae?A.depthTexture.image[0]:A.depthTexture.image;(!ie.__webglTexture||_e.width!==A.width||_e.height!==A.height)&&(_e.width=A.width,_e.height=A.height,A.depthTexture.needsUpdate=!0),ae?ge(A.depthTexture,0):me(A.depthTexture,0);let be=ie.__webglTexture,ne=vt(A),Q=ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,xe=A.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===wi)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Q,be,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Q,be,0);else if(A.depthTexture.format===Pi)ye(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,Q,be,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,xe,Q,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(P){let A=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ae){let ie=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),A.__depthDisposeCallback=ie}A.__boundDepthTexture=ae}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let ae=0;ae<6;ae++)Bt(A.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?Bt(A.__webglFramebuffer[0],P,0):Bt(A.__webglFramebuffer,P,0);else if(W){A.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ae]),A.__webglDepthbuffer[ae]===void 0)A.__webglDepthbuffer[ae]=n.createRenderbuffer(),Ln(A.__webglDepthbuffer[ae],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ln(A.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(P,A,W){let ae=i.get(P);A!==void 0&&_t(ae.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&sn(P)}function yn(P){let A=P.texture,W=i.get(P),ae=i.get(A);P.addEventListener("dispose",L),T(P);let ie=P.textures,_e=P.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=A.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[ne][Q]=n.createFramebuffer()}else W.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<A.mipmaps.length;ne++)W.__webglFramebuffer[ne]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(be)for(let ne=0,Q=ie.length;ne<Q;ne++){let xe=i.get(ie[ne]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ie.length;ne++){let Q=ie[ne];W.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let xe=r.convert(Q.format,Q.colorSpace),Re=r.convert(Q.type),D=M(Q.internalFormat,xe,Re,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),te=vt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,D,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ln(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),nt(n.TEXTURE_CUBE_MAP,A);for(let ne=0;ne<6;ne++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_t(W.__webglFramebuffer[ne][Q],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Q);else _t(W.__webglFramebuffer[ne],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(A)?S(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,Q=ie.length;ne<Q;ne++){let xe=ie[ne],Re=i.get(xe),D=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Re.__webglTexture),nt(D,xe),_t(W.__webglFramebuffer,P,xe,n.COLOR_ATTACHMENT0+ne,D,0),b(xe)&&S(D)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),nt(ne,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)_t(W.__webglFramebuffer[Q],P,A,n.COLOR_ATTACHMENT0,ne,Q);else _t(W.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ne,0);b(A)?S(ne):A.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&sn(P)}function z(P){let A=P.textures;for(let W=0,ae=A.length;W<ae;W++){let ie=A[W];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let _e=E(P),be=i.get(ie).__webglTexture;t.bindTexture(_e,be),S(_e),t.unbindTexture()}}}let bn=[];function xt(P){if(P.samples>0){if(ye(P)===!1){let A=P.textures,W=P.width,ae=P.height,ie=n.COLOR_BUFFER_BIT,_e=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(P),ne=A.length>1;if(ne)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Re=i.get(A[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,W,ae,0,0,W,ae,ie,n.NEAREST),c===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bn.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Re=i.get(A[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function vt(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let A=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function kt(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Fe(P,A){let W=P.colorSpace,ae=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==wo&&W!==Yi&&(et.getTransfer(W)===at?(ae!==ui||ie!==Pn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",W)),A}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=$,this.getTextureUnits=ee,this.setTextureUnits=he,this.setTexture2D=me,this.setTexture2DArray=re,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=rn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ye,this.dispose=U}function WS(n,e){function t(i,s=Yi){let r,o=et.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===xf)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===yl)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Zt)return n.HALF_FLOAT;if(i===bf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===ui)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===ra||i===oa||i===aa||i===ca)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===kl||i===Ll||i===Dl||i===Nl||i===la||i===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===kl)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ll)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Fl||i===Bl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===$l||i===Xl||i===ql||i===Yl||i===Zl||i===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jl||i===Kl||i===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jl)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eu||i===tu||i===ua||i===nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===eu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:$S,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Wf,_={},y=t.getContextAttributes(),b=null,S=null,E=[],M=[],m=new we,v=null,T=null,w=new on;w.viewport=new bt;let R=new on;R.viewport=new bt;let L=[w,R],I=new xl,k=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let me=E[G];return me===void 0&&(me=new Pr,E[G]=me),me.getTargetRaySpace()},this.getControllerGrip=function(G){let me=E[G];return me===void 0&&(me=new Pr,E[G]=me),me.getGripSpace()},this.getHand=function(G){let me=E[G];return me===void 0&&(me=new Pr,E[G]=me),me.getHandSpace()};function Y(G){let me=M.indexOf(G.inputSource);if(me===-1)return;let re=E[me];re!==void 0&&(re.update(G.inputSource,G.frame,l||o),re.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<E.length;G++){let me=M[G];me!==null&&(M[G]=null,E[G].disconnect(me))}k=null,U=null,g.reset();for(let G in _)delete _[G];if(e.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),T!==null){let G=T.camera;G.fov=T.fov,G.zoom=T.zoom,G.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Pe=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=y.stencil?Pi:wi,Pe=y.stencil?Xs:li);let He={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new zt(f.textureWidth,f.textureHeight,{format:ui,type:Pn,depthTexture:new Wi(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new zt(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(G){for(let me=0;me<G.removed.length;me++){let re=G.removed[me],Pe=M.indexOf(re);Pe>=0&&(M[Pe]=null,E[Pe].disconnect(re))}for(let me=0;me<G.added.length;me++){let re=G.added[me],Pe=M.indexOf(re);if(Pe===-1){for(let He=0;He<E.length;He++)if(He>=M.length){M.push(re),Pe=He;break}else if(M[He]===null){M[He]=re,Pe=He;break}if(Pe===-1)break}let ge=E[Pe];ge&&ge.connect(re)}}function H(G,me){me===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(me.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let me=G.near,re=G.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(re=g.depthFar)),I.near=R.near=w.near=me,I.far=R.far=w.far=re,(k!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,U=I.far),I.layers.mask=G.layers.mask|6,w.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let Pe=G.parent,ge=I.cameras;H(I,Pe);for(let He=0;He<ge.length;He++)H(ge[He],Pe);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&G.isPerspectiveCamera&&(T={camera:G,fov:G.fov,zoom:G.zoom}),$(G,I,Pe)};function $(G,me,re){re===null?G.matrix.copy(me.matrixWorld):(G.matrix.copy(re.matrixWorld),G.matrix.invert(),G.matrix.multiply(me.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(me.projectionMatrix),G.projectionMatrixInverse.copy(me.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ar*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(G){return _[G]};let ee=null;function he(G,me){if(u=me.getViewerPose(l||o),p=me,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Pe=!1;re.length!==I.cameras.length&&(I.cameras.length=0,Pe=!0);for(let Ue=0;Ue<re.length;Ue++){let nt=re[Ue],ft=null;if(d!==null)ft=d.getViewport(nt);else{let qt=h.getViewSubImage(f,nt);ft=qt.viewport,Ue===0&&(e.setRenderTargetTextures(S,qt.colorTexture,qt.depthStencilTexture),e.setRenderTarget(S))}let je=L[Ue];je===void 0&&(je=new on,je.layers.enable(Ue),je.viewport=new bt,L[Ue]=je),je.matrix.fromArray(nt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(nt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Ue===0&&(I.matrix.copy(je.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Pe===!0&&I.cameras.push(je)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Ue=h.getDepthInformation(re[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<re.length;Ue++){let nt=re[Ue].camera;if(nt){let ft=_[nt];ft||(ft=new Lo,_[nt]=ft);let je=h.getCameraImage(nt);ft.sourceTexture=je}}}}for(let re=0;re<E.length;re++){let Pe=M[re],ge=E[re];Pe!==null&&ge!==void 0&&ge.update(Pe,me,l||o)}ee&&ee(G,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let Te=new j0;Te.setAnimationLoop(he),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},qS=new ct,og=new Xe;og.set(-1,0,0,0,1,0,0,0,1);function YS(n,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,If(n)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,y,b,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),h(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),f(g,_),_.isMeshPhysicalMaterial&&d(g,_,S)):_.isMeshMatcapMaterial?(r(g,_),p(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?c(g,_,y,b):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===ln&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===ln&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=e.get(_),b=y.envMap,S=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(qS.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(og),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,y,b){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=b*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let y=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZS(n,e,t,i){let s={},r={};function o(y,b){let S=b.program;i.uniformBlockBinding(y,S,s[y.id])}function a(y,b){let S=s[y.id];S===void 0&&(p(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(y,E);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let b=n.createBuffer(),S=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],S=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,m=S.length;M<m;M++){let v=S[M];if(Array.isArray(v))for(let T=0,w=v.length;T<w;T++)u(v[T],M,T,E);else u(v,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,S,E){if(f(y,b,S,E)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let v=0;for(let T=0;T<m.length;T++){let w=m[T],R=x(w,!0);h(w,y.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function h(y,b,S){typeof y=="number"||typeof y=="boolean"?b[S]=y:y.isMatrix3?(b[S]=y.elements[0],b[S+1]=y.elements[1],b[S+2]=y.elements[2],b[S+3]=0,b[S+4]=y.elements[3],b[S+5]=y.elements[4],b[S+6]=y.elements[5],b[S+7]=0,b[S+8]=y.elements[6],b[S+9]=y.elements[7],b[S+10]=y.elements[8],b[S+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-S),S):y.toArray(b,S)}function f(y,b,S,E){let M=y.value,m=b+"_"+S;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let v=E[m],T=!1;for(let w=0;w<M.length;w++)d(M[w],v,w)===!0&&(T=!0);return T}return d(M,E,m)}function d(y,b,S){if(b[S]===void 0)return typeof y=="number"||typeof y=="boolean"?b[S]=y:ArrayBuffer.isView(y)?b[S]=y.slice():b[S]=y.clone(),!0;{let E=b[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let b=y.uniforms,S=0,E=16;for(let m=0,v=b.length;m<v;m++){let T=Array.isArray(b[m])?b[m]:[b[m]];for(let w=0,R=T.length;w<R;w++){let L=T[w],I=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(b[m])||Array.isArray(L.value),U=S;for(let N=0,Z=I.length;N<Z;N++){let H=I[N],$=x(H,k),ee=S%E,he=ee%$.boundary,Te=ee+he;S+=he,Te!==0&&E-Te<$.storage&&(S+=E-Te),N===0&&(U=S),S+=$.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((S-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let M=S%E;return M>0&&(S+=E-M),y.__size=S,y.__cache={},this}function x(y,b){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let b=y.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function JS(){return Ii===null&&(Ii=new Bs(jS,16,16,ps,Zt),Ii.name="DFG_LUT",Ii.minFilter=an,Ii.magFilter=an,Ii.wrapS=Mi,Ii.wrapT=Mi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var lu=class{constructor(e={}){let{canvas:t=y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,g=new Set([El,Tl,wl]),_=new Set([Pn,li,Hr,Xs,bl,Ml]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,L=null,I=null,k=null,U=null;this._outputColorSpace=Bn;let Y=0,N=0,Z=null,H=-1,$=null,ee=new bt,he=new bt,Te=null,G=new ve(0),me=0,re=t.width,Pe=t.height,ge=1,He=null,st=null,Ue=new bt(0,0,re,Pe),nt=new bt(0,0,re,Pe),ft=!1,je=new os,qt=new jc,Mt=!1,An=!1,_t=new ct,Ln=new O,Bt=new bt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function yn(){return Z===null?ge:1}let z=i;function bn(C,B){return t.getContext(C,B)}let xt,vt,ye,kt,Fe,Ve,P,A,W,ae,ie,_e,be,ne,Q,xe,Re,D,te,ce,de,F,V;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",oe,!1),z===null){let B="webgl2";if(z=bn(B,C),z===null)throw bn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}K()}catch(C){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ge("WebGLRenderer: "+C.message),C}function K(){xt=new cM(z),xt.init(),de=new WS(z,xt),vt=new Jb(z,xt,e,de),ye=new VS(z,xt),vt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),I=z.createFramebuffer(),k=z.createFramebuffer(),U=z.createFramebuffer(),kt=new hM(z),Fe=new CS,Ve=new GS(z,xt,ye,Fe,vt,de,kt),P=new aM(w),A=new uy(z),F=new Zb(z,A),W=new lM(z,A,kt,F),ae=new dM(z,W,A,F,kt),D=new fM(z,vt,Ve),Q=new Kb(Fe),ie=new AS(w,P,xt,vt,F,Q),_e=new YS(w,Fe),be=new PS,ne=new OS(xt),Re=new Yb(w,P,ye,ae,p,c),xe=new HS(w,ae,vt),V=new ZS(z,kt,vt,ye),te=new jb(z,xt,kt),ce=new uM(z,xt,kt),kt.programs=ie.programs,w.capabilities=vt,w.extensions=xt,w.properties=Fe,w.renderLists=be,w.shadowMap=xe,w.state=ye,w.info=kt}x!==Pn&&(T=new mM(x,t.width,t.height,a,s,r));let j=new $f(w,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C===void 0||C===ge||(ge=C,this.setSize(re,Pe,!1))},this.getSize=function(C){return C.set(re,Pe)},this.setSize=function(C,B,J=!0){if(j.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}re=C,Pe=B,t.width=Math.floor(C*ge),t.height=Math.floor(B*ge),J===!0&&(t.style.width=C+"px",t.style.height=B+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(re*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(C,B,J){re=C,Pe=B,ge=J,t.width=Math.floor(C*J),t.height=Math.floor(B*J),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(x===Pn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ee)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,B,J,X){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,B,J,X),ye.viewport(ee.copy(Ue).multiplyScalar(yn()).round())},this.getScissor=function(C){return C.copy(nt)},this.setScissor=function(C,B,J,X){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,B,J,X),ye.scissor(he.copy(nt).multiplyScalar(yn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){ye.setScissorTest(ft=C)},this.setOpaqueSort=function(C){He=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,J=!0){let X=0;if(C){let q=!1;if(Z!==null){let Me=Z.texture.format;q=g.has(Me)}if(q){let Me=Z.texture.type,ke=_.has(Me),Se=Re.getClearColor(),Ce=Re.getClearAlpha(),Be=Se.r,$e=Se.g,tt=Se.b;ke?(y[0]=Be,y[1]=$e,y[2]=tt,y[3]=Ce,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=Be,b[1]=$e,b[2]=tt,b[3]=Ce,z.clearBufferiv(z.COLOR,0,b))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),T!==null&&T.dispose(),Re.dispose(),be.dispose(),ne.dispose(),Ve.dispose(),Fe.dispose(),P.dispose(),ae.dispose(),W.dispose(),F.dispose(),V.dispose(),ie.dispose(),j.dispose(),j.removeEventListener("sessionstart",_i),j.removeEventListener("sessionend",xi),On.stop()};function ue(C){C.preventDefault(),Af("WebGLRenderer: Context Lost."),R=!0}function le(){Af("WebGLRenderer: Context Restored."),R=!1;let C=kt.autoReset,B=xe.enabled,J=xe.autoUpdate,X=xe.needsUpdate,q=xe.type;K(),kt.autoReset=C,xe.enabled=B,xe.autoUpdate=J,xe.needsUpdate=X,xe.type=q}function oe(C){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let B=C.target;B.removeEventListener("dispose",Ee),Ie(B)}function Ie(C){Pt(C),Fe.remove(C)}function Pt(C){let B=Fe.get(C).programs;B!==void 0&&(B.forEach(function(J){ie.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,J,X,q,Me){B===null&&(B=sn);let ke=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=Lx(C,B,J,X,q);ye.setMaterial(X,ke);let Ce=J.index,Be=1;if(X.wireframe===!0){if(Ce=W.getWireframeAttribute(J),Ce===void 0)return;Be=2}let $e=J.drawRange,tt=J.attributes.position,Oe=$e.start*Be,Qe=($e.start+$e.count)*Be;Me!==null&&(Oe=Math.max(Oe,Me.start*Be),Qe=Math.min(Qe,(Me.start+Me.count)*Be)),Ce!==null?(Oe=Math.max(Oe,0),Qe=Math.min(Qe,Ce.count)):tt!=null&&(Oe=Math.max(Oe,0),Qe=Math.min(Qe,tt.count));let Dt=Qe-Oe;if(Dt<0||Dt===1/0)return;F.setup(q,X,Se,J,Ce);let St,yt=te;if(Ce!==null&&(St=A.get(Ce),yt=ce,yt.setIndex(St)),q.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*yn()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(q.isLine){let un=X.linewidth;un===void 0&&(un=1),ye.setLineWidth(un*yn()),q.isLineSegments?yt.setMode(z.LINES):q.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else q.isPoints?yt.setMode(z.POINTS):q.isSprite&&yt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let un=q._multiDrawStarts,Le=q._multiDrawCounts,Mn=q._multiDrawCount,lt=Ce?A.get(Ce).bytesPerElement:1,As=Fe.get(X).currentProgram.getUniforms();for(let hn=0;hn<Mn;hn++)As.setValue(z,"_gl_DrawID",hn),yt.render(un[hn]/lt,Le[hn])}else if(q.isInstancedMesh)yt.renderInstances(Oe,Dt,q.count);else if(J.isInstancedBufferGeometry){let un=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Le=Math.min(J.instanceCount,un);yt.renderInstances(Oe,Dt,Le)}else yt.render(Oe,Dt)};function Cn(C,B,J,X){L!==null&&C.isNodeMaterial&&L.setObject(X,C),Mt===!0&&Q.setState(C,J,!1),C.transparent===!0&&C.side===Ci&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,lo(C,B,X),C.side=hs,C.needsUpdate=!0,lo(C,B,X),C.side=Ci):lo(C,B,X)}this.compile=function(C,B,J=null){J===null&&(J=C),L!==null&&L.renderStart(C,B,J),M=ne.get(J),M.init(B),v.push(M),J.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),An=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,An),Mt===!0&&Q.setGlobalState(this.clippingPlanes,B),L!==null&&xe.render(M.state.shadowsArray,J,B);let X=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Me=q.material;if(Me)if(Array.isArray(Me))for(let ke=0;ke<Me.length;ke++){let Se=Me[ke];Cn(Se,J,B,q),X.add(Se)}else Cn(Me,J,B,q),X.add(Me)}),M=v.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(C,B,J=null){let X=this.compile(C,B,J);return new Promise(q=>{function Me(){if(X.forEach(function(ke){let Ce=Fe.get(ke).currentProgram;(Ce===void 0||Ce.isReady())&&X.delete(ke)}),X.size===0){q(C);return}setTimeout(Me,10)}xt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Dn=null;function Nn(C){Dn&&Dn(C)}function _i(){On.stop()}function xi(){On.start()}let On=new j0;On.setAnimationLoop(Nn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(C){Dn=C,j.setAnimationLoop(C),C===null?On.stop():On.start()},j.addEventListener("sessionstart",_i),j.addEventListener("sessionend",xi),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(C,B);let J=j.enabled===!0&&j.isPresenting===!0,X=T!==null&&(Z===null||J)&&T.begin(w,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(B),B=j.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,B,Z),M=ne.get(C,v.length),M.init(B),M.state.textureUnits=Ve.getTextureUnits(),v.push(M),_t.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qt.setFromArrayCamera(B):je.setFromProjectionMatrix(_t,qn,B.reversedDepth),An=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,An),E=be.get(C,m.length),E.init(),m.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let ke=w.xr.getDepthSensingMesh();ke!==null&&Es(ke,B,-1/0,w.sortObjects)}Es(C,B,0,w.sortObjects),E.finish(),L!==null&&L.updateLights(M.state.lightsArray),w.sortObjects===!0&&E.sort(He,st),rn=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,rn&&Re.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&Q.beginShadows();let q=M.state.shadowsArray;if(xe.render(q,C,B),Mt===!0&&Q.endShadows(),(X&&T.hasRenderPass())===!1){let ke=E.opaque,Se=E.transmissive;if(M.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(Se.length>0)for(let Be=0,$e=Ce.length;Be<$e;Be++){let tt=Ce[Be];Bp(ke,Se,C,tt)}rn&&Re.render(C);for(let Be=0,$e=Ce.length;Be<$e;Be++){let tt=Ce[Be];Fp(E,C,tt,tt.viewport)}}else Se.length>0&&Bp(ke,Se,C,B),rn&&Re.render(C),Fp(E,C,B)}Z!==null&&N===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),X&&T.end(w),C.isScene===!0&&C.onAfterRender(w,C,B),F.resetDefaultState(),H=-1,$=null,v.pop(),v.length>0?(M=v[v.length-1],Ve.setTextureUnits(M.state.textureUnits),Mt===!0&&Q.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,L!==null&&L.renderEnd()};function Es(C,B,J,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let ke=B.isArrayCamera?qt:je;if(!C.frustumCulled||C.intersectsFrustum(ke)){X&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);let Se=ae.update(C),Ce=C.material;Ce.visible&&E.push(C,Se,Ce,J,Bt.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let ke=B.isArrayCamera?qt:je;if(!C.frustumCulled||C.intersectsFrustum(ke)){let Se=ae.update(C),Ce=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Bt.copy(Se.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(Ce)){let Be=Se.groups;for(let $e=0,tt=Be.length;$e<tt;$e++){let Oe=Be[$e],Qe=Ce[Oe.materialIndex];Qe&&Qe.visible&&E.push(C,Se,Qe,J,Bt.z,Oe,B)}}else Ce.visible&&E.push(C,Se,Ce,J,Bt.z,null,B)}}}let Me=C.children;for(let ke=0,Se=Me.length;ke<Se;ke++)Es(Me[ke],B,J,X)}function Fp(C,B,J,X){let{opaque:q,transmissive:Me,transparent:ke}=C;M.setupLightsView(J),Mt===!0&&Q.setGlobalState(w.clippingPlanes,J),X&&ye.viewport(ee.copy(X)),q.length>0&&ja(q,B,J),Me.length>0&&ja(Me,B,J),ke.length>0&&ja(ke,B,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Bp(C,B,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Oe=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new zt(1,1,{generateMipmaps:!0,type:Oe?Zt:Pn,minFilter:$s,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let Me=M.state.transmissionRenderTarget[X.id],ke=X.viewport||ee;Me.setSize(ke.z*w.transmissionResolutionScale,ke.w*w.transmissionResolutionScale);let Se=w.getRenderTarget(),Ce=w.getActiveCubeFace(),Be=w.getActiveMipmapLevel();w.setRenderTarget(Me),w.getClearColor(G),me=w.getClearAlpha(),me<1&&w.setClearColor(16777215,.5),w.clear(),rn&&Re.render(J);let $e=w.toneMapping;w.toneMapping=Ri;let tt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),Mt===!0&&Q.setGlobalState(w.clippingPlanes,X),ja(C,J,X),Ve.updateMultisampleRenderTarget(Me),Ve.updateRenderTargetMipmap(Me),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Qe=0,Dt=B.length;Qe<Dt;Qe++){let St=B[Qe],{object:yt,geometry:un,material:Le,group:Mn}=St;if(Le.side===Ci&&yt.layers.test(X.layers)){let lt=Le.side;Le.side=ln,Le.needsUpdate=!0,zp(yt,J,X,un,Le,Mn),Le.side=lt,Le.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ve.updateMultisampleRenderTarget(Me),Ve.updateRenderTargetMipmap(Me))}w.setRenderTarget(Se,Ce,Be),w.setClearColor(G,me),tt!==void 0&&(X.viewport=tt),w.toneMapping=$e}function ja(C,B,J){let X=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Me=C.length;q<Me;q++){let ke=C[q],{object:Se,geometry:Ce,group:Be}=ke,$e=ke.material;$e.allowOverride===!0&&X!==null&&($e=X),Se.layers.test(J.layers)&&zp(Se,B,J,Ce,$e,Be)}}function zp(C,B,J,X,q,Me){L!==null&&q.isNodeMaterial&&L.setObject(C,q),C.onBeforeRender(w,B,J,X,q,Me),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(w,B,J,X,C,Me),q.transparent===!0&&q.side===Ci&&q.forceSinglePass===!1?(q.side=ln,q.needsUpdate=!0,w.renderBufferDirect(J,B,X,q,C,Me),q.side=hs,q.needsUpdate=!0,w.renderBufferDirect(J,B,X,q,C,Me),q.side=Ci):w.renderBufferDirect(J,B,X,q,C,Me),C.onAfterRender(w,B,J,X,q,Me)}function Hp(C){let B=0;for(let J of C)J.texture!==null&&B++;return B}function lo(C,B,J){B.isScene!==!0&&(B=sn);let X=Fe.get(C),q=M.state.lights,Me=M.state.shadowsArray,ke=q.state.version,Se=ie.getParameters(C,q.state,Me,B,J,M.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Se),Be=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let $e=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=P.get(C.envMap||X.environment,$e),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",Ee),Be=new Map,X.programs=Be,X.programVariants=new Map);let tt=Be.get(Ce);if(tt!==void 0){if(X.currentProgram===tt&&X.lightsStateVersion===ke)return Gp(C,Se),tt}else Se.uniforms=ie.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,J,Se),C.onBeforeCompile(Se,w),tt=ie.acquireProgram(Se,Ce),Be.set(Ce,tt),X.uniforms=Se.uniforms;let Oe=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Oe.clippingPlanes=Q.uniform),Gp(C,Se),X.needsLights=Nx(C),X.lightsStateVersion=ke,X.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Hp(M.state.lightProbeGridArray),X.currentProgram=tt,X.uniformsList=null,tt}function kx(C,B,J,X,q){let Me=Fe.get(C),ke=Me.currentProgram.id+","+X+","+q,Se=Me.programVariants.get(ke);return Se===void 0?(Se=lo(C,B,J),Me.programVariants.set(ke,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=q),Se}function Vp(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Gp(C,B){let J=Fe.get(C);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Lx(C,B,J,X,q){B.isScene!==!0&&(B=sn),Ve.resetTextureUnits();let Me=B.fog,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Se=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:et.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Be=P.get(X.envMap||ke,Ce),$e=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!J.morphAttributes.position,Qe=!!J.morphAttributes.normal,Dt=!!J.morphAttributes.color,St=Ri;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(St=w.toneMapping);let yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,un=yt!==void 0?yt.length:0,Le=Fe.get(X),Mn=M.state.lights;if(Mt===!0&&(An===!0||C!==$)){let Tt=C===$&&X.id===H;Q.setState(X,C,Tt)}let lt=!1,As=!1;X.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Mn.state.version||q.isBatchedMesh&&Le.batching===!1||!q.isBatchedMesh&&Le.batching===!0||q.isBatchedMesh&&Le.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Le.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Le.instancing===!1||!q.isInstancedMesh&&Le.instancing===!0||q.isSkinnedMesh&&Le.skinning===!1||!q.isSkinnedMesh&&Le.skinning===!0||q.isInstancedMesh&&Le.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Le.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Le.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Le.instancingMorph===!1&&q.morphTexture!==null||Le.envMap!==Be||X.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Q.numPlanes||Le.numIntersection!==Q.numIntersection)||Le.vertexAlphas!==$e||Le.vertexTangents!==tt||Le.morphTargets!==Oe||Le.morphNormals!==Qe||Le.morphColors!==Dt||Le.morphTargetsCount!==un||Le.numLightProbeGrids!==Hp(M.state.lightProbeGridArray)?lt=!0:(Le.outputColorSpace!==Se||Le.toneMapping!==St)&&(As=!0):(lt=!0,Le.__version=X.version);let hn=Le.currentProgram;(lt===!0||As===!0)&&(hn=As===!0?kx(X,B,q,Se,St):lo(X,B,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,hn,Le));let Ja=!1,es=!1,Cs=!1,rt=hn.getUniforms(),tn=Le.uniforms;if(ye.useProgram(hn.program)&&(Ja=!0,es=!0,Cs=!0),X.id!==H&&(H=X.id,es=!0),Ja||$!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),rt.setValue(z,"projectionMatrix",C.projectionMatrix),rt.setValue(z,"viewMatrix",C.matrixWorldInverse);let Yt=rt.map.cameraPosition;Yt!==void 0&&Yt.setValue(z,Ln.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&rt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&rt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),$!==C&&($=C,es=!0,Cs=!0)}if(Le.needsLights&&(Mn.state.sunShadowMap.length>0&&rt.setValue(z,"sunShadowMap",Mn.state.sunShadowMap,Ve),Mn.state.directionalShadowMap.length>0&&rt.setValue(z,"directionalShadowMap",Mn.state.directionalShadowMap,Ve),Mn.state.spotShadowMap.length>0&&rt.setValue(z,"spotShadowMap",Mn.state.spotShadowMap,Ve),Mn.state.pointShadowMap.length>0&&rt.setValue(z,"pointShadowMap",Mn.state.pointShadowMap,Ve)),q.isSkinnedMesh){rt.setOptional(z,q,"bindMatrix"),rt.setOptional(z,q,"bindMatrixInverse");let Tt=q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),rt.setValue(z,"boneTexture",Tt.boneTexture,Ve))}q.isBatchedMesh&&(rt.setOptional(z,q,"batchingTexture"),rt.setValue(z,"batchingTexture",q._matricesTexture,Ve),rt.setOptional(z,q,"batchingIdTexture"),rt.setValue(z,"batchingIdTexture",q._indirectTexture,Ve),rt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(z,"batchingColorTexture",q._colorsTexture,Ve));let ni=J.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&D.update(q,J,hn),(es||Le.receiveShadow!==q.receiveShadow)&&(Le.receiveShadow=q.receiveShadow,rt.setValue(z,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=JS()),es){if(rt.setValue(z,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&Dx(tn,Cs),Me&&X.fog===!0&&_e.refreshFogUniforms(tn,Me),_e.refreshMaterialUniforms(tn,X,ge,Pe,M.state.transmissionRenderTarget[C.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Tt=S,Yt=0;for(let vi of M.state.lightProbeGridArray)vi.texture!==null&&(Tt.textures[Yt]=vi.texture,Tt.min[Yt]=vi.boundingBox.min,Tt.max[Yt]=vi.boundingBox.max,Tt.resolution[Yt]=vi.resolution,Tt.intensity[Yt]=vi.intensity,Yt++);for(let vi in Tt)Tt[vi].length=Yt;tn.probesSH.value=Tt.textures,tn.probesMin.value=Tt.min,tn.probesMax.value=Tt.max,tn.probesResolution.value=Tt.resolution,tn.probesIntensity.value=Tt.intensity}Gr.upload(z,Vp(Le),tn,Ve)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gr.upload(z,Vp(Le),tn,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&rt.setValue(z,"center",q.center),rt.setValue(z,"modelViewMatrix",q.modelViewMatrix),rt.setValue(z,"normalMatrix",q.normalMatrix),rt.setValue(z,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Tt=X.uniformsGroups;for(let Yt=0,vi=Tt.length;Yt<vi;Yt++){let $p=Tt[Yt];V.update($p,hn),V.bind($p,hn)}}return hn}function Dx(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Nx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,B,J){let X=Fe.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(C.texture).__webglTexture=B,Fe.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let J=Fe.get(C);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,J=0){Z=C,Y=B,N=J;let X=null,q=!1,Me=!1;if(C){let Se=Fe.get(C);if(Se.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,Se.__webglFramebuffer),ee.copy(C.viewport),he.copy(C.scissor),Te=C.scissorTest,ye.viewport(ee),ye.scissor(he),ye.setScissorTest(Te),H=-1;return}else if(Se.__webglFramebuffer===void 0)Ve.setupRenderTarget(C);else if(Se.__hasExternalTextures)Ve.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(Se.__boundDepthTexture!==$e){if($e!==null&&Fe.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(C)}}let Ce=C.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Be=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?X=Be[B][J]:X=Be[B],q=!0):C.samples>0&&Ve.useMultisampledRTT(C)===!1?X=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?X=Be[J]:X=Be,ee.copy(C.viewport),he.copy(C.scissor),Te=C.scissorTest}else ee.copy(Ue).multiplyScalar(ge).round(),he.copy(nt).multiplyScalar(ge).round(),Te=ft;if(J!==0&&(X=I),ye.bindFramebuffer(z.FRAMEBUFFER,X)&&ye.drawBuffers(C,X),ye.viewport(ee),ye.scissor(he),ye.setScissorTest(Te),q){let Se=Fe.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,J)}else if(Me){let Se=B;for(let Ce=0;Ce<C.textures.length;Ce++){let Be=Fe.get(C.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,J,Se)}}else if(C!==null&&J!==0){let Se=Fe.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,J)}H=-1};function Wp(C){let B=Fe.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=vt.textureFormatReadable(C.format),B.__typeReadable=vt.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,J,X,q,Me,ke,Se=0){if(!(C&&C.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ce=Ce[ke]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Be=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);try{let $e=C.textures[Se],tt=$e.format,Oe=$e.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);let Qe=Wp($e);if(Qe.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&J>=0&&J<=C.height-q&&z.readPixels(B,J,X,q,de.convert(tt),de.convert(Oe),Me)}finally{ye.bindFramebuffer(z.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,B,J,X,q,Me,ke,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ce=Ce[ke]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(B>=0&&B<=C.width-X&&J>=0&&J<=C.height-q){let Be=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);let $e=C.textures[Se],tt=$e.format,Oe=$e.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Se);let Qe=Wp($e);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Dt),z.bufferData(z.PIXEL_PACK_BUFFER,Me.byteLength,z.STREAM_READ),z.readPixels(B,J,X,q,de.convert(tt),de.convert(Oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(z.READ_FRAMEBUFFER,Be);let St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await M0(z,St,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Dt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Dt),z.deleteSync(St),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,J=0){let X=Math.pow(2,-J),q=Math.floor(C.image.width*X),Me=Math.floor(C.image.height*X),ke=B!==null?B.x:0,Se=B!==null?B.y:0;Ve.setTexture2D(C,0),ye.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,ke,Se,q,Me),ye.unbindTexture()},this.copyTextureToTexture=function(C,B,J=null,X=null,q=0,Me=0){let ke,Se,Ce,Be,$e,tt,Oe,Qe,Dt,St=C.isCompressedTexture?C.mipmaps[Me]:C.image;if(J!==null)ke=J.max.x-J.min.x,Se=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Be=J.min.x,$e=J.min.y,tt=J.isBox3?J.min.z:0;else{let rt=Math.pow(2,-q);ke=Math.floor(C.width*rt),Se=Math.floor(C.height*rt),C.isDataArrayTexture?Ce=St.depth:C.isData3DTexture?Ce=Math.floor(St.depth*rt):Ce=1,Be=0,$e=0,tt=0}X!==null?(Oe=X.x,Qe=X.y,Dt=X.z):(Oe=0,Qe=0,Dt=0);let yt=de.convert(B.format),un=de.convert(B.type),Le;B.isData3DTexture?(Ve.setTexture3D(B,0),Le=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),Le=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),Le=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Mn=ye.getParameter(z.UNPACK_ROW_LENGTH),lt=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),As=ye.getParameter(z.UNPACK_SKIP_PIXELS),hn=ye.getParameter(z.UNPACK_SKIP_ROWS),Ja=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,St.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Be),ye.pixelStorei(z.UNPACK_SKIP_ROWS,$e),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,tt);let es=C.isDataArrayTexture||C.isData3DTexture,Cs=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let rt=Fe.get(C),tn=Fe.get(B),ni=Fe.get(rt.__renderTarget),Tt=Fe.get(tn.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,ni.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<Ce;Yt++)es&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,q,tt+Yt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,Me,Dt+Yt)),z.blitFramebuffer(Be,$e,Be+ke,$e+Se,Oe,Qe,Oe+ke,Qe+Se,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Fe.has(C)){let rt=Fe.get(C),tn=Fe.get(B);ye.bindFramebuffer(z.READ_FRAMEBUFFER,k),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let ni=0;ni<Ce;ni++)es?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.__webglTexture,q,tt+ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rt.__webglTexture,q),Cs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Me,Dt+ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Me),q!==0?z.blitFramebuffer(Be,$e,Be+ke,$e+Se,Oe,Qe,Oe+ke,Qe+Se,z.COLOR_BUFFER_BIT,z.NEAREST):Cs?z.copyTexSubImage3D(Le,Me,Oe,Qe,Dt+ni,Be,$e,ke,Se):z.copyTexSubImage2D(Le,Me,Oe,Qe,Be,$e,ke,Se);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Cs?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Le,Me,Oe,Qe,Dt,ke,Se,Ce,yt,un,St.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Me,Oe,Qe,Dt,St.width,St.height,Ce,yt,St.data):z.texSubImage3D(Le,Me,Oe,Qe,Dt,ke,Se,Ce,yt,un,St):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Me,Oe,Qe,ke,Se,yt,un,St.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Me,Oe,Qe,St.width,St.height,yt,St.data):z.texSubImage2D(z.TEXTURE_2D,Me,Oe,Qe,ke,Se,yt,un,St);ye.pixelStorei(z.UNPACK_ROW_LENGTH,Mn),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,As),ye.pixelStorei(z.UNPACK_SKIP_ROWS,hn),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,Ja),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),ye.unbindTexture()},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&Ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){Y=0,N=0,Z=null,ye.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},KS=new Hs(-1,1,1,-1,0,1),Xf=class extends Lt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},QS=new Xf,ms=class{constructor(e){this._mesh=new wt(QS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fu=class extends Hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zi.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ms(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ma=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},du=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fu(qr),this.copyPass.material.blending=Xi,this.timer=new Yo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ma!==void 0&&(o instanceof ma?i=!0:o instanceof du&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mu=class extends Hn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var ag={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Yr=class n extends Hn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,o,{type:Zt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new zt(r,o,{type:Zt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new zt(r,o,{type:Zt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ag;this.highPassUniforms=Zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new we(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zi.clone(qr.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader,premultipliedAlpha:!0,blending:fs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new kr,this._fsQuad=new ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new It({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Yr.BlurDirectionX=new we(1,0);Yr.BlurDirectionY=new we(0,1);var ga={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var gu=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zi.clone(ga.uniforms),this.material=new Or({name:ga.name,uniforms:this.uniforms,vertexShader:ga.vertexShader,fragmentShader:ga.fragmentShader}),this._fsQuad=new ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===na?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ta&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ew={id:"clay",accent:"#ffb63d",material:{ramp:[.34,.6,.86,1],steps:0,rim:.42,mottle:.13},post:{bloom:.34,bloomThreshold:.92,bloomRadius:.7,exposure:1},phases:{dusk:{top:"#3b3a86",horizon:"#ff9d7a",fog:"#c9808f",fogNear:20,fogFar:74,sun:"#ffd0a0",sunPower:2.1,sunDir:[-.55,.5,.35],sky:"#b3a6f0",ground:"#8a6a6a",ambient:1.55,stars:.35,moon:"#fff0cf",eclipse:0,glow:1,fire:.8,fireCool:0},night:{top:"#0d1036",horizon:"#3d4a97",fog:"#2c3777",fogNear:14,fogFar:62,sun:"#9db8ff",sunPower:1.5,sunDir:[.45,.75,.3],sky:"#5a6ce0",ground:"#3a2a66",ambient:1.15,stars:1,moon:"#fff4d6",eclipse:.62,glow:1.25,fire:.62,fireCool:1},dawn:{top:"#6f9fe6",horizon:"#ffd3a1",fog:"#ffcfae",fogNear:22,fogFar:82,sun:"#ffd9a0",sunPower:2.6,sunDir:[-.7,.42,.3],sky:"#b9ccff",ground:"#a8806a",ambient:1.45,stars:0,moon:"#fff7e2",eclipse:0,glow:.35,fire:.8,fireCool:0},day:{top:"#4fa3ee",horizon:"#d5f0ff",fog:"#cfeaf6",fogNear:28,fogFar:96,sun:"#fff0cc",sunPower:2.35,sunDir:[-.45,.85,.4],sky:"#cfe4ff",ground:"#9aa06a",ambient:1.5,stars:0,moon:"#ffffff",eclipse:0,glow:.1,fire:.85,fireCool:0},vote:{top:"#4a3478",horizon:"#ff9a72",fog:"#a5648a",fogNear:18,fogFar:70,sun:"#ffc79a",sunPower:2,sunDir:[-.6,.42,.45],sky:"#a793ea",ground:"#7a5a78",ambient:1.5,stars:.35,moon:"#ffd7a8",eclipse:.3,glow:1,fire:.8,fireCool:0}},colors:{grass:["#5f9a4c","#86bd58","#a6cf6a"],path:["#c79a68","#e2bd87"],cobble:["#b5a596","#cdbdaa","#9f93a0"],hill:["#5c8f63","#4c7a70"],plaster:["#fff0d2","#ffe0bd","#f6e6e0","#e9efd9"],wood:["#8a5636","#a66b42","#6f432e"],roof:["#d8604a","#4f86a8","#8a66b0","#d9913f","#5f9a7c"],stone:["#a79fae","#c0b7c0"],leaf:["#4f9455","#77b556","#e0993f","#d8733f"],pine:["#2f7a63","#4fa076"],glass:"#ffd27a",flower:["#ff8fa3","#ffd45e","#ffffff","#a98bff"],pumpkin:"#f08a35",cream:"#fff6e4"},fire:{outer:"#ff6a24",mid:"#ffab2e",core:"#fff2b0",coolOuter:"#4a63ff",coolMid:"#7fc0ff",coolCore:"#f0fbff",light:"#ffb070",coolLight:"#86aaff"},players:["#e8604c","#3f8fd6","#f2b33d","#57ab66","#9a6bd0","#ef8a3c","#35aba6","#e678a8","#7b8f3a","#6a7fe0","#b86a4a","#8d93a5"],skin:["#ffd9b8","#f3bd93","#d99a6c","#a86f4b","#ffe3cb","#c9865a"],buildRole:null,roleImage:n=>`./assets/roles/${n}.webp`,roleFace:n=>`./assets/roles/${n}-face.webp`,roleIcon:n=>`./assets/icons/${n}.svg`};var _a=ew;var Ys={uTime:{value:0},uGlow:{value:1},uRim:{value:.4},uRimColor:{value:new ve("#ffffff")},uMottle:{value:.1}};function tw({ramp:n,steps:e}){let i=new Uint8Array(256);for(let r=0;r<64;r++){let o=r/63;e>0&&(o=Math.min(1,Math.floor(o*e)/(e-1||1)));let a=o*(n.length-1),c=Math.min(n.length-2,Math.floor(a)),l=n[c]+(n[c+1]-n[c])*(a-c);i.fill(Math.round(255*Math.max(0,(l-n[0]*.75)/(1-n[0]*.75))),r*4,r*4+4)}let s=new Bs(i,64,1);return s.minFilter=s.magFilter=e>0?At:an,s.needsUpdate=!0,s}function _u(n,{instancedTint:e=!1}={}){Ys.uRim.value=n.material.rim,Ys.uMottle.value=n.material.mottle;let t=new Ho({vertexColors:!0,gradientMap:tw(n.material)});return t.userData.uPop={value:0},t.userData.uPopColor={value:new ve(n.accent)},t.onBeforeCompile=i=>{Object.assign(i.uniforms,Ys,{uPop:t.userData.uPop,uPopColor:t.userData.uPopColor}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aux; varying vec3 vAux; varying vec3 vWp; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAux = aux;
        vec4 ev_w = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ev_w = instanceMatrix * ev_w;
        #endif
        ev_w = modelMatrix * ev_w;
        vWp = ev_w.xyz;
        float ev_s = aux.z * sin(uTime * 1.4 + ev_w.x * 0.7 + ev_w.z * 0.9);
        transformed.x += ev_s * 0.09; transformed.z += ev_s * 0.05;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vAux; varying vec3 vWp;
        uniform float uGlow, uRim, uMottle, uPop; uniform vec3 uRimColor, uPopColor;
        float ev_h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float ev_n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(ev_h(i),ev_h(i+vec3(1,0,0)),f.x),mix(ev_h(i+vec3(0,1,0)),ev_h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(ev_h(i+vec3(0,0,1)),ev_h(i+vec3(1,0,1)),f.x),mix(ev_h(i+vec3(0,1,1)),ev_h(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 ev_p = vAux.x > .5 && vAux.x < 1.5 ? vWp * vec3(9., 1.3, 9.) : vWp * (vAux.x > 1.5 ? 3.6 : 2.0);
        float ev_m = ev_n(ev_p) * .65 + ev_n(ev_p * 2.7) * .35 - .5;
        diffuseColor.rgb *= 1. + ev_m * uMottle * (vAux.x > .5 ? 2.2 : 1.);`).replace("#include <opaque_fragment>",`
        float ev_f = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        outgoingLight += uRimColor * ev_f * uRim * (.45 + .55 * normal.y) * (diffuseColor.rgb * .7 + .3);
        outgoingLight += uPopColor * uPop * (.12 + ev_f * .9);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.35 + 1.25 * uGlow), vAux.y);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"ev-clay",t}function hg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Lt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=cg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let p=cg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function cg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Sn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var fg=new Float64Array(1),lg=new Int32Array(fg.buffer);function qf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let M of i)s+=M.itemSize;let r=i.length>0?i[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),h=0;for(let M of i){let m=M.itemSize;for(let v=0;v<r;v++)for(let T=0;T<m;T++){let w=Math.trunc(M.getComponent(v,T)*c+l)+0;u[v*s+h+T]=w===w?w:.5}h+=m}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),x=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),_=new Uint32Array(o),y=0;for(let M=0;M<o;M++){let m=t?t.getX(M):M,v=x[m];if(v===4294967295){let T=m*s,w=-2128831035;for(let L=0;L<s;L++)fg[0]=u[T+L],w^=lg[0]^lg[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let R=w&d;for(;;){let L=p[R];if(L===4294967295){g[y]=m,v=y++,p[R]=m;break}let I=L*s,k=!0;for(let U=0;U<s;U++)if(u[I+U]!==u[T+U]){k=!1;break}if(k){v=x[L];break}R=R+1&d}x[m]=v}_[M]=v}let b=g.subarray(0,y),S=new Map,E=n.clone();for(let M in n.attributes)E.setAttribute(M,ug(n.attributes[M],b,S));for(let M in n.morphAttributes)E.morphAttributes[M]=n.morphAttributes[M].map(m=>ug(m,b,S));return E.setIndex(y>65535?new Fs(_.buffer,1):new Us(_,1)),E}function ug(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=i?new s.constructor(c,r,s.meshPerAttribute):new n.constructor(c,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var xa=new O;function Jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xa.copy(e),xa[i]=0,xa.normalize();let l=.5*o/(o+a),u=1-xa.angleTo(n)/c;return Math.sign(xa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var xu=class n extends as{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,u=new O(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new O,g=.5/o;for(let _=0,y=0;_<h.length;_+=3,y+=2)switch(c.fromArray(h,_),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[_+0]=u.x*Math.sign(c.x)+l.x*r,h[_+1]=u.y*Math.sign(c.y)+l.y*r,h[_+2]=u.z*Math.sign(c.z)+l.z*r,f[_+0]=l.x,f[_+1]=l.y,f[_+2]=l.z,Math.floor(_/p)){case 0:x.set(1,0,0),d[y+0]=Jn(x,l,"z","y",r,i),d[y+1]=1-Jn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Jn(x,l,"z","y",r,i),d[y+1]=1-Jn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Jn(x,l,"x","z",r,e),d[y+1]=Jn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-Jn(x,l,"x","z",r,e),d[y+1]=1-Jn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-Jn(x,l,"x","y",r,e),d[y+1]=1-Jn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Jn(x,l,"x","y",r,e),d[y+1]=1-Jn(x,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function gs(n=1){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,s)=>i+(s-i)*t(),t.pick=i=>i[Math.floor(t()*i.length)],t}var pg=(n,e,t)=>Math.sin(n*2.3+e*1.7)*.5+Math.sin(e*2.9-t*2.1+1.3)*.3+Math.sin(t*3.1+n*1.1+4.2)*.2;function Yf(n,e){let t=n.attributes.position,i=new O;for(let s=0;s<t.count;s++)i.fromBufferAttribute(t,s),e(i),t.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function vu(n){n.deleteAttribute("uv"),n.deleteAttribute("normal");let e=qf(n,1e-4);return e.computeVertexNormals(),e}function Li(n,e,t,{r:i=.3,seg:s=3,taper:r=0,wobble:o=.03,bend:a=0}={}){let c=Math.min(n,e,t)*.5*Math.min(1,i*2),l=vu(new xu(n,e,t,s,c));return Yf(l,u=>{let h=u.y/e+.5,f=1+r*(h-.5);u.x*=f,u.z*=f,u.x+=a*h*h;let d=pg(u.x,u.y,u.z)*o;u.x+=d,u.z+=d*.8,u.y+=e/2})}function ze(n,{sx:e=1,sy:t=1,sz:i=1,detail:s=2,lump:r=0,seed:o=0}={}){let a=vu(new Uo(n,s));return Yf(a,c=>{r&&c.multiplyScalar(1+r*pg(c.x/n*1.6+o,c.y/n*1.6,c.z/n*1.6-o)),c.set(c.x*e,c.y*t,c.z*i)})}function Ke(n,{seg:e=20,rings:t=18,bend:i=0,lobes:s=0,lobeAmp:r=0}={}){let a=new $i(n.map(([u,h])=>new O(u,h,0)),!1,"centripetal").getPoints(t).map(u=>new we(Math.max(u.x,1e-4),u.y)),c=vu(new Fo(a,e)),l=n[n.length-1][1]||1;return Yf(c,u=>{if(s){let f=Math.atan2(u.z,u.x),d=1+Math.cos(f*s)*r*Math.max(0,1-u.y/l);u.x*=d,u.z*=d}let h=u.y/l;u.x+=i*h*h})}function dt(n,e,t=e,{seg:i=14,rad:s=8}={}){let r=new $i(n.map(u=>new O(...u))),o=new zo(r,i,1,s,!1),a=o.attributes.position,c=new O,l=new O;for(let u=0;u<=i;u++){let h=u/i;r.getPointAt(h,c);let f=Math.sqrt(Math.max(4e-4,1-Math.pow(Math.abs(h*2-1),10))),d=(e+(t-e)*h)*f;for(let p=0;p<=s;p++){let x=u*(s+1)+p;l.fromBufferAttribute(a,x).sub(c).multiplyScalar(d).add(c),a.setXYZ(x,l.x,l.y,l.z)}}return vu(o)}var dg=new ct,nw=new Yn,iw=new Ei;function wn(n,[e=0,t=0,i=0]=[],[s=0,r=0,o=0]=[],a=1){let c=Array.isArray(a)?new O(...a):new O(a,a,a);return dg.compose(new O(e,t,i),nw.setFromEuler(iw.set(s,r,o)),c),n.applyMatrix4(dg)}function pe(n,e,{top:t=null,dark:i=.72,grain:s=0,glow:r=0,sway:o=0,jitter:a=0,rnd:c=Math.random}={}){n.computeBoundingBox();let{min:l,max:u}=n.boundingBox,h=n.attributes.position.count,f=new Float32Array(h*3),d=new Float32Array(h*3),p=new ve(e);a&&p.offsetHSL((c()-.5)*a*.3,0,(c()-.5)*a);let x=t?new ve(t):p.clone(),g=new ve,_=Math.max(1e-4,u.y-l.y);for(let y=0;y<h;y++){let b=(n.attributes.position.getY(y)-l.y)/_;g.lerpColors(p,x,b);let S=r?1:i+(1-i)*Math.min(1,b*1.6);f.set([g.r*S,g.g*S,g.b*S],y*3),d.set([s,r,o*b],y*3)}return n.setAttribute("color",new Wt(f,3)),n.setAttribute("aux",new Wt(d,3)),n}function Nt(n){let e=hg(n.map(t=>t.index?t:qf(t)),!1);return e.computeBoundingSphere(),e}var Kt=Math.PI*2,fi=n=>Math.sin(n*.16)*1.9*jn.smoothstep(n,6,15);function hi(n,e){let t=Math.hypot(n,e),i=jn.smoothstep(t,13,40),s=1-jn.smoothstep(Math.abs(n-fi(e)),1.2,4.5)*1;return(Math.sin(n*.21+1)*Math.cos(e*.17)*1.5+Math.sin(n*.09-e*.12)*1.8+1.1)*i*(e>0?1-s*.9:1)}function sw(n,e){let t=n.colors;new Do(1,96,0,Kt).dispose();let s=62,r=120,o=[],a=[];for(let p=0;p<=s;p++){let x=70*Math.pow(p/s,1.7);for(let g=0;g<r;g++){let _=g/r*Kt,y=Math.cos(_)*x,b=Math.sin(_)*x;if(o.push(y,hi(y,b),b),p<s){let S=p*r+g,E=p*r+(g+1)%r;a.push(S,E,S+r,E,E+r,S+r)}}}let c=new Lt;c.setAttribute("position",new ot(o,3)),c.setIndex(a),c.computeVertexNormals(),pe(c,"#fff",{dark:1});let l=c.attributes.color,u=t.grass.map(p=>new ve(p)),h=t.path.map(p=>new ve(p)),f=new ve,d=new ve;for(let p=0;p<l.count;p++){let x=o[p*3],g=o[p*3+2],_=Math.hypot(x,g),y=Math.sin(x*.8+Math.sin(g*.6)*1.5)*.5+.5;f.lerpColors(u[0],u[1],y).lerp(u[2],Math.max(0,Math.sin(x*.33-g*.41))*.6);let b=Math.sin(Math.atan2(g,x)*9)*.25+Math.sin(x*2+g*3)*.12,S=1-jn.smoothstep(_+b,6.1,7.6),E=g>3?1-jn.smoothstep(Math.abs(x-fi(g))+b*.6,1.1,2):0,M=Math.max(S,E);d.lerpColors(h[0],h[1],Math.min(1,y*.7+(_<6?.3:0))),f.lerp(d,M),l.setXYZ(p,f.r,f.g,f.b)}return c}function rw(n,e){let t=[];for(let i=1.75;i<6.7;i+=.62){let s=Math.floor(Kt*i/.78),r=e()*6;for(let o=0;o<s;o++){if(i>2.4&&e()<.18+(i>5.6?.35:0))continue;let a=r+o/s*Kt+e.range(-.03,.03),c=e.range(.27,.36),l=ze(1,{detail:1,lump:.1,seed:e()*9});wn(l,[Math.cos(a)*i,.005,Math.sin(a)*i],[0,-a+e.range(-.2,.2),0],[c*.86,.075,c*1.12]),t.push(pe(l,e.pick(n.colors.cobble),{dark:.8,grain:3,jitter:.06,rnd:e}))}}return t}var Ht={grain:1,dark:.66};function ow(n,e,t,i,s,r,{bend:o=.12}={}){let a=[];for(let h of[-1,1]){let f=[];for(let p=0;p<7;p++){let x=(p+.35)/7,g=h*(n/2+.45)*(1-x),_=i+t*Math.pow(x,1.25)-.1,y=Math.atan2(t*1.25*Math.pow(Math.max(x,.05),.25),n/2+.45),b=Math.round((e+.45*2)/.52);for(let S=0;S<=b;S++){let E=-e/2-.45+(S+p%2*.5)/b*(e+.9);if(E>e/2+.45+.05)continue;let M=-Math.cos(E/(e/2+.45)*1.4)*o+o,m=ze(1,{detail:1});wn(m,[g,_+M+r.range(-.015,.015),E],[0,0,-h*y+r.range(-.05,.05)],[.44,.1,.31]),a.push(pe(m,s,{dark:.7,jitter:.09,grain:3,rnd:r}))}}let d=Li(Math.hypot(n/2+.45,t)*.98,.14,e+.45*1.7,{r:.4,wobble:0});wn(d,[h*(n/4+.45/2),i+t*.44-.2,0],[0,0,-h*Math.atan2(t,n/2+.45)]),f.push(pe(d,new ve(s).multiplyScalar(.55),{dark:.8})),a.push(...f)}let u=dt([[0,i+t+.1,-e/2-.45-.12],[0,i+t-.02,0],[0,i+t+.1,e/2+.45+.12]],.17,.17);return a.push(pe(u,new ve(s).multiplyScalar(.82),{grain:3,dark:.8})),a}function _g(n,e,t,i,s,r){let o=[];for(let l=0;l<9;l++){let u=l/9,h=n*(Math.pow(1-u,1.25)+.03)+.05,f=Math.max(5,Math.round(Kt*h/.5));for(let d=0;d<f;d++){let p=(d+l%2*.5)/f*Kt,x=ze(1,{detail:1}),g=.75+u*.55;wn(x,[0,0,0],[0,0,-g],[.4*(1-u*.35),.1,.33*(1-u*.25)]),wn(x,[h,0,0]),wn(x,[i*u*u,t+e*u,0],[0,p,0]),o.push(pe(x,s,{dark:.7,jitter:.09,grain:3,rnd:r}))}}let c=Ke([[n*.97,-.12],[n*.72,e*.22],[n*.4,e*.52],[n*.14,e*.85],[.02,e*1.06]],{bend:i*1.05});return o.push(pe(wn(c,[0,t,0]),new ve(s).multiplyScalar(.6),{dark:.8})),o.push(pe(ze(.16).translate(i*1.1,t+e*1.06,0),"#ffd27a",{dark:.9})),o}function Zr(n,[e,t,i],s,r=1,o){let a=n.colors,c=[],l=(h,f,d)=>c.push(pe(h,f,d));l(ze(1,{detail:2}).scale(.34,.42,.06),a.glass,{glow:1});let u=[];for(let h=0;h<=12;h++){let f=h/12*Kt;u.push([Math.cos(f)*.36,Math.sin(f)*.44,.04])}l(dt(u,.07,.07,{seg:28,rad:6}),a.wood[0],Ht),l(dt([[0,-.4,.07],[0,.4,.07]],.03,.03,{seg:4,rad:5}),a.wood[0],Ht),l(dt([[-.33,0,.07],[.33,0,.07]],.03,.03,{seg:4,rad:5}),a.wood[0],Ht),l(Li(.86,.16,.26,{r:.4}).translate(0,-.62,.1),a.wood[1],Ht);for(let h=0;h<5;h++)l(ze(.09,{detail:1}).translate(-.32+h*.16,-.42+h%2*.05,.16),o.pick(a.flower),{dark:.85});for(let h of c)wn(wn(h,[0,0,0],[0,0,0],r),[e,t,i],[0,s,0]);return c}function xg(n,[e,t,i],s,r,o){let a=n.colors,c=[],l=Ke([[.001,0],[.5,.02],[.53,.5],[.52,1],[.34,1.34],[.001,1.46]],{seg:18}).scale(1,1,.16);c.push(pe(l,o,{grain:1,dark:.75})),c.push(pe(dt([[-.56,0,.02],[-.6,.6,.02],[-.5,1.2,.02],[0,1.56,.02],[.5,1.2,.02],[.6,.6,.02],[.56,0,.02]],.1,.1,{seg:24}),a.wood[2],Ht)),c.push(pe(ze(.06,{detail:1}).translate(.3,.7,.12),"#ffd27a",{dark:.9})),c.push(pe(ze(.12,{detail:1}).scale(1,1,.5).translate(0,1.02,.07),a.glass,{glow:1})),c.push(pe(Li(1.4,.16,.6,{r:.45}).translate(0,-.04,.3),a.stone[1],{grain:3}));for(let u of c)wn(wn(u,[],[],r),[e,t,i],[0,s,0]);return c}function aw(n,[e,t,i]){let s=n.colors;return[pe(dt([[e,t,i],[e+.06,t+.6,i],[e-.04,t+1.25,i]],.27,.22,{seg:10,rad:10}),s.stone[0],{grain:3}),pe(ze(.3,{detail:2}).scale(1,.35,1).translate(e-.04,t+1.2,i),s.stone[1],{grain:3})]}function Zf(n,e){let t=gs(e),i=n.colors,s=t.range(3,3.5),r=t.range(2.8,3.2),o=t.range(1.9,2.2),a=i.roof[e%i.roof.length],c=[];c.push(pe(Li(s+.25,.55,r+.25,{r:.35,wobble:.05}).translate(0,-.1,0),i.stone[0],{grain:3})),c.push(pe(Li(s,o+.3,r,{r:.22,seg:5,taper:.12,wobble:.05}).translate(0,.1,0),i.plaster[e%i.plaster.length],{grain:2,dark:.74}));for(let l of[-1,1]){let u=Ke([[.001,0],[s*.5,.02],[s*.4,.45],[s*.2,1.05],[.001,1.5]],{seg:18}).scale(1,1.05,.22);c.push(pe(u.translate(0,o+.1,l*(r/2-.14)),i.plaster[e%i.plaster.length],{grain:2,dark:.92}))}for(let l of[-1,1])for(let u of[-1,1])c.push(pe(dt([[l*s*.47,.1,u*r*.47],[l*s*.49,o*.5,u*r*.49],[l*s*.52,o+.25,u*r*.52]],.13,.15,{seg:6}),i.wood[0],Ht));for(let l of[-1,1])c.push(pe(dt([[-s*.53,o+.12,l*r*.525],[0,o+.06,l*r*.545],[s*.53,o+.12,l*r*.525]],.13,.13,{seg:8}),i.wood[1],Ht));return c.push(...ow(s+.3,r+.2,1.75,o+.2,a,t)),c.push(...xg(n,[t.range(-.5,-.35),.12,r/2+.05],0,1.05,t.pick(["#4f86a8","#d8604a","#5f9a7c","#a66b42"]))),c.push(...Zr(n,[.88,1.32,r/2+.1],0,.92,t)),c.push(...Zr(n,[0,o+.85,r/2+.1],0,.62,t)),c.push(...Zr(n,[s/2+.12,1.3,0],Math.PI/2,.9,t)),c.push(...Zr(n,[-s/2-.12,1.3,0],-Math.PI/2,.9,t)),c.push(...aw(n,[s*.24,o+1.1,-r*.22])),Nt(c)}function mg(n,e,t=1){let i=gs(e),s=n.colors,r=[],o=2.3*t,a=1.65,c=s.plaster[(e+1)%s.plaster.length];r.push(pe(Ke([[.01,0],[a*1.1,0],[a*1.14,.25],[a*1.02,.5],[a*.9,.55]],{seg:24}),s.stone[0],{grain:3})),r.push(pe(Ke([[a*.98,.1],[a*1.02,o*.35],[a*.92,o*.7],[a*1.02,o],[a*.6,o+.3]],{seg:28}),c,{grain:2,dark:.74})),r.push(..._g(a*1.45,3,o,i.range(.55,.95)*(i()<.5?-1:1),s.roof[e%s.roof.length],i)),r.push(...xg(n,[0,.12,a*1],0,1.05,i.pick(["#8a66b0","#a66b42","#4f86a8"])));for(let l of[.95,-.95,2.4])r.push(...Zr(n,[Math.sin(l)*a*1,1.35,Math.cos(l)*a*1],l,.85,i));return t>1.2&&r.push(...Zr(n,[0,o-.65,a*.96],0,.8,i)),Nt(r)}function jf(n,e,t){let i=gs(e),s=n.colors,r=[],o=i.range(-.35,.35);r.push(pe(dt([[0,-.2,0],[o*.3,.7,0],[o,1.7,.05],[o*1.3,2.5,0]],.3,.15,{seg:12,rad:9}),s.wood[0],Ht)),r.push(pe(dt([[o*.8,1.5,0],[o+.5,2,.1],[o+.85,2.3,.1]],.12,.07,{seg:7}),s.wood[0],Ht));let a=s.leaf[e%s.leaf.length],c=new ve(a).lerp(new ve("#fff2a8"),.32),l=[[0,3.1,0,1.15],[.85,2.65,.2,.78],[-.85,2.7,-.1,.82],[.2,2.55,.8,.75],[-.1,2.6,-.85,.75],[.35,3.85,.1,.72]];for(let[u,h,f,d]of l){let p=i.range(.9,1.12);r.push(pe(ze(d*p,{detail:t?2:3,lump:.09,seed:i()*9,sy:.88}).translate(o*1.2+u,h,f),a,{top:c,dark:.62,sway:.8,jitter:.05,rnd:i}))}for(let u=0;u<15;u++){let h=u*2.4,f=2.35+u/15*1.9,d=1.35*Math.sqrt(Math.max(.08,1-((f-2.9)/1.6)**2));r.push(pe(ze(i.range(.32,.5),{detail:t?1:2,lump:.08,seed:u}).translate(o*1.2+Math.cos(h)*d,f,Math.sin(h)*d),a,{top:c,dark:.66,sway:.9,jitter:.08,rnd:i}))}return Nt(r)}function gg(n,e){let t=gs(e),i=n.colors,s=[pe(dt([[0,-.2,0],[.03,.6,0],[0,1.3,0]],.24,.17),i.wood[2],Ht)],r=i.pine[e%2],o=new ve(r).lerp(new ve("#d9f2b0"),.3);for(let a=0;a<4;a++){let c=1.4-a*.29,l=Ke([[.01,.12],[c*.7,-.02],[c,-.14],[c*.92,.1],[c*.5,.62],[.12,1.2],[.001,1.32]],{seg:28,lobes:7,lobeAmp:.09,bend:t.range(-.06,.12)});l.rotateY(t()*3),s.push(pe(l.translate(t.range(-.04,.04),.85+a*.78,0),r,{top:o,dark:.6,sway:.35+a*.15}))}return Nt(s)}function cw(n){let e=n.colors;return Nt([pe(dt([[0,0,0],[.05,1.2,0],[0,2.2,0],[.3,2.62,0],[.62,2.5,0]],.1,.055,{seg:18}),e.wood[2],Ht),pe(ze(.22,{detail:1}).scale(1,.5,1).translate(0,.03,0),e.stone[0],{grain:3}),pe(Ke([[.02,0],[.17,.03],[.21,.2],[.15,.38],[.02,.42]],{seg:14}).translate(.62,2,0),e.glass,{glow:1}),pe(Ke([[.24,0],[.13,.1],[.02,.19]],{seg:14}).translate(.62,2.37,0),e.wood[2],Ht)])}function lw(n,e){let t=n.colors,i=[],s=(l,u,h,f=0,d=1)=>l.forEach(p=>i.push(wn(p,[u,hi(u,h),h],[0,f,0],d))),r=()=>{let l=[pe(dt([[0,.42,0],[.03,.56,0],[.12,.62,0]],.06,.04,{seg:6}),t.pine[0])];for(let u=0;u<8;u++){let h=u/8*Kt;l.push(pe(ze(.26,{detail:1}).scale(.8,.95,.62).translate(.2,.25,0).rotateY(h),t.pumpkin,{dark:.62}))}return l},o=()=>[pe(Ke([[.01,0],[.34,.01],[.46,.45],[.35,.9],[.28,.9],[.27,.82],[.01,.82]],{seg:18,rings:24}),t.wood[1],Ht),...[.22,.68].map(l=>pe(Ke([[.4,-.05],[.47,0],[.4,.05]],{seg:18,rings:6}).translate(0,l,0),t.stone[0],{dark:.8}))],a=l=>[pe(Ke([[.1,0],[.07,.14],[.08,.26]],{seg:10,rings:6}),t.cream),pe(Ke([[.02,.2],[.25,.18],[.24,.27],[.13,.4],[.001,.43]],{seg:14,rings:10}),l,{dark:.75}),...[[.1,.38,.08],[-.12,.35,.06],[.02,.37,-.13]].map(u=>pe(ze(.035,{detail:1}).translate(...u),t.cream))],c=l=>{let u=[];for(let h=0;h<l;h++)u.push(pe(Li(.24,e.range(.85,1),.13,{r:.45,taper:-.25}).rotateZ(e.range(-.07,.07)).translate(h*.42,-.05,0),t.cream,{...Ht,dark:.7}));for(let h of[.3,.62])u.push(pe(dt([[-.15,h,-.05],[l*.2,h+.03,-.06],[l*.42-.25,h,-.05]],.055,.055),t.cream,Ht));return u};s(r(),7.4,4.2,.4,1.25),s(r(),8.1,4.8,1.2,.85),s(r(),-7.2,-4.6,2,1.1),s(o(),-7.6,3.4,0,1),s(o(),-8.4,2.8,1,.9),s(o(),7.9,-3.2,.4,1);for(let l=0;l<16;l++){let u=e()*Kt,h=e.range(7.6,15);s(a(e.pick(["#d8604a","#e0993f","#8a66b0"])),Math.cos(u)*h,Math.sin(u)*h,u,e.range(.8,1.7))}return s(c(6),3,11.2,-.35),s(c(6),-5.8,11,.35),s(c(5),9.2,1.6,-1.5),s(c(5),-9,.6,1.5),s([pe(Ke([[.8,0],[.86,.35],[.8,.75],[.62,.78],[.58,.4]],{seg:22}),t.stone[0],{grain:3}),pe(Ke([[.001,.5],[.62,.5]],{seg:20,rings:3}),"#4f86c8"),pe(dt([[-.72,.5,0],[-.7,1.3,0],[-.68,1.95,0]],.09,.09),t.wood[0],Ht),pe(dt([[.72,.5,0],[.7,1.3,0],[.68,1.95,0]],.09,.09),t.wood[0],Ht),..._g(1.05,1.1,1.85,.15,t.roof[0],e)],7.6,7.9,.3,1.05),s([pe(dt([[-2.2,-.2,0],[-2.3,1.6,0],[-2,3.1,0]],.3,.24,{seg:14,rad:10}),t.wood[0],Ht),pe(dt([[2.2,-.2,0],[2.3,1.6,0],[2,3.1,0]],.3,.24,{seg:14,rad:10}),t.wood[0],Ht),pe(dt([[-2.7,3,0],[-1.2,3.55,0],[1.2,3.55,0],[2.7,3,0]],.24,.24,{seg:20,rad:10}),t.wood[1],Ht),pe(ze(.62).scale(1,1,.22).translate(0,3.75,.16),"#ffe7a6",{glow:.8}),pe(ze(.5).scale(1,1,.22).translate(.27,3.88,.25),"#2b2552",{dark:1}),...[-1.55,1.55].flatMap(l=>[pe(dt([[l,3.35,0],[l,2.95,0]],.03,.03,{seg:4,rad:5}),t.wood[2]),pe(Ke([[.02,0],[.2,.05],[.25,.25],[.17,.46],[.02,.5]],{seg:14}).translate(l,2.5,0),t.glass,{glow:1})])],fi(17),17),i}function uw(n,e){let t=n.colors,i=[];for(let s=0;s<11;s++){let r=s/11*Kt;i.push(pe(wn(ze(.26,{detail:2,lump:.1,seed:s}),[Math.cos(r)*1.08,.1,Math.sin(r)*1.08],[0,r,0],[1,.78,1.15]),e.pick(t.stone),{grain:3,dark:.6}))}for(let s=0;s<6;s++){let r=s/6*Kt+.3;i.push(pe(dt([[Math.cos(r)*.82,.08,Math.sin(r)*.82],[Math.cos(r)*.4,.3,Math.sin(r)*.4],[Math.cos(r+.5)*.08,.62,Math.sin(r+.5)*.08]],.13,.1,{seg:7}),t.wood[2],Ht))}return i}function vg(n,e,{lite:t=!1}={}){let i=gs(7),s=new Gt,r=(b,{cast:S=!0,receive:E=!0}={})=>{let M=new wt(b,e);return M.castShadow=S,M.receiveShadow=E,s.add(M),M};r(sw(n,i),{cast:!1}),r(Nt(rw(n,i)),{cast:!1}),r(Nt([...uw(n,i),...lw(n,i)]));let o=[Zf(n,0),mg(n,3),Zf(n,6),mg(n,2,1.45),Zf(n,14)],a=[[.35,0],[.72,1],[1.12,2],[1.57,3],[2,4],[2.4,1],[2.8,0]],c=[];a.forEach(([b,S],E)=>{let M=11.6+E%2*1.4+(S===3?1.6:0),m=Math.cos(b)*M*1.02,v=-Math.sin(b)*M,T=r(o[S]);T.position.set(m,hi(m,v)-.05,v),T.rotation.y=Math.atan2(-m,-v)+i.range(-.18,.18),T.scale.setScalar(i.range(1.02,1.16)),S%2===0&&c.push(T.localToWorld(new O(.8,4.6,-.6)))});for(let[b,S,E,M]of[[8.2,14.2,1,.95],[-8.4,14.6,4,.95]]){let m=r(o[E]);m.position.set(b,hi(b,S)-.05,S),m.rotation.y=Math.atan2(-b,2-S)*.9,m.scale.setScalar(M)}let l=[jf(n,0,t),jf(n,1,t),jf(n,2,t),gg(n,0),gg(n,1)],u=l.map(()=>[]),h=0,f=0;for(;f<(t?46:74)&&h++<900;){let b=i()*Kt,S=i.range(15.5,38),E=Math.cos(b)*S,M=Math.sin(b)*S;M>0&&Math.abs(E-fi(M))<(M>17?8.5:4.2)||Math.hypot(Math.abs(E)-8.3,M-14.4)<4||(u[Math.floor(i()*l.length)].push([E,M,i.range(.85,1.6),i()*Kt]),f++)}let d=new cn;l.forEach((b,S)=>{let E=new Dr(b,e,u[S].length);u[S].forEach(([M,m,v,T],w)=>{d.position.set(M,hi(M,m)-.1,m),d.rotation.set(0,T,0),d.scale.set(v,v*(.95+w%3*.08),v),d.updateMatrix(),E.setMatrixAt(w,d.matrix)}),E.castShadow=!t,E.receiveShadow=!0,E.computeBoundingSphere(),s.add(E)});let p=cw(n);for(let[b,S,E]of[[2.6,8.6,2.8],[-2.9,12.6,.2],[6.9,-1,2.9],[-6.9,-1.2,.2]]){let M=r(p);M.position.set(b,hi(b,S),S),M.rotation.y=E}let x=[];for(let b=0;b<5;b++){let S=b/5*Kt;x.push(pe(dt([[0,0,0],[Math.cos(S)*.05,.16,Math.sin(S)*.05],[Math.cos(S)*.17,.3+b%2*.07,Math.sin(S)*.17]],.045,.008,{seg:4,rad:4}),n.colors.grass[0],{top:n.colors.grass[2],dark:.85,sway:.5}))}let g=b=>Nt([pe(dt([[0,0,0],[.02,.14,0],[0,.28,0]],.018,.014,{seg:4,rad:4}),n.colors.grass[0],{sway:.3}),...[0,1,2,3,4].map(S=>pe(ze(.06,{detail:1}).scale(1,.5,1).translate(Math.cos(S/5*Kt)*.075,.3,Math.sin(S/5*Kt)*.075),b,{dark:.9})),pe(ze(.045,{detail:1}).translate(0,.32,0),"#ffd45e",{dark:.9})]),_=(b,S,E,M,m,v)=>{let T=new Dr(b,e,S),w=0;for(;w<S;){let R=i()*Kt,L=i.range(E,M),I=Math.cos(R)*L,k=Math.sin(R)*L;k>3&&Math.abs(I-fi(k))<1.9||(d.position.set(I,hi(I,k)-.02,k),d.rotation.set(0,i()*Kt,0),d.scale.setScalar(i.range(m,v)),d.updateMatrix(),T.setMatrixAt(w++,d.matrix))}T.receiveShadow=!0,T.computeBoundingSphere(),s.add(T)};_(Nt(x),t?420:950,7.2,24,.8,1.9);for(let b of n.colors.flower)_(g(b),t?26:48,7.6,20,.9,1.6);let y=[];for(let b=0;b<13;b++){let S=b/13*Kt+i.range(-.1,.1),E=i.range(50,60);y.push(pe(wn(ze(1,{detail:3,lump:.06,seed:b}),[Math.cos(S)*E,-3,Math.sin(S)*E],[0,S,0],[i.range(9,13),i.range(8,16),i.range(11,18)]),n.colors.hill[b%2],{top:n.colors.grass[1],dark:.8}))}return r(Nt(y),{cast:!1,receive:!1}),{group:s,smoke:c}}function yg(){let n={top:{value:new ve},horizon:{value:new ve},moonColor:{value:new ve},stars:{value:0},eclipse:{value:0},day:{value:0},uTime:{value:0},moonDir:{value:new O(.06,.4,-1).normalize()}},e=new It({side:ln,depthWrite:!1,fog:!1,uniforms:n,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`
      varying vec3 d; uniform vec3 top, horizon, moonColor, moonDir; uniform float stars, eclipse, day, uTime;
      float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      void main(){
        vec3 n = normalize(d);
        float t = pow(clamp(n.y * 1.15 + .06, 0., 1.), .62);
        vec3 c = mix(horizon, top, t);
        // \u661F\u661F\uFF1A\u5927\u5C0F\u4E0D\u4E00\uFF0C\u5713\u5713\u7684\uFF0C\u6162\u6162\u9583
        vec3 g = n * 46.; vec3 id = floor(g); vec3 f = fract(g) - .5;
        float r = h(id);
        float tw = .65 + .35 * sin(uTime * (1. + r * 2.) + r * 40.);
        float s = smoothstep(.16 + .16 * fract(r * 31.), .0, length(f)) * step(.93, r) * tw;
        c += s * stars * smoothstep(.02, .3, n.y) * vec3(1., .95, .82);
        // \u6708\u4EAE\u8207\u6708\u8755
        vec3 mx = normalize(cross(vec3(0,1,0), moonDir)); vec3 my = cross(moonDir, mx);
        vec2 p = vec2(dot(n, mx), dot(n, my)) / .15;
        float front = step(0., dot(n, moonDir));
        float l = length(p);
        float disc = smoothstep(1., .97, l) * front;
        float cr = 0.;
        cr += smoothstep(.26, .2, length(p - vec2(-.35, .3))); cr += smoothstep(.18, .13, length(p - vec2(.3, -.42)));
        cr += smoothstep(.13, .09, length(p - vec2(-.1, -.3))); cr += smoothstep(.12, .08, length(p - vec2(.42, .28)));
        cr += smoothstep(.09, .06, length(p - vec2(-.6, -.25)));
        vec3 mc = moonColor * (1.05 - .1 * cr) * (1.02 - .22 * l * l);
        vec2 sh = p - vec2(.95, .55) * mix(2.6, .42, eclipse);
        float dark = smoothstep(1.03, .93, length(sh));
        mc = mix(mc, mix(top, vec3(.55, .22, .24), .45), dark * step(.001, eclipse) * .94);
        c = mix(c, mc, disc);
        float halo = exp(-max(l - 1., 0.) * 1.9) * (1. - disc) * front;
        c += moonColor * halo * mix(.26, .16, day);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`}),t=new wt(new Bo(110,32,20),e);return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,u:n}}function bg(n){let e=gs(11),t=new Gt,i=[0,1,2].map(()=>{let s=[],r=5+Math.floor(e()*3);for(let o=0;o<r;o++){let a=(o-r/2)*1.5,c=1.1+Math.sin((o+.5)/r*Math.PI)*1.2;s.push(pe(ze(c,{detail:2,sy:.72}).translate(a,c*.3,e.range(-.5,.5)),"#ffffff",{dark:.86}))}return Nt(s)});for(let s=0;s<9;s++){let r=new wt(i[s%3],n),o=s/9*Math.PI*2;r.position.set(Math.cos(o)*e.range(34,46),e.range(14,25),Math.sin(o)*e.range(34,46)),r.rotation.y=-o+Math.PI/2,r.scale.setScalar(e.range(.8,1.4)),t.add(r)}return t}function Mg(n){let e=new Gt,t={value:0},i={value:0},s={value:1},r=n.fire,o=(y,b,S,E,M)=>{let m=Ke([[.02,0],[.42,.12],[.5,.4],[.34,.85],[.13,1.3],[.001,1.62]],{seg:20,rings:26}),v=new It({transparent:!0,depthWrite:!1,uniforms:{uTime:t,cool:i,power:s,a:{value:new ve(y)},b:{value:new ve(b)},off:{value:M}},vertexShader:`uniform float uTime, off, power; varying float y; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 p = position; y = p.y / 1.62; float t = uTime * 3.4 + off;
          float k = y * y;
          p.x += (sin(t + p.y * 3.4) * .17 + sin(t * 1.7 + p.y * 5.) * .07) * k;
          p.z += (cos(t * 1.2 + p.y * 3.) * .15) * k;
          p.xz *= 1. + sin(t * 2.1 + p.y * 7. + atan(p.z, p.x) * 3.) * .07;
          p.y *= (.88 + .13 * sin(t * 1.3)) * (.35 + .65 * power);
          vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 a, b; uniform float cool; varying float y; varying vec3 vN; varying vec3 vV;
        void main(){ vec3 c = mix(a, b, cool); float e = abs(dot(normalize(vN), normalize(vV)));
          gl_FragColor = vec4(c * (1.15 + .35 * (1. - y)), smoothstep(.02, .42, e) * smoothstep(1.02, .7, y)); 
          #include <colorspace_fragment>
        }`}),T=new wt(m,v);return T.scale.set(S,E,S),T.position.y=.16,T},a=o(r.outer,r.coolOuter,1.25,1.2,0),c=o(r.mid,r.coolMid,.92,.95,1.7),l=o(r.core,r.coolCore,.55,.62,3.1);[a,c,l].forEach((y,b)=>{y.renderOrder=5+b,e.add(y)});for(let y=0;y<3;y++){let b=o(r.outer,r.coolOuter,.55,.62,y*2+.8),S=y/3*Math.PI*2;b.position.set(Math.cos(S)*.42,.14,Math.sin(S)*.42),b.renderOrder=4,e.add(b)}let u=new Xo(r.light,30,22,1.7);u.position.set(0,1.5,0),e.add(u);let h=new ve(r.light),f=new ve(r.coolLight),d=new wt(new zs(1,1),new It({transparent:!0,depthWrite:!1,blending:fs,uniforms:{c:{value:new ve},k:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; vec4 mv = modelViewMatrix * vec4(0,0,0,1); mv.xy += position.xy * 6.4; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float k; void main(){ float a = pow(max(0., 1. - length(v)), 2.6); gl_FragColor = vec4(c * a * k, 1.); }"}));d.position.y=1,d.renderOrder=8,e.add(d);let p=46,x=new Float32Array(p*3);for(let y=0;y<p*3;y++)x[y]=Math.random();let g=new Lt;g.setAttribute("position",new Wt(x,3)),g.boundingSphere=new ci(new O,10);let _=new Nr(g,new It({transparent:!0,depthWrite:!1,blending:fs,uniforms:{uTime:t,c:d.material.uniforms.c,px:{value:1}},vertexShader:`uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * (.12 + position.y * .14) + position.x);
      float g = position.z * 6.283; float r = .3 + t * (.5 + position.y);
      vec3 p = vec3(cos(g + t * 3.) * r, .5 + t * 4.6, sin(g + t * 2.4) * r); a = (1. - t) * smoothstep(0., .1, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (30. + 34. * position.y) / -mv.z; }`,fragmentShader:"uniform vec3 c; varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(c * smoothstep(.5, .1, d) * a * 1.6, 1.); }"}));return _.renderOrder=9,e.add(_),{group:e,update(y,b,S,E=1){t.value=y,i.value=b.fireCool,s.value=b.fire;let M=1+Math.sin(y*9)*.05+Math.sin(y*14.7)*.05+Math.sin(y*23)*.03;u.color.lerpColors(h,f,b.fireCool),u.intensity=26*b.fire*M*(.35+.65*Math.min(1,b.stars+b.eclipse+b.glow*.6)),d.material.uniforms.c.value.copy(u.color),d.material.uniforms.k.value=.34*E*b.fire*M*(.3+.7*Math.min(1,b.glow)),_.material.uniforms.px.value=S}}}function Sg(n){let e=n.length*7,t=new Float32Array(e*3),i=new Float32Array(e);n.forEach((a,c)=>{for(let l=0;l<7;l++)t.set([a.x,a.y,a.z],(c*7+l)*3),i[c*7+l]=l/7+c*.13});let s=new Lt;s.setAttribute("position",new Wt(t,3)),s.setAttribute("k",new Wt(i,1));let r={uTime:{value:0},c:{value:new ve("#fff")},px:{value:1}},o=new Nr(s,new It({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute float k; uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * .09 + k);
      vec3 p = position + vec3(sin(t * 5. + k * 9.) * .3 + t * 1.4, t * 3.6, 0.); a = (1. - t) * smoothstep(0., .15, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (260. + 760. * t) / -mv.z; }`,fragmentShader:`uniform vec3 c; varying float a; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); 
      gl_FragColor = vec4(c * (.86 + .3 * (.5 - gl_PointCoord.y)), smoothstep(.5, .3, d) * a * .5); 
      #include <colorspace_fragment>
    }`}));return o.frustumCulled=!1,{mesh:o,u:r}}var hw=["hood","straw","beanie","curls","wizard","bun","cap","flower","long","nightcap","leaf","spiky"],wg=["#5a3626","#2f2430","#c9803a","#8a4a2c","#e8c37a","#6a4a6e"],va=(n,e)=>new ve(n).multiplyScalar(e),jr=(n,e)=>new ve(n).lerp(new ve("#fff"),e);function fw(n,e,t){let i=[],s=(a,c,l)=>i.push(pe(a,c,l)),r=()=>s(Ke([[.44,-.02],[.47,.16],[.4,.36],[.2,.5],[.001,.53]],{seg:22}).rotateX(-.22).translate(0,.02,-.03),t,{dark:.72}),o=()=>{for(let[a,c,l]of[[-.24,.15,.27],[-.06,.16,.33],[.13,.17,.31],[.29,.13,.22]])s(ze(c,{detail:2,sy:.62,sz:.55}).translate(a,l,.33-Math.abs(a)*.35),t,{dark:.8})};switch(n){case"hood":s(Ke([[.47,-.28],[.54,-.02],[.5,.28],[.27,.55],[.06,.78],[.001,.82]],{seg:24,bend:-.06}).rotateX(-.34).translate(0,.02,-.12),e,{dark:.74}),o();break;case"straw":r(),o(),s(Ke([[.001,.2],[.78,.14],[.8,.19],[.4,.27],[.37,.5],[.001,.58]],{seg:28,rings:26}).rotateX(-.12).translate(0,.12,-.04),"#e9c06c",{grain:1,dark:.75}),s(Ke([[.39,.26],[.43,.31],[.39,.37]],{seg:24,rings:6}).rotateX(-.12).translate(0,.12,-.04),e);break;case"beanie":r(),o(),s(Ke([[.47,.14],[.5,.24],[.42,.46],[.2,.62],[.001,.66]],{seg:24}).rotateX(-.15),e,{grain:1,dark:.76}),s(Ke([[.45,.1],[.53,.17],[.46,.25]],{seg:24,rings:8}).rotateX(-.15),jr(e,.45)),s(ze(.14,{lump:.12}).translate(0,.72,-.1),jr(e,.55));break;case"curls":r();for(let a=0;a<17;a++){let c=a*2.4,l=.12+a/17*.42,u=Math.sqrt(Math.max(0,.23-(l-.08)**2*.8)),h=Math.sin(c)*u;h>.22&&l<.24||s(ze(.16,{detail:1}).translate(Math.cos(c)*u,l,h-.03),t,{dark:.78})}break;case"wizard":r(),o(),s(Ke([[.001,.2],[.74,.16],[.75,.21],[.42,.29],[.28,.6],[.11,.98],[.001,1.14]],{seg:26,rings:30,bend:.22}).rotateX(-.14).translate(0,.08,-.03),e,{dark:.72}),s(Ke([[.41,.27],[.45,.33],[.38,.39]],{seg:22,rings:6}).rotateX(-.14).translate(.01,.09,-.03),"#ffd27a");break;case"bun":r(),o(),s(ze(.22,{lump:.05}).translate(0,.62,-.12),t),s(Ke([[.12,0],[.18,.04],[.12,.09]],{seg:16,rings:6}).translate(0,.46,-.1),e);break;case"cap":r(),o(),s(ze(.52,{detail:3,sy:.5}).translate(.04,.4,-.06),e,{dark:.76}),s(ze(.3,{detail:2,sy:.22,sz:.8}).rotateX(.2).translate(0,.3,.42),va(e,.8)),s(ze(.06,{detail:1}).translate(.04,.66,-.06),jr(e,.4));break;case"flower":r(),o();for(let a of[-1,1])s(ze(.2,{lump:.04}).scale(1,1.25,1).translate(a*.5,.02,-.1),t);for(let a=0;a<7;a++){let c=Math.PI*(.02+a/6*.96);s(ze(.095,{detail:1}).translate(Math.cos(c)*.45,.32+Math.sin(c)*.16,Math.sin(c)*.16),a%2?"#fff6e4":e,{dark:.88})}break;case"long":s(Ke([[.4,-.75],[.52,-.4],[.53,0],[.46,.3],[.2,.52],[.001,.55]],{seg:24}).scale(1,1,.72).translate(0,0,-.17),t,{dark:.72}),o(),s(ze(.1,{detail:1}).scale(1.5,.8,.6).translate(.34,.36,.2),e),s(ze(.055,{detail:1}).translate(.34,.36,.27),jr(e,.5));break;case"nightcap":r(),o(),s(dt([[0,.2,-.05],[.02,.55,-.08],[.3,.75,-.12],[.6,.5,-.05],[.66,.2,0]],.5,.07,{seg:22,rad:16}),e,{dark:.78}),s(Ke([[.44,.1],[.53,.18],[.45,.27]],{seg:24,rings:8}).rotateX(-.12),"#fff6e4"),s(ze(.12,{lump:.1}).translate(.67,.1,.02),"#fff6e4");break;case"leaf":s(ze(.53,{detail:3,sy:.86,lump:.05}).translate(0,.15,-.09),"#6fae55",{dark:.7});for(let[a,c]of[[-.7,.5],[.05,.1],[.7,-.4]])s(ze(.2,{detail:2}).scale(.55,1.2,.28).translate(0,.2,0).rotateZ(a).translate(0,.52,-.05),"#8bcb5e");o();break;default:r();for(let a=0;a<9;a++){let c=-1.3+a/8*2.6;s(Ke([[.14,0],[.09,.18],[.001,.36]],{seg:10,rings:6}).translate(0,.36,0).rotateZ(-c).translate(0,.08,a%2?-.16:.08),t)}s(Ke([[.45,.12],[.5,.18],[.46,.25]],{seg:24,rings:6}).rotateX(-.2),e)}return i}var Jf=new Map;function dw(n,e){let t=n.id+e;if(Jf.has(t))return Jf.get(t);let i=n.players[e%12],s=n.skin[e*5%n.skin.length],r=wg[(e*5+1)%wg.length],o=hw[e%12],a=Nt([pe(Ke([[.001,.03],[.42,.05],[.5,.16],[.43,.42],[.31,.72],[.2,.9],[.001,.94]],{seg:26,lobes:6,lobeAmp:.05}),i,{top:jr(i,.12),dark:.6}),pe(Ke([[.2,.72],[.36,.78],[.33,.88],[.18,.94]],{seg:22,rings:10,lobes:5,lobeAmp:.08}),jr(i,.42),{dark:.82}),pe(ze(.075).translate(0,.79,.34),"#ffd27a",{dark:.9}),pe(Li(.24,.16,.36,{r:.5}).translate(-.17,0,.18),va(r,.8)),pe(Li(.24,.16,.36,{r:.5}).translate(.17,0,.18),va(r,.8))]),c=Nt([pe(ze(.47,{detail:3,sy:.92,sz:.94}),s,{dark:.84}),pe(ze(.1).scale(.6,1,.9).translate(-.47,-.03,0),s,{dark:.85}),pe(ze(.1).scale(.6,1,.9).translate(.47,-.03,0),s,{dark:.85}),pe(ze(.062,{detail:2}).translate(0,-.065,.455),new ve(s).lerp(new ve("#e8674f"),.28),{dark:.9}),...[-1,1].map(h=>pe(ze(.085,{detail:2}).scale(1.1,.68,.3).rotateY(h*.62).translate(h*.27,-.12,.345),new ve(s).lerp(new ve("#ff6f61"),.42),{dark:.95})),...[-1,1].map(h=>pe(dt([[h*.09,.19,.42],[h*.17,.225,.405],[h*.245,.195,.37]],.022,.018,{seg:6,rad:6}),va(r,.75))),...fw(o,i,r)]),l=Nt([pe(dt([[0,0,0],[.09,-.15,.05],[.12,-.32,.14]],.12,.13,{seg:10,rad:10}),va(i,.92),{dark:.85}),pe(ze(.095).translate(.12,-.38,.17),s,{dark:.9})]),u={body:a,head:c,arm:l,color:i,skin:s};return Jf.set(t,u),u}var yu;function pw(){if(yu)return yu;let n=t=>[pe(ze(.078,{detail:2}).scale(.86,1.18,.45).translate(t*.165,0,0),"#2a1d33",{dark:1}),pe(ze(.026,{detail:1}).translate(t*.165+.024,.038,.03),"#ffffff",{glow:.7}),pe(ze(.013,{detail:1}).translate(t*.165-.022,-.032,.03),"#ffffff",{glow:.7})],e=t=>pe(dt([[t*.165-.075,.012,-.012],[t*.165,-.032,.01],[t*.165+.075,.012,-.012]],.018,.018,{seg:8,rad:6}),"#2a1d33");return yu={open:Nt([...n(-1),...n(1)]),shut:Nt([e(-1),e(1)]),mouth:pe(ze(.06,{detail:2}).scale(1.05,.8,.35),"#7a2b33",{dark:.9}),ears:Nt([-1,1].flatMap(t=>[pe(Ke([[.17,0],[.15,.2],[.001,.46]],{seg:14,rings:10}).scale(1,1,.5).rotateZ(-t*.32).translate(t*.3,.36,-.02),"#6c6478",{dark:.75}),pe(Ke([[.1,0],[.085,.14],[.001,.32]],{seg:12,rings:8}).scale(1,1,.4).rotateZ(-t*.32).translate(t*.3,.39,.055),"#f0a59a")]).concat([pe(ze(.18,{detail:3}).scale(1.1,.78,1).translate(0,-.12,.42),"#d9d2dd",{dark:.82}),pe(ze(.068,{detail:2}).scale(1.2,.9,.9).translate(0,-.04,.6),"#2a1d33"),...[-1,1].map(t=>pe(Ke([[.028,0],[.001,.085]],{seg:8,rings:3}).rotateX(Math.PI).translate(t*.075,-.2,.52),"#ffffff",{dark:1}))])),tail:pe(dt([[0,.35,-.38],[.1,.4,-.7],[.28,.68,-.85],[.3,.92,-.78]],.09,.2,{seg:14,rad:10}),"#6c6478",{dark:.75,top:"#d9d2dd"})},yu}function Tg(n,e,t){let i=dw(n,t),s=pw(),r=e(),o=new Gt,a=new Gt;o.add(a);let c=(b,S,E=!0)=>{let M=new wt(b,r);return M.castShadow=E,M.receiveShadow=!0,S.add(M),M};c(i.body,a);let l=new Gt;l.position.y=1.24,a.add(l),c(i.head,l);let u=c(s.open,l,!1),h=c(s.shut,l,!1);u.position.set(0,.035,.428),h.position.set(0,.02,.44),u.rotation.x=h.rotation.x=-.05;let f=c(s.mouth,l,!1);f.position.set(0,-.2,.405);let d=new Gt,p=new Gt;c(i.arm,d),c(i.arm,p),d.position.set(.23,.78,.04),p.position.set(-.23,.78,.04),p.scale.x=-1,a.add(d,p);let x={sleep:0,talk:0,pop:0,join:0,walk:0,raise:0,out:0,blink:1+t*.6},g={sleep:0,talk:0,pop:0,raise:0,out:0},_=null,y=null;return{root:o,color:i.color,state:x,goal:g,lookAt(b){y=b},setRole(b,S){if(_&&(_.forEach(M=>M.parent.remove(M)),_=null),a.visible=!0,!b)return;let E=n.buildRole?.(b);E?(a.visible=!1,o.add(E),_=[E]):S==="wolf"&&(_=[c(s.ears,l),c(s.tail,a)])},update(b,S){for(let k in g)x[k]+=(g[k]-x[k])*Math.min(1,S*(k==="talk"?16:5));x.join=Math.min(1,x.join+S*1.7);let E=t*1.7,M=x.join,m=M<1?1+Math.sin(M*Math.PI*2.4)*.22*(1-M):1,v=Math.sin(b*(x.sleep>.5?1.25:2)+E)*(x.sleep>.5?.026:.014),T=Math.min(1,M*2.4)*m*(1+v+x.talk*.05*Math.sin(b*15));a.scale.set((2-T)*.5+.5*Math.min(1,M*3),Math.max(.001,T),(2-T)*.5+.5*Math.min(1,M*3));let w=x.walk>.01?Math.abs(Math.sin(b*9))*.1*x.walk:0;a.position.y=w+x.pop*Math.abs(Math.sin(b*5))*.05,a.rotation.z=Math.sin(b*9)*.07*x.walk+Math.sin(b*.9+E)*.02,a.rotation.x=-x.out*1.35+x.walk*.1,a.position.z=-x.out*.2;let R=Math.sin(b*.5+E*2)*.22;if(y){let k=Math.atan2(y.x-o.position.x,y.z-o.position.z)-o.rotation.y;R=jn.clamp(Math.atan2(Math.sin(k),Math.cos(k)),-1,1)}l.rotation.y+=(R*(1-x.sleep)-l.rotation.y)*Math.min(1,S*4),l.rotation.x=x.sleep*(.3+Math.sin(b*1.25+E)*.05)-x.talk*.1,l.rotation.z=x.sleep*.2*(t%2?1:-1)+Math.sin(b*.7+E)*.03,x.blink-=S,x.blink<-.13&&(x.blink=2+(t*7+Math.floor(b*10))%30/10);let L=x.sleep>.5||x.blink<0||x.out>.5;u.visible=!L,h.visible=L;let I=.45+x.talk*(.9+.7*Math.sin(b*21+E));f.scale.set(1-x.talk*.15,Math.max(.28,I),1),d.rotation.z=.15+Math.sin(b*1.6+E)*.05+x.raise*2.1+x.talk*.35,d.rotation.x=-x.raise*.5+Math.sin(b*9)*.5*x.walk-x.talk*.5*(.5+.5*Math.sin(b*5)),p.rotation.z=-.15-Math.sin(b*1.6+E+1)*.05,p.rotation.x=-Math.sin(b*9)*.5*x.walk,r.userData.uPop.value=x.pop},dispose(){r.dispose(),o.removeFromParent()}}}var{damp:Jr,clamp:bu,lerp:mw,smoothstep:Mu}=jn,ut=(n,e,t)=>new O(n,e,t),Eg=["top","horizon","fog","sun","sky","ground","moon"];function Ag({canvas:n,theme:e=_a,quality:t="auto",loop:i=!0}={}){let s=matchMedia("(pointer: coarse)").matches,r=t==="low"||t==="auto"&&s,o=new lu({canvas:n,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Vs,o.toneMapping=Ws,o.toneMappingExposure=e.post.exposure;let a=new Ro;a.fog=new Co("#000",10,60);let c=new on(46,1,.1,160),l=_u(e),{group:u,smoke:h}=vg(e,l,{lite:r});a.add(u);let f=yg(),d=bg(l),p=Mg(e),x=Sg(h);a.add(f.mesh,d,p.group,x.mesh);let g=new Go("#fff","#888",1),_=new qo("#fff",2);_.castShadow=!0,_.shadow.mapSize.setScalar(r?1024:2048),Object.assign(_.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:70}),_.shadow.bias=-6e-4,_.shadow.normalBias=.05,a.add(g,_,_.target);let y=_u(e),b=Nt([pe(ze(.33,{detail:3,lump:.05,sy:1.12}),"#cfe0ff",{top:"#ffffff",dark:.8,glow:.12}),pe(Ke([[.2,0],[.42,.03],[.4,.1],[.2,.13]],{seg:20,rings:8}).translate(0,-.56,0),e.colors.stone[0],{grain:3})]),S=pe(ze(.13,{detail:2}).scale(1,1,.3).translate(0,.02,.33),"#fff1b8",{glow:1}),E=[0,1,2].map(F=>{let V=new Gt,K=new wt(b,y);return K.castShadow=!0,V.add(K,new wt(S,y)),V.visible=!1,a.add(V),{g:V,up:0,i:F}}),M=null,m=null;if(!r&&e.post.bloom>0){let F=new zt(2,2,{type:Zt,samples:4});M=new pu(o,F),m=new Yr(new we(2,2),e.post.bloom,e.post.bloomRadius,e.post.bloomThreshold),M.addPass(new mu(a,c)),M.addPass(m),M.addPass(new gu)}let v=new Map,T=[],w=null,R="home",L=1,I=1,k=1,U=Math.min(devicePixelRatio||1,r?1.5:2),Y=r?11e5:34e5,N=[3,3.6],Z={pos:ut(0,7,12),look:ut(0,.6,0)},H={top:.13,bottom:.24},$=!1,ee={yaw:0,pitch:0,on:!1},he={to:null,yaw:0},Te={pos:ut(0,3,30),look:ut(0,3,0)},G=null,me=!1,re={},Pe=F=>{let V={...F,sunDir:ut(...F.sunDir).normalize()};for(let K of Eg)V[K]=new ve(F[K]);return V},ge=Pe(e.phases.dusk);Object.assign(re,Pe(e.phases.dusk));function He(){let F=Math.max(T.length,1),V=L/I,K=1+Math.max(0,F-6)*.055;N=V<.8?[2.15*K,3.35*K]:[3.9*K,2.9*K];let j=Math.max(0,T.indexOf(w)),ue=240,le=[0],oe=Ee=>{let Ie=Ee/ue*Math.PI*2;return[Math.sin(Ie)*N[0],Math.cos(Ie)*N[1]]};for(let Ee=1;Ee<=ue;Ee++){let[Ie,Pt]=oe(Ee-1),[Cn,Dn]=oe(Ee);le.push(le[Ee-1]+Math.hypot(Cn-Ie,Dn-Pt))}T.forEach((Ee,Ie)=>{let Cn=(Ie-j+F)%F/F*le[ue],Dn=le.findIndex(On=>On>=Cn),[Nn,_i]=oe(Dn),xi=v.get(Ee);xi.seat.set(Nn,0,_i),Ee===w&&R==="walk"||(xi.goTo=xi.seat)}),Ue()}let st=new on;function Ue(){let F=L/I<.8;c.fov=F?44:36,st.fov=c.fov,st.aspect=L/I,st.near=.1,st.far=200,st.updateProjectionMatrix();let V=F?.55:.47,K=[];for(let oe of T){let Ee=v.get(oe).seat;for(let Ie of[-.6,.6])K.push(ut(Ee.x+Ie,0,Ee.z),ut(Ee.x+Ie,2.1,Ee.z))}K.length||K.push(ut(-2,0,0),ut(2,2,0));let j=1-H.top*2,ue=-1+H.bottom*2,le=ut();for(let oe=6;oe<40;oe+=.25){let Ee=.6;for(let Ie=0;Ie<5;Ie++){st.position.set(0,Ee+Math.sin(V)*oe,Math.cos(V)*oe),st.lookAt(0,Ee,0),st.updateMatrixWorld();let Pt=9,Cn=-9,Dn=0;for(let _i of K)le.copy(_i).project(st),Pt=Math.min(Pt,le.y),Cn=Math.max(Cn,le.y),Dn=Math.max(Dn,Math.abs(le.x));let Nn=(Pt+Cn)/2-(j+ue)/2;if(Ie===4&&Dn<1-(H.side??.05)&&Cn-Pt<=j-ue){Z={pos:st.position.clone(),look:ut(0,Ee,0)};return}Ee+=Nn*oe*Math.tan(c.fov*Math.PI/360)}}}function nt(){let F=n.getBoundingClientRect(),V=Math.max(1,Math.round(F.width||innerWidth)),K=Math.max(1,Math.round(F.height||innerHeight));V===L&&K===I&&me||(me=!0,L=V,I=K,k=Math.min(U,Math.sqrt(Y/(L*I))),o.setPixelRatio(k),o.setSize(L,I,!1),M?.setPixelRatio(k),M?.setSize(L,I),c.aspect=L/I,He())}function ft(F){if(R==="home"){let V=performance.now()/1e3,K=L/I<.8;F.pos.set(fi(25)+Math.sin(V*.13)*.8,2.1+Math.sin(V*.21)*.15,K?28.5:25.5),F.look.set(fi(15)*.6,K?3.9:3.3,8)}else if(R==="walk"){let V=v.get(w)?.v.root.position??ut(),K=he.yaw+ee.yaw;F.pos.set(V.x+Math.sin(K)*4.4,V.y+2.5+ee.pitch*3,V.z+Math.cos(K)*4.4),F.pos.y=Math.max(F.pos.y,hi(F.pos.x,F.pos.z)+.7),F.look.set(V.x-Math.sin(K)*2.2,V.y+1.55-ee.pitch,V.z-Math.cos(K)*2.2)}else{let V=ut().copy(Z.pos).sub(Z.look),K=new jo().setFromVector3(V);K.theta+=ee.yaw,K.phi=bu(K.phi-ee.pitch,.35,1.45),F.pos.copy(V.setFromSpherical(K)).add(Z.look),F.look.copy(Z.look)}}function je(F){if(F===R)return;let V=R;if(R=F,ee.yaw=ee.pitch=0,F==="ring"){he.to=null;let K=v.get(w);K&&(K.goTo=K.seat)}if(V==="home"&&F==="ring"){let K={pos:ut(),look:ut()};ft(K),G={t:0,dur:3.6,pos:new $i([Te.pos.clone(),ut(fi(20),2,20),ut(fi(14.5),1.9,14.5),ut(fi(10)*.4,Math.max(2.6,K.pos.y*.6),11),K.pos],!1,"centripetal"),a:Te.look.clone(),b:K.look}}else G=null}function qt(){if(R!=="ring")return;let F={pos:ut(),look:ut()};ft(F);let V=ut(0,2.4,5.5),K=V.clone().addScaledVector(f.u.moonDir.value,20).setY(V.y+20*f.u.moonDir.value.y-2.2);G={t:0,dur:3.4,glance:!0,a:Te.look.clone(),b:F.look,up:V,far:K,from:Te.pos.clone(),to:F.pos}}let Mt={pos:ut(),look:ut()};function An(F){if(!ee.on&&R==="ring"&&(ee.yaw=Jr(ee.yaw,0,1.6,F),ee.pitch=Jr(ee.pitch,0,1.6,F)),G?.glance){let V=G;V.t+=F/V.dur;let K=Mu(V.t,0,.34)*(1-Mu(V.t,.62,1)),j=V.t<.5;Te.pos.lerpVectors(j?V.from:V.to,V.up,K),Te.look.lerpVectors(j?V.a:V.b,V.far,K),V.t>=1&&(G=null)}else if(G){G.t+=F/G.dur;let V=Mu(Math.min(G.t,1),0,1);G.pos.getPoint(V,Te.pos),Te.pos.y+=Math.abs(Math.sin(G.t*15))*.05*(1-V),Te.look.lerpVectors(G.a,G.b,Mu(G.t,.35,1)),G.t>=1&&(G=null)}else{ft(Mt);let V=R==="walk"?5:2.6;for(let K of["x","y","z"])Te.pos[K]=Jr(Te.pos[K],Mt.pos[K],ee.on?14:V,F),Te.look[K]=Jr(Te.look[K],Mt.look[K],V*1.2,F)}c.position.copy(Te.pos),c.lookAt(Te.look),c.updateProjectionMatrix(),c.updateMatrixWorld()}let _t=u.children.filter(F=>F.isMesh&&F.position.lengthSq()>60&&F.geometry.boundingSphere.radius>2.6&&F.geometry.boundingSphere.radius<9).map(F=>[F.position.x,F.position.z,2.7]);_t.push([0,0,1.7],[7.6,7.9,1.2]);function Ln(F,V){for(let[K,j]of v){let ue=j.v.root.position,le=K===w&&he.to?he.to:j.goTo,oe=le.x-ue.x,Ee=le.z-ue.z,Ie=Math.hypot(oe,Ee),Pt=0;if(Ie>.06){let Nn=Math.min(3.4*V,Ie);ue.x+=oe/Ie*Nn,ue.z+=Ee/Ie*Nn,Pt=Math.min(1,Ie*2);for(let[_i,xi,On]of _t){let Es=Math.hypot(ue.x-_i,ue.z-xi);Es<On&&(ue.x=_i+(ue.x-_i)/Es*On+Ee/Ie*Nn*.6,ue.z=xi+(ue.z-xi)/Es*On-oe/Ie*Nn*.6)}}ue.y=hi(ue.x,ue.z);let Cn=Pt>.2?Math.atan2(oe,Ee):Math.atan2(-ue.x,-ue.z),Dn=Math.atan2(Math.sin(Cn-j.v.root.rotation.y),Math.cos(Cn-j.v.root.rotation.y));if(j.v.root.rotation.y+=Dn*Math.min(1,V*7),j.v.state.walk=Jr(j.v.state.walk,Pt,8,V),K===w&&R==="walk"&&Pt>.3&&!ee.on){let Nn=Math.atan2(-oe,-Ee);he.yaw+=Math.atan2(Math.sin(Nn-he.yaw-ee.yaw),Math.cos(Nn-he.yaw-ee.yaw))*Math.min(1,V*1.1)}j.v.update(F,V)}}let Bt=performance.now(),sn=0,rn=1,yn=0,z=0,bn=!1,xt=0,vt=F=>bn?1/12:r?ee.on||G||F-xt<600?1/60:1/30:1/60;function ye(F){sn=requestAnimationFrame(ye),!(F-Bt<vt(F)*1e3-4)&&Fe(F)}let kt=new Set;function Fe(F=performance.now(),V,K=!0){let j=(F-Bt)/1e3,ue=V??bu(j,.001,.05);Bt=F;let le=Fe.t=(Fe.t??0)+ue;nt(),V===void 0&&j<.5&&(rn=mw(rn,j/vt(F),.04),rn>1.5&&le-yn>2.5&&(yn=le,rn=1,k>.85?(U=Math.max(.8,k*.82),me=!1,nt()):o.shadowMap.enabled=!1)),o.shadowMap.autoUpdate=!r,r&&(o.shadowMap.needsUpdate=z++%3===0||V!==void 0);let oe=1-Math.exp(-ue*1.7);for(let Ie in ge)Eg.includes(Ie)?re[Ie].lerp(ge[Ie],oe):Ie==="sunDir"?re.sunDir.lerp(ge.sunDir,oe).normalize():re[Ie]+=(ge[Ie]-re[Ie])*oe;f.u.top.value.copy(re.top),f.u.horizon.value.copy(re.horizon),f.u.moonColor.value.copy(re.moon),f.u.stars.value=re.stars,f.u.eclipse.value=re.eclipse,f.u.day.value=1-re.stars,f.u.uTime.value=le,f.mesh.position.copy(c.position),a.fog.color.copy(re.fog),a.fog.near=re.fogNear+(R==="home"?12:0),a.fog.far=re.fogFar+(R==="home"?14:0),g.color.copy(re.sky),g.groundColor.copy(re.ground),g.intensity=re.ambient,_.color.copy(re.sun),_.intensity=re.sunPower;let Ee=R==="home"?ut(0,0,12):R==="walk"?v.get(w)?.v.root.position??ut():ut();_.target.position.copy(Ee),_.position.copy(re.sunDir).multiplyScalar(34).add(Ee),Ys.uTime.value=le,Ys.uGlow.value=re.glow,Ys.uRimColor.value.copy(re.sky).lerp(re.sun,.45),x.u.uTime.value=le,x.u.c.value.copy(re.horizon).lerp(re.sky,.4),x.u.px.value=I*k/900,p.update(le,re,I*k/900,M?.45:1),d.rotation.y=le*.006;for(let Ie of E)Ie.up=Jr(Ie.up,$?1:0,3.2,ue),Ie.g.visible=Ie.up>.02,Ie.g.position.set((Ie.i-1)*1.02,-.8+Ie.up*2.3+Math.sin(le*1.6+Ie.i*1.3)*.05*Ie.up,1.35),Ie.g.rotation.y=Math.sin(le*.8+Ie.i)*.22;Ln(le,ue),An(ue),K&&(M?M.render():o.render(a,c));for(let Ie of kt)Ie(le)}let Ve=ut(),P=ut();function A(F,V){if(Ve.copy(F).applyMatrix4(c.matrixWorldInverse),Ve.z>-.3)return null;let K=I/(2*Math.tan(c.fov*Math.PI/360)*-Ve.z);Ve.applyMatrix4(c.projectionMatrix);let j=(Ve.x*.5+.5)*L,ue=(-Ve.y*.5+.5)*I;return j<-20||j>L+20||ue<-20||ue>I+20?null:{x:j,y:ue,r:V*K}}let W=F=>F.startsWith("p:")?F.slice(2):F;function ae(F){if(!F||R==="home")return null;if(F==="peace")return A(P.set(0,1,0),.75);if(F.startsWith("c:")){let K=E[+F.slice(2)];return K&&K.up>.4?A(K.g.position,.5):null}let V=v.get(W(F));return V?A(P.copy(V.v.root.position).setY(V.v.root.position.y+1),.72):null}function ie(F){if(F.startsWith("c:")){let K=E[+F.slice(2)];return K.up>.4?A(P.copy(K.g.position).setY(K.g.position.y+.42),.5):null}let V=v.get(W(F));return V&&R!=="home"?A(P.copy(V.v.root.position).setY(V.v.root.position.y+(V.v.goal.out?.9:1.98)),.5):null}function _e(F,V){let K=null,j=1.35,ue=[...T.map(le=>"p:"+le),...$?["c:0","c:1","c:2"]:[],"peace"];for(let le of ue){let oe=ae(le);if(!oe)continue;let Ee=Math.hypot(oe.x-F,(oe.y-V)*.75)/Math.max(oe.r,24);Ee<j&&(j=Ee,K=le)}return K}let be=new Zo;function ne(F,V){be.setFromCamera(new we(F/L*2-1,-(V/I)*2+1),c);let K=be.ray;if(K.direction.y>-.03)return null;let j=ut();for(let ue=0;ue<60;ue+=.25)if(K.at(ue,j),j.y<=hi(j.x,j.z))return j;return null}let Q=null,xe=!1,Re=null,D=F=>{let V=n.getBoundingClientRect();return[F.clientX-V.left,F.clientY-V.top]},te=F=>{xt=performance.now(),Q={x:F.clientX,y:F.clientY,yaw:ee.yaw,pitch:ee.pitch,moved:!1,id:F.pointerId},n.setPointerCapture?.(F.pointerId)},ce=F=>{if(!Q||F.pointerId!==Q.id)return;let V=F.clientX-Q.x,K=F.clientY-Q.y;if(Math.hypot(V,K)>9&&(Q.moved=ee.on=!0),!Q.moved||R==="home")return;let j=R==="walk"?1/0:.9;ee.yaw=bu(Q.yaw-V*.0055,-j,j),ee.pitch=bu(Q.pitch+K*.003,R==="walk"?-.4:-.22,.5)},de=F=>{if(!Q)return;let V=!Q.moved&&F.type==="pointerup";if(Q=null,ee.on=!1,!V)return;let[K,j]=D(F),ue=_e(K,j);if(!Re?.(ue,K,j)&&xe&&v.has(w)){let le=ne(K,j);if(!le)return;let oe=Math.hypot(le.x,le.z);oe>27&&le.multiplyScalar(27/oe),R!=="walk"&&(je("walk"),he.yaw=0),he.to=le}};return n.addEventListener("pointerdown",te),n.addEventListener("pointermove",ce),n.addEventListener("pointerup",de),n.addEventListener("pointercancel",de),nt(),i&&(sn=requestAnimationFrame(ye)),{frame:Fe,anchorOf:ae,headOf:ie,targetAt:_e,setShot:je,glance:qt,renderer:o,get shot(){return R},get flying(){return!!G},onFrame(F){return kt.add(F),()=>kt.delete(F)},onTap(F){Re=F},setInset(F){(F.top!==H.top||F.bottom!==H.bottom||F.side!==H.side)&&(H=F,Ue())},setWalkable(F){xe=F,!F&&R==="walk"&&je("ring")},setSky(F,V){ge=Pe(e.phases[F]??e.phases.dusk),V&&Object.assign(re,Pe(e.phases[F]))},setStones(F){$=F},setCalm(F){bn=F},setPlayers(F,V){let K=F.map(ue=>ue.id);if(w===V&&K.join()===T.join())return;w=V;for(let[ue,le]of v)K.includes(ue)||(le.v.dispose(),v.delete(ue));T=K;let j=new Set([...v.values()].map(ue=>ue.n));for(let ue of K){if(v.has(ue))continue;let le=0;for(;j.has(le);)le++;j.add(le);let oe=Tg(e,()=>_u(e),le),Ee={v:oe,n:le,seat:ut(),goTo:ut(),fresh:!0};v.set(ue,Ee),a.add(oe.root)}He();for(let ue of v.values())ue.fresh&&(ue.fresh=!1,ue.v.root.position.copy(ue.seat).multiplyScalar(1.12),ue.v.root.rotation.y=Math.atan2(-ue.seat.x,-ue.seat.z))},colorOf:F=>v.get(W(F))?.v.color,seatNo:F=>v.get(W(F))?.n??0,setPerson(F,V){let K=v.get(W(F));K&&Object.assign(K.v.goal,V)},lookAt(F,V){let K=v.get(W(F));K&&K.v.lookAt(V?v.get(W(V))?.v.root.position??null:null)},setRole(F,V,K){v.get(W(F))?.v.setRole(V,K)},destroy(){cancelAnimationFrame(sn);for(let[F,V]of[["pointerdown",te],["pointermove",ce],["pointerup",de],["pointercancel",de]])n.removeEventListener(F,V);o.dispose()}}}var Qt='fill="var(--ev-cut)"',qe='fill="currentColor"',Ot=(n=4,e="currentColor")=>`fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`,Zs=(n=3)=>Ot(n,"var(--ev-cut)"),Cg=`<path ${qe} d="M8 4 18 13Q24 11 30 13L40 4 43 22 36 32 28 42Q24 46 20 42L12 32 5 22Z"/>
  <path ${Qt} d="M12 21 21 25 16 28ZM36 21 27 25 32 28ZM20.500 36h7L24 40.500Z"/>`,gw=`<path ${qe} d="M30 5A20 20 0 1 0 43 32 16 16 0 0 1 30 5Z"/>`,Rg=`<circle ${qe} cx="24" cy="14" r="10"/><path ${qe} d="M5 45Q6 26 24 26T43 45Z"/>`,Pg=`<rect ${qe} x="16" y="3" width="16" height="26" rx="8"/><path ${Ot()} d="M9 22a15 15 0 0 0 30 0M24 38v7M16 45h16"/>`,_w=`<path ${qe} d="M10 6h28a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H24l-11 10v-10h-3a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7Z"/>`,Ig={werewolf:Cg,hushwolf:`<path ${qe} d="M7 2 17 10H31L41 2 45 17V29a7 7 0 0 1-7 7H25L14 46V36H10a7 7 0 0 1-7-7V17Z"/>
    <path ${Zs(4.5)} d="M17 17 31 30M31 17 17 30"/>`,minion:`<path ${qe} d="M24 2C12 2 10 13 10 21L3 46H45L38 21C38 13 36 2 24 2Z"/>
    <path ${Qt} d="M24 8c-6 0-8 5-8 11 0 5 4 8 8 8s8-3 8-8c0-6-2-11-8-11Z"/>
    <g transform="translate(16.500 11.500) scale(.31)">${Cg}</g>`,seer:`<path ${qe} d="M2 24Q24 0 46 24 24 48 2 24Z"/><circle ${Qt} cx="24" cy="24" r="10"/>
    <circle ${qe} cx="24" cy="24" r="6"/><circle ${Qt} cx="27" cy="21" r="2"/>`,thief:`<path ${qe} d="M2 10Q13 5 24 10 35 5 46 10 46 27 35 27 28 27 24 20 20 27 13 27 2 27 2 10Z"/>
    <path ${Qt} d="M8 14.500Q14 11.500 19 17 13 21.500 8 14.500ZM40 14.500Q34 11.500 29 17 35 21.500 40 14.500Z"/>
    <path ${Ot(3.6)} d="M10 38H37M31 32l6 6-6 6"/>`,trickster:`<rect ${qe} x="2" y="13" width="16" height="23" rx="3"/><rect ${qe} x="30" y="13" width="16" height="23" rx="3"/>
    <path ${Ot(3.4)} d="M12 7Q24 0 35 6M36 1v6h-6M36 42Q24 49 13 43M12 48v-6h6"/>`,drunk:`<rect ${qe} x="4" y="8" width="27" height="38" rx="5"/><path ${Zs(4.5)} d="M12 22a5.500 5.500 0 1 1 8 5q-2.500 1.500-2.500 4"/><circle ${Qt} cx="17.500" cy="38" r="2.800"/>
    <path ${Ot(3.6)} d="M36 24h8l-8 10h8M33 4h11L33 16h11"/>`,insomniac:`<path ${qe} d="M31 2A13 13 0 1 0 44 18 10.500 10.500 0 0 1 31 2Z"/>
    <path ${qe} d="M2 34Q20 16 38 34 20 52 2 34Z" stroke="var(--ev-cut)" stroke-width="2.500"/><circle ${Qt} cx="20" cy="34" r="6.500"/><circle ${qe} cx="20" cy="34" r="3.500"/>`,twins:`<circle ${qe} cx="14" cy="14" r="9"/><path ${qe} d="M1 45Q1 25 14 25T27 45Z"/>
    <g stroke="var(--ev-cut)" stroke-width="2.500"><circle ${qe} cx="34" cy="14" r="9"/><path ${qe} d="M21 45Q21 25 34 25T47 45Z"/></g>`,hunter:`<path ${Ot(4)} d="M15 5Q43 9 43 33"/><path ${Ot(2)} d="M15 5 43 33"/><path ${Ot(4)} d="M5 43 33 15"/>
    <path ${qe} d="M41 7 27 11 37 21ZM3 37l8 8 5-4-9-9Z"/>`,villager:`<path ${qe} d="M24 3 46 23H40V45H8V23H2Z"/><path ${Qt} d="M19 45V33a5 5 0 0 1 10 0V45Z"/><circle ${Qt} cx="24" cy="19" r="3.500"/>`,scapegoat:`<path ${Ot(5)} d="M18 13C14 2 3 5 4 14c0 5 6 6 7 2M30 13C34 2 45 5 44 14c0 5-6 6-7 2"/>
    <path ${qe} d="M15 12Q24 8 33 12L34 20 44 22 34 28 30 39 24 47 18 39 14 28 4 22 14 20Z"/>
    <path ${Qt} d="M16.500 21h5v4h-5ZM26.500 21h5v4h-5ZM21 36h6l-3 3Z"/>`,bellringer:`<path ${qe} d="M24 2a4 4 0 0 1 4 4C36 8 38 15 38 23c0 7 2 10 6 13H4c4-3 6-6 6-13C10 15 12 8 20 6a4 4 0 0 1 4-4Z"/>
    <path ${qe} d="M17 39h14a7 7 0 0 1-14 0Z"/>`,alchemist:`<path ${qe} d="M15 2H33V7H30V18L43 39Q46 46 38 46H10Q2 46 5 39L18 18V7H15Z"/>
    <path ${Qt} d="M17 27h14l4 6H13Z"/><circle ${Qt} cx="18" cy="39" r="2.800"/><circle ${Qt} cx="30" cy="39" r="2.800"/>`,rooster:`<path ${qe} d="M15 12Q13 3 19 5 21 0 25 4 31 1 31 8 36 7 34 14Q37 18 37 21L46 26 36 29Q35 36 42 46H7Q14 34 12 22 12 16 15 12Z"/>
    <circle ${Qt} cx="27" cy="19" r="3"/><path ${qe} d="M33 31q6 3 3 9-6-1-5-8Z"/>`,mayor:`<path ${qe} d="M12 5H36L34 30H46V37H2V30H14Z"/><path ${Zs(3)} d="M14 26H34"/>
    <path ${Qt} d="M24 8.500l2 4.300 4.700.5-3.500 3.200 1 4.700-4.200-2.400-4.200 2.400 1-4.700-3.500-3.200 4.700-.5Z"/>
    <path ${Ot(3.4)} d="M15 44h.1M24 44h.1M33 44h.1"/>`,calm:gw,bright:`<circle ${qe} cx="24" cy="24" r="12"/><path ${Ot(4)} d="M24 3v3M24 42v3M3 24h3M42 24h3M9 9l2 2M37 37l2 2M39 9l-2 2M11 37l-2 2"/>`,mirror:`<path ${qe} d="M20 6a18 18 0 0 0 0 36ZM28 6a18 18 0 0 1 0 36Z"/><path ${Zs(3)} d="M15 19l-5 5 5 5M33 19l5 5-5 5"/>`,swift:`<path ${qe} d="M34 6A19 19 0 1 0 45 30 15 15 0 0 1 34 6Z"/><path ${qe} stroke="var(--ev-cut)" stroke-width="2.500" d="M30 8 17 27h9l-4 16 17-22h-9l5-13Z"/>`,blood:`<path ${qe} d="M24 2Q41 22 41 31a17 17 0 0 1-34 0Q7 22 24 2Z"/><path ${Qt} d="M29 19a11 11 0 1 0 6 15 9 9 0 0 1-6-15Z"/>`,twinfires:[12,36].map(n=>`<path ${qe} d="M${n} 6q11 12 10 22a10 10 0 0 1-20 0q0-7 5-10 2 4 3 4 4-7 2-16Z"/><path ${Ot(3.6)} d="M${n-8} 44h16"/>`).join(""),tap:'<path fill="var(--ev-hand,#fff)" stroke="var(--ev-hand-edge,#1b1b2a)" stroke-width="2.500" stroke-linejoin="round" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/>',mic:Pg,micOff:`${Pg}<path ${Zs(9)} d="M6 5 42 43"/><path ${Ot(4)} d="M6 5 42 43"/>`,chat:`${_w}<path ${Zs(3.6)} d="M14 20h.1M24 20h.1M34 20h.1"/>`,whisper:`<path ${qe} d="M3 9H45V39H3Z"/><path ${Zs(3)} d="M4 11 24 27 44 11"/>`,peace:`<path ${qe} d="M2 30Q11 31 16 25 9 14 12 3 25 7 30 19 31 11 38 11 43 11 44 15L48 18 43 20Q43 34 31 38L24 38 16 46 15 37Q6 37 2 30Z"/><circle ${Qt} cx="38.500" cy="16" r="1.800"/>`,lantern:`<path ${Ot(3.6)} d="M17 10a7 7 0 0 1 14 0"/><path ${qe} d="M13 10H35V15H13ZM11 40H37V46H11ZM12 17H36L38 38H10Z"/><path ${Qt} d="M24 20q7 7 6 11a6 6 0 0 1-12 0q0-3 3-5 1 2 2 2 2-3 1-8Z"/>`,hold:`<circle ${Ot(3.6)} cx="24" cy="12" r="9"/><g transform="translate(5 7) scale(.86)"><path fill="currentColor" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/></g>`,sleep:`<path ${Ot(5)} d="M5 22h16L5 43h16M27 5h14L27 23h14"/>`,play:`<path ${qe} stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M13 8 38 24 13 40Z"/>`,eye:`<path ${qe} d="M2 24Q24 2 46 24 24 46 2 24Z"/><circle ${Qt} cx="24" cy="24" r="8"/>`,person:Rg,invite:`<g transform="translate(-6 0)">${Rg}</g><path stroke="var(--ev-cut)" stroke-width="9" d="M39 3v20M29 13h20"/><path ${Ot(4.5)} d="M39 5v16M31 13h16"/>`,help:`<path ${Ot(6)} d="M14 15a10 10 0 1 1 15 9q-5 3-5 8"/><circle ${qe} cx="24" cy="42" r="4"/>`,replay:`<path ${Ot(5)} d="M9 24a15 15 0 1 0 6-12M16 3v10H6"/>`,close:`<path ${Ot(6)} d="M10 10 38 38M38 10 10 38"/>`,check:`<path ${Ot(7)} d="M7 25 19 37 41 11"/>`,star:`<path ${qe} d="M24 2l6.500 14.500L46 18 34.500 28.500 38 44 24 36 10 44l3.500-15.500L2 18l15.500-1.500Z"/>`,sun:`<circle ${qe} cx="24" cy="24" r="10"/><path ${Ot(4.5)} d="M24 3v4M24 41v4M3 24h4M41 24h4M9 9l3 3M36 36l3 3M39 9l-3 3M12 36l-3 3"/>`},js=n=>Ig[n]||Ig.help;function Di(n,{size:e="1em",label:t=""}={}){let i=String(t).replace(/[&<>"]/g,r=>`&#${r.charCodeAt(0)};`),s=t?`role="img" aria-label="${i}"`:'aria-hidden="true"';return`<svg class="ev-icon" viewBox="0 0 48 48" width="${e}" height="${e}" ${s}>${js(n)}</svg>`}var xw="http://www.w3.org/2000/svg",ya=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ye=(n,e,t)=>{let i=ya((n-e)/(t-e));return i*i*(3-2*i)},$t=(n,e,t,i=.18)=>Ye(n,e,e+i)*(1-Ye(n,t-i,t)),di=(n,e,t)=>n+(e-n)*t,Kr=(n,e,t,i=26)=>{let s=e[0]-n[0],r=e[1]-n[1],o=Math.hypot(s,r)||1,a=Math.sin(Math.PI*t)*i;return[di(n[0],e[0],t)-r/o*a,di(n[1],e[1],t)+s/o*a]},vw={wolf:"var(--ev-wolf)",village:"var(--ev-village)",scapegoat:"var(--ev-scapegoat)",accent:"var(--ev-accent)",person:"var(--ev-person)",ink:"var(--ev-ink)"},_s=n=>vw[n]||n;function Su(n){let e=new Map,t=(s,r,o="")=>{let a=e.get(s);return a||(a=document.createElementNS(xw,"g"),n.append(a),e.set(s,a)),a._sig!==o&&(a.innerHTML=r(),a._sig=o),a},i=(s,r,o,a=1,c=1,l=0,u=1)=>(s.setAttribute("transform",`translate(${r.toFixed(2)} ${o.toFixed(2)}) rotate(${l.toFixed(2)}) scale(${(a*u).toFixed(4)} ${a.toFixed(4)})`),s.setAttribute("opacity",ya(c).toFixed(3)),s.style.display=c<=.001?"none":"",s);return{nodes:e,person(s,r,o,{c:a="person",s:c=1,o:l=1,fall:u=0,eyes:h="open"}={}){let f=h==="closed"?'<path d="M-7-16q2.500 2.500 5 0M2-16q2.500 2.500 5 0" fill="none" stroke="var(--ev-cut)" stroke-width="2" stroke-linecap="round"/>':'<circle cx="-4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/><circle cx="4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/>';return i(t(s,()=>`<g fill="${_s(a)}"><path d="M-22 20Q-22-5 0-5T22 20Z"/><circle cy="-16" r="13"/></g>${f}`,a+h),r,o+u*10,c,l*(1-u*.55),u*82)},card(s,r,o,{face:a="villager",c="village",flip:l=0,s:u=1,o:h=1,rot:f=0,glow:d=0}={}){let p=l>.5,g=i(t(s,()=>`<rect x="-14" y="-19" width="28" height="38" rx="5" fill="${p?_s(c):"var(--ev-surface)"}" stroke="var(--ev-ink)" stroke-width="2"/>`+(p?`<g transform="translate(-10 -10) scale(.4167)" style="color:var(--ev-bg);--ev-cut:${_s(c)}">${js(a)}</g>`:`<g transform="translate(-7 -7) scale(.29)" style="color:var(--ev-ink);--ev-cut:var(--ev-surface)" opacity=".7">${js("calm")}</g>`)+'<rect class="g" x="-18" y="-23" width="36" height="46" rx="8" fill="none" stroke="var(--ev-accent)" stroke-width="3"/>',`${p}${a}${c}`),r,o,u,h,f,Math.max(.04,Math.abs(Math.cos(Math.PI*l))));return g.querySelector(".g").setAttribute("opacity",d.toFixed(3)),g},icon(s,r,o,a,{size:c=24,c:l="ink",o:u=1,rot:h=0,under:f="var(--ev-bg)"}={}){return i(t(s,()=>`<g transform="translate(-24 -24)" style="color:${_s(l)};--ev-cut:${f}">${js(r)}</g>`,r+l),o,a,c/48,u,h)},hand(s,r,{o=1,press:a=0}={}){let c=i(t("hand",()=>`<g transform="scale(.72) translate(-21 -4)">${js("tap")}</g>`),s+5*(1-a),r+9*(1-a),1-a*.1,o);return n.append(c),c},ring(s,r,o,{r:a=28,k:c=1,o:l=1,c:u="accent",w:h=4}={}){let f=2*Math.PI*a;return i(t(s,()=>`<circle r="${a}" fill="none" stroke="${_s(u)}" stroke-width="${h}" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f}"/>`,`${a}${u}`),r,o,1,c<=.001?0:l).firstElementChild.setAttribute("stroke-dashoffset",(f*(1-c)).toFixed(2))},link(s,r,o,{k:a=1,o:c=1,c:l="accent",w:u=4,head:h=!1,dash:f=""}={}){let d=t(s,()=>`<line stroke="${_s(l)}" stroke-width="${u}" stroke-linecap="round" stroke-dasharray="${f}"/>${h?`<path d="M0 0-13-8V8Z" fill="${_s(l)}"/>`:""}`,l+h+f),p=di(r[0],o[0],a),x=di(r[1],o[1],a),g=d.firstElementChild;g.setAttribute("x1",r[0]),g.setAttribute("y1",r[1]),g.setAttribute("x2",p),g.setAttribute("y2",x),h&&d.lastElementChild.setAttribute("transform",`translate(${p} ${x}) rotate(${Math.atan2(o[1]-r[1],o[0]-r[0])*180/Math.PI}) translate(7 0)`),d.setAttribute("opacity",a<=.01?0:ya(c).toFixed(3))},text(s,r,o,a,{size:c=26,c:l="ink",o:u=1,s:h=1}={}){return i(t(s,()=>`<text text-anchor="middle" dominant-baseline="central" font-family="var(--ev-font)" font-weight="800" font-size="${c}" fill="${_s(l)}">${r}</text>`,r+l),o,a,h,u)}}}var wu={village:{name:"\u6751\u6C11"},wolf:{name:"\u72FC\u4EBA"},scapegoat:{name:"\u66FF\u7F6A\u7F8A"}},ht={werewolf:{name:"\u72FC\u4EBA",team:"wolf",line:"\u8A8D\u51FA\u540C\u4F34\uFF0C\u5225\u88AB\u6293\u5230"},hushwolf:{name:"\u5664\u8072\u72FC",team:"wolf",line:"\u8B93\u4E00\u500B\u4EBA\u9589\u5634"},minion:{name:"\u72FC\u4FE1\u5F92",team:"wolf",line:"\u66FF\u72FC\u4EBA\u64CB\u4E0B\u61F7\u7591"},seer:{name:"\u9810\u8A00\u5BB6",team:"village",line:"\u770B\u7A7F\u4E00\u500B\u4EBA"},thief:{name:"\u76DC\u8CCA",team:"village",line:"\u5077\u8D70\u4E00\u500B\u8EAB\u5206"},trickster:{name:"\u7E54\u5922\u4EBA",team:"village",line:"\u5C0D\u8ABF\u5169\u500B\u4EBA\u7684\u8EAB\u5206"},drunk:{name:"\u5922\u904A\u8005",team:"village",line:"\u63DB\u5230\u4E00\u500B\u672A\u77E5\u8EAB\u5206"},insomniac:{name:"\u5B88\u591C\u4EBA",team:"village",line:"\u5929\u4EAE\u524D\u78BA\u8A8D\u81EA\u5DF1"},twins:{name:"\u96D9\u71C8\u4EBA",team:"village",line:"\u8A8D\u51FA\u4F60\u7684\u5144\u5F1F"},hunter:{name:"\u7375\u4EBA",team:"village",line:"\u51FA\u5C40\u6642\u5E36\u8D70\u4E00\u4EBA"},villager:{name:"\u6751\u6C11",team:"village",line:"\u627E\u51FA\u72FC\u4EBA"},scapegoat:{name:"\u66FF\u7F6A\u7F8A",team:"scapegoat",line:"\u9A19\u5927\u5BB6\u628A\u4F60\u6295\u51FA\u53BB"},bellringer:{name:"\u807D\u9418\u4EBA",team:"village",line:"\u807D\u51FA\u5E7E\u500B\u8EAB\u5206\u88AB\u63DB\u904E"},alchemist:{name:"\u7149\u91D1\u5E2B",team:"village",line:"\u9A57\u5169\u4EBA\u662F\u5426\u540C\u9663\u71DF"},rooster:{name:"\u5831\u66C9\u96DE",team:"village",line:"\u5929\u4EAE\u6642\u63ED\u958B\u4E00\u5F35\u5E95\u724C"},mayor:{name:"\u93AE\u9577",team:"village",line:"\u4F60\u7684\u7968\u7B97\u5169\u7968"}},Kf=Object.keys(ht),yw=6,kg=Object.fromEntries(Kf.map(n=>[n,ht[n].name]));function Tu(n){let e={};for(let t of Kf){let i=typeof n?.[t]=="string"?[...n[t].trim()].slice(0,yw).join(""):"";i&&i!==kg[t]&&(e[t]=i)}return e}function Qf(n){let e=Tu(n);for(let t of Kf)ht[t].name=e[t]??kg[t]}var Vn=[48,46],td=[192,46],Lg=[120,130],Js=[48,88],ba=[192,88],pi=[166,140],ed=[[88,66],[120,66],[152,66]],In=(n,{a:e={},b:t={},me:i={},camp:s="village"}={})=>{n.person("a",...Vn,e),n.person("b",...td,t),n.person("me",...Lg,{c:s,s:1.25,...i})},ji=(n,e,t,i)=>{let s=$t(t,i-.5,i+.45);return s>0&&n.hand(e[0],e[1],{o:s,press:$t(t,i-.15,i+.2,.12)}),Ye(t,i,i+.15)},Eu=(n,e,t,i)=>[Kr(n,e,t,i),Kr(e,n,t,i)],nd=4,bw={werewolf:{dur:3,poster:1.7,draw(n,e){let t=Ye(e,.5,1);In(n,{camp:"wolf",a:{c:t>.5?"wolf":"person"},b:{eyes:"closed"}}),n.link("l",[98,104],[66,68],{k:t,c:"wolf",dash:"1 9"}),n.icon("wa","werewolf",Vn[0],Vn[1]+46,{size:32,c:"wolf",o:t}),n.icon("wm","werewolf",pi[0],136,{size:32,c:"wolf"})}},hushwolf:{dur:3.4,poster:2.1,draw(n,e){In(n,{camp:"wolf"});let t=ji(n,Vn,e,.9);n.ring("r",...Vn,{r:34,o:$t(e,.9,1.5)}),n.icon("talk","chat",92,34,{size:34,o:1-t}),n.icon("hush","hushwolf",92,34,{size:38,c:"wolf",o:t}),n.icon("talkb","chat",148,34,{size:34}),n.ring("time",92,34,{r:26,k:1-Ye(e,1.4,3.3),c:"wolf",o:t,w:3})}},minion:{dur:3,poster:1.7,draw(n,e){let t=Ye(e,.5,1.1);In(n,{camp:"wolf",a:{c:t>.5?"wolf":"person",eyes:"closed"},b:{eyes:"closed"}}),n.link("l",[98,104],[66,68],{k:t,c:"accent",head:!0}),n.icon("wa","werewolf",Vn[0],Vn[1]+46,{size:32,c:"wolf",o:t}),n.icon("eye","eye",pi[0],130,{size:30,c:"accent"})}},seer:{dur:3.2,poster:2,draw(n,e){In(n),n.card("cb",...ba);let t=Ye(e,1.05,1.5)*(1-Ye(e,2.7,3.1));n.card("ca",...Js,{face:"werewolf",c:"wolf",flip:t,s:1+.35*t,glow:$t(e,.9,2.8)}),n.link("l",[104,104],[70,92],{k:Ye(e,.95,1.2),o:$t(e,.95,2.8),dash:"1 9"}),n.icon("eye","seer",pi[0],130,{size:32,c:"accent"}),ji(n,Js,e,.9)}},thief:{dur:4,poster:1.5,draw(n,e){In(n),n.card("cb",...ba);let t=Ye(e,1.1,1.9),[i,s]=Eu(Js,pi,t,24),r=Ye(e,2.2,2.6)*(1-Ye(e,3.6,3.9));n.card("cm",...s),n.card("ca",...i,{face:"werewolf",c:"wolf",flip:r,s:1+.3*r,glow:$t(e,.9,3.7)}),ji(n,Js,e,.9)}},trickster:{dur:3.6,poster:2.05,draw(n,e){In(n);let t=Ye(e,1.7,2.5),[i,s]=Eu(Js,ba,t,12);n.card("ca",...i,{glow:$t(e,.7,2.9)}),n.card("cb",...s,{glow:$t(e,1.4,2.9)}),n.icon("sw","trickster",pi[0]+4,134,{size:32,c:"accent"}),ji(n,Js,e,.7),ji(n,ba,e,1.4)}},drunk:{dur:3.6,poster:2.4,draw(n,e){n.person("me",...Lg,{c:"village",s:1.25,eyes:e>2?"closed":"open"});let t=[[80,52],[120,52],[160,52]],i=Ye(e,1.1,1.9),[s,r]=Eu(t[1],pi,i,24);n.card("p0",...t[0]),n.card("p2",...t[2]),n.card("cm",...r),n.card("p1",...s,{glow:$t(e,.9,3.3)}),n.text("q","?",pi[0]+32,pi[1]-6,{size:36,c:"accent",o:$t(e,2,3.5)}),ji(n,t[1],e,.9)}},insomniac:{dur:3.6,poster:2.4,draw(n,e){let t=Ye(e,.2,1.6);n.icon("moon","calm",40+80*t,66-40*Math.sin(t*1.6),{size:30,o:1-Ye(e,1.4,1.7)}),n.icon("sun","sun",120,30,{size:38,c:"accent",o:Ye(e,1.5,1.8)}),n.person("me",92,120,{c:"village",s:1.4});let i=Ye(e,1.9,2.3)*(1-Ye(e,3.2,3.5));n.card("cm",152,122,{face:"insomniac",flip:i,s:1.35,glow:i}),n.link("l",[112,104],[128,110],{k:i,dash:"1 8"})}},twins:{dur:3,poster:1.7,draw(n,e){let t=Ye(e,.5,1);In(n,{b:{eyes:"closed"},a:{c:t>.5?"village":"person"}}),n.link("l",[98,104],[66,68],{k:t,dash:"1 9"}),n.icon("wa","twins",Vn[0],Vn[1]+46,{size:32,c:"accent",o:t}),n.icon("wm","twins",pi[0],136,{size:32,c:"accent"})}},hunter:{dur:3.6,poster:1.75,draw(n,e){let t=Ye(e,1,1.4),i=Ye(e,2.1,2.5);In(n,{a:{fall:i},me:{fall:t}}),n.link("v",[174,70],[142,104],{k:Ye(e,.3,.8),o:$t(e,.3,1.3),c:"ink",head:!0});let s=Ye(e,1.5,2.1);n.link("aim",[100,100],[66,66],{k:1,o:$t(e,1.2,2.2),c:"accent",dash:"1 8"}),n.icon("arrow","hunter",100-40*s,100-42*s,{size:34,c:"accent",o:$t(e,1.2,2.3),rot:-90})}},villager:{dur:3.2,poster:1.9,draw(n,e){In(n);let t=ji(n,Vn,e,.9);n.ring("r",...Vn,{r:34,k:Ye(e,.9,1.4),o:$t(e,.9,3)}),n.icon("w","werewolf",94,34,{size:34,c:"wolf",o:t}),n.text("q","?",120,34,{size:30,c:"accent",o:t})}},scapegoat:{dur:3.4,poster:2.3,draw(n,e){let t=Ye(e,1.1,1.5),i=Ye(e,.4,.9),s=$t(e,.4,1.5);In(n,{camp:"scapegoat",me:{fall:t}}),n.link("v1",[66,68],[98,104],{k:i,o:s,c:"ink",head:!0}),n.link("v2",[174,68],[142,104],{k:i,o:s,c:"ink",head:!0});let r=Ye(e,1.6,1.9);n.icon("star","star",120,78-6*r,{size:46*(.5+r/2),c:"accent",o:r})}},bellringer:{dur:3.8,poster:2.7,draw(n,e){let t=Ye(e,.4,1.2),[i,s]=Eu(Js,ba,t,12),r=Ye(e,1.7,2);In(n,{me:{eyes:e<1.4?"closed":"open"}}),n.card("ca",...i,{glow:r}),n.card("cb",...s,{glow:r}),n.icon("bell","bellringer",120,34,{size:36,c:"accent",rot:$t(e,1.3,2.6)*Math.sin(e*16)*18}),n.text("n","2",168,134,{size:40,c:"accent",o:r})}},alchemist:{dur:5,poster:1.95,draw(n,e){let t=e>=2.5,i=e%2.5,s=Ye(i,1.45,1.7)*(1-Ye(i,2.3,2.5));In(n),n.ring("ra",...Vn,{r:34,o:$t(i,.6,2.4)}),n.ring("rb",...td,{r:34,o:$t(i,1.2,2.4)}),n.link("l",[84,46],[156,46],{k:Ye(i,1.2,1.5),o:$t(i,1.2,2.4),dash:"1 9"}),n.icon("fl","alchemist",pi[0]+4,132,{size:36,c:t?"wolf":"village"}),n.icon("ok","check",120,78,{size:30,c:"village",o:t?0:s}),n.icon("no","close",120,78,{size:28,c:"wolf",o:t?s:0}),ji(n,Vn,i,.6),ji(n,td,i,1.2)}},rooster:{dur:3.4,poster:2,draw(n,e){let t=Ye(e,.3,.9),i=Ye(e,1.1,1.5)*(1-Ye(e,3,3.3));In(n,{a:{eyes:t>.5?"open":"closed"},b:{eyes:t>.5?"open":"closed"}}),n.icon("sun","sun",120,34-14*t,{size:28,c:"accent",o:t}),n.card("p0",...ed[0]),n.card("p2",...ed[2]),n.card("p1",...ed[1],{face:"werewolf",c:"wolf",flip:i,s:1+.3*i,glow:i}),n.icon("ro","rooster",pi[0]+4,130,{size:36,c:"accent"})}},mayor:{dur:3.2,poster:1.9,draw(n,e){In(n),n.link("b",[160,46],[86,46],{k:Ye(e,.4,.8),c:"ink",head:!0}),n.link("m1",[92,112],[56,74],{k:Ye(e,1,1.4),head:!0}),n.link("m2",[106,98],[72,62],{k:Ye(e,1.15,1.55),head:!0}),n.icon("hat","mayor",120,92,{size:34,c:"accent"}),n.text("n","\xD72",176,132,{size:32,c:"accent",o:ya(Ye(e,1.3,1.6))})}}},Mw=()=>globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function id(n,{autoplay:e=!0,discreet:t=!0}={}){let i=bw[n],s=ht[n];if(!i)throw new Error(`\u6C92\u6709\u9019\u500B\u89D2\u8272\u7684\u52D5\u756B\uFF1A${n}`);let r=document.createElement("div");r.className=t?"ev-demo discreet":"ev-demo",r.setAttribute("role","img"),r.setAttribute("aria-label",`${s.name}\uFF0C${wu[s.team].name}\u9663\u71DF\uFF1A${s.line}`),r.innerHTML='<svg viewBox="0 0 240 180" aria-hidden="true"></svg>';let o=Su(r.firstElementChild),a=0,c=0,l=0,u=i.dur/nd,h=g=>{l=g,i.draw(o,g*u)},f=g=>{h((l+Math.min(.1,(g-c)/1e3))%nd),c=g,a=requestAnimationFrame(f)},d=()=>{cancelAnimationFrame(a),a=0},p=()=>{!a&&!Mw()&&(c=performance.now(),a=requestAnimationFrame(f))},x=e&&globalThis.IntersectionObserver?new IntersectionObserver(([g])=>g.isIntersecting?p():d()):null;return x?.observe(r),h(i.poster/u),{el:r,play:p,pause:d,seek:h,destroy(){d(),x?.disconnect(),r.remove()}}}var Sw='<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/><circle class="fill" cx="50" cy="50" r="46" pathLength="100"/></svg>',ww=28,Tw=1e3,Dg={peace:["peace","\u4ECA\u5929\u4E0D\u6295\u4EFB\u4F55\u4EBA"]};function Ma({layer:n,anchorOf:e,onCommit:t,onChange:i=()=>{}}){let s=document.createElement("div");s.className="ev-layer",n.append(s);let r=new Map,o=[],a=null,c=0,l=0,u=null,h=()=>{for(let[E,M]of r)M.setAttribute("aria-pressed",String(o.includes(E)));i([...o])},f=E=>{let M=document.createElement("i");M.className="spark",M.addEventListener("animationend",()=>M.remove()),E.append(M)},d=E=>{E.classList.remove("shake"),E.offsetWidth,E.classList.add("shake")},p=E=>{if(a&&(f(r.get(E)),!a.done)){if(a.decoys.has(E)){d(r.get(E));return}if(a.live){if(o[0]===E)return;o=[E],h(),t([E]);return}o.includes(E)?o=o.filter(M=>M!==E):o.length<a.count?o.push(E):o=[...o.slice(0,-1),E],l=o.length===a.count?performance.now():0,h()}},x=E=>{a.done=!0,l=0,t(E)},g=E=>{c=requestAnimationFrame(g);let M=a.done||a.live?1:l?Math.max(0,Math.min(1,(E-l)/Tw)):0;for(let[m,v]of r){if(v.classList.contains("ev-btn"))continue;let T=e(m);if(v.hidden=!T,T){let w=Math.max(ww,T.r);v.style.width=v.style.height=`${w*2}px`,v.style.transform=`translate(${T.x-w}px, ${T.y-w}px)`}v.querySelector(".fill").style.strokeDashoffset=o.includes(m)?100-100*M:100}l&&M>=1&&x([...o])},_=(E,M,m)=>{let v=document.createElement("button");return v.type="button",v.className="ev-btn",v.innerHTML=Di(E),v.setAttribute("aria-label",M),v.addEventListener("click",m),v};function y(){cancelAnimationFrame(c);let E=o.length;c=l=0,a=u=null,o=[],r=new Map,s.replaceChildren(),E&&i([])}function b({targets:E,count:M=1,canSkip:m=!1,live:v=!1,done:T=!1,selected:w=[],decoys:R=[],labelOf:L=String}){y(),a={count:M,live:v,done:T,decoys:new Set(R.filter(k=>!E.includes(k)))},o=[...w];let I=document.createElement("div");I.className="ev-dock";for(let k of[...E,...a.decoys].sort()){let U;Dg[k]?(U=_(...Dg[k],()=>p(k)),I.append(U)):(U=document.createElement("button"),U.type="button",U.className="ev-target",U.innerHTML=Sw,U.setAttribute("aria-label",L(k)),a.decoys.has(k)&&U.setAttribute("aria-disabled","true"),U.addEventListener("click",()=>p(k)),s.append(U)),U.dataset.target=k,r.set(k,U)}if(m){let k=_("sleep","\u8DF3\u904E",()=>{a.done||(o=[],h(),k.setAttribute("aria-pressed","true"),x([]))});I.append(k)}I.childElementCount&&s.append(I),h(),c=requestAnimationFrame(g)}function S({prompt:E,turn:M,live:m=!1,labelOf:v,selected:T,decoys:w=[]}){if(!E){a&&y();return}let R=`${M}|${E.targets.join()}|${w.join()}`;if(R===u){E.done&&!m&&(a.done=!0,l=0);return}b({targets:E.targets,count:E.max,canSkip:E.canSkip,done:!!E.done&&!m,live:m,labelOf:v,selected:T,decoys:w}),u=R}return{show:b,update:S,hide:y,destroy(){y(),s.remove()},get active(){return!!a&&!a.done}}}var Ew='<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/></svg>';function Sa({layer:n,anchorOf:e,onOpen:t=()=>{},onClose:i=()=>{}}){let s=document.createElement("button");s.type="button",s.className="ev-target hold",s.innerHTML=Ew,s.hidden=!0,n.append(s);let r=null,o=0,a=0,c=()=>{!a&&r!=null&&(a=performance.now(),s.setAttribute("aria-pressed","true"),t(r))},l=()=>{if(a){let p=performance.now()-a;a=0,s.setAttribute("aria-pressed","false"),i(p)}},u=()=>{o=requestAnimationFrame(u);let p=e(r);s.hidden=!p,p&&(s.style.width=s.style.height=`${p.r*2}px`,s.style.transform=`translate(${p.x-p.r}px, ${p.y-p.r}px)`)},h=p=>p.key===" "||p.key==="Enter",f=()=>{document.hidden&&l()};s.addEventListener("pointerdown",p=>{s.setPointerCapture(p.pointerId),c()});for(let p of["pointerup","pointercancel","lostpointercapture","blur"])s.addEventListener(p,l);s.addEventListener("keydown",p=>{h(p)&&(p.preventDefault(),c())}),s.addEventListener("keyup",p=>{h(p)&&l()}),s.addEventListener("contextmenu",p=>p.preventDefault()),document.addEventListener("visibilitychange",f),window.addEventListener("blur",l);let d=()=>{l(),cancelAnimationFrame(o),o=0,r=null,s.hidden=!0};return{show(p,x="\u6309\u4F4F\u770B"){r!==p&&(d(),r=p,s.setAttribute("aria-label",x),o=requestAnimationFrame(u))},hide:d,destroy(){d(),document.removeEventListener("visibilitychange",f),window.removeEventListener("blur",l),s.remove()}}}var Ng="eclipse-village.learned";function wa({layer:n,anchorOf:e,idleMs:t=6e3,storage:i=Aw()}){let s=new Set;try{s=new Set(JSON.parse(i.getItem(Ng))||[])}catch{}let r=document.createElement("div");r.innerHTML=Di("tap"),r.hidden=!0,n.append(r);let o=null,a=0,c=0,l=()=>{try{i.setItem(Ng,JSON.stringify([...s]))}catch{}},u=()=>{if(o.at instanceof Element){let _=o.at.getBoundingClientRect(),y=n.getBoundingClientRect();return o.at.isConnected?{x:_.left-y.left+_.width/2,y:_.top-y.top+_.height/2}:null}let g=[o.at].flat();return e(g[Math.floor(performance.now()/1300)%g.length])},h=()=>{a=requestAnimationFrame(h);let g=u();r.hidden=!g,g&&(r.style.transform=`translate(${g.x-28}px, ${g.y-5}px)`)},f=()=>{r.className=`ev-hand ${o.gesture}`,a||(a=requestAnimationFrame(h))},d=()=>{cancelAnimationFrame(a),a=0,r.hidden=!0},p=()=>{clearTimeout(c),o&&(c=setTimeout(f,s.has(o.key)?t:350))},x={hint(g,_,y="tap"){o&&o.key===g&&String(o.at)===String(_)||(d(),o={key:g,at:_,gesture:y},p())},done(g){s.add(g),l(),o?.key===g&&x.clear()},nudge(){o&&(d(),clearTimeout(c),c=setTimeout(f,t))},clear(){clearTimeout(c),d(),o=null},knows:g=>s.has(g),reset(){s.clear(),l()},destroy(){x.clear(),r.remove()}};return x}function Aw(){try{return globalThis.localStorage??Og()}catch{return Og()}}function Og(){let n={};return{getItem:e=>n[e]??null,setItem:(e,t)=>{n[e]=t}}}var Cw=()=>({getItem:()=>null,setItem(){}});function sd({mount:n,onDone:e=()=>{}}){let t=document.createElement("div");t.className="ev-practice",t.innerHTML=`<svg class="stage" aria-hidden="true"></svg><div class="ev-dots" aria-hidden="true">${"<i></i>".repeat(4)}</div>
    <button type="button" class="ev-btn ev-close" aria-label="\u8DF3\u904E\u6559\u5B78">${Di("close")}</button><div class="ev-layer"></div><div class="ev-layer" aria-live="polite" style="opacity:0"></div>`,n.append(t);let i=t.querySelector("svg.stage"),s=[...t.querySelectorAll(".ev-dots i")],[r,o]=t.querySelectorAll(".ev-layer"),a=Su(i),c=matchMedia("(prefers-reduced-motion: reduce)").matches,l=!1,u=0,h=0,f=0,d=1,p={mode:"card",mine:0,met:0,day:0,seen:null,wolf:null,xray:0,swap:0,fallen:null,fall:0,show:0,win:0,lift:0},x={a:()=>[h*.5-g(),f*.36],b:()=>[h*.5+g(),f*.36],me:()=>[h*.5,f*.72]},g=()=>Math.min(h*.27,190),_=$=>{let[ee,he]=x[$]();return[ee,he+58*d]},y=$=>{if($==="card")return{x:h/2,y:f*.46,r:100*d};if($==="seen"){let[Te,G]=_(p.seen);return{x:Te,y:G,r:44*d}}let[ee,he]=x[$]();return{x:ee,y:he-2*d,r:58*d}},b=null,S=Ma({layer:r,anchorOf:y,onCommit:$=>m?.($[0]),onChange:()=>b?.nudge()});b=wa({layer:r,anchorOf:y,storage:Cw(),idleMs:3500});let E=null,M=Sa({layer:r,anchorOf:y,onOpen:()=>E?.(!0),onClose:$=>E?.(!1,$)}),m=null;function v($){u=requestAnimationFrame(v),h=t.clientWidth,f=t.clientHeight,d=Math.min(1.7,Math.max(.85,Math.min(h/390,f/620)*1.15)),i.setAttribute("viewBox",`0 0 ${h} ${f}`);let ee=c?0:Math.sin($/700)*2;a.icon("moon","calm",h*.5,di(Math.max(56,f*.14),-60,p.day),{size:58*d,c:"accent"}),a.icon("sun","sun",h*.5,di(f+60,Math.max(56,f*.14),p.day),{size:66*d,c:"accent",o:p.day});for(let He of["a","b"]){let[st,Ue]=x[He](),nt=p.wolf===He,ft=nt&&p.show>.5;a.person(He,st,Ue+ee*(He==="a"?1:-1),{s:1.55*d,o:p.met,c:ft?"wolf":"person",fall:p.fallen===He?p.fall:0,eyes:p.day>.5?"open":"closed"})}let he=p.seen||"a",Te=he==="a"?"b":"a",G=Kr(_(he),_(Te),p.swap,40*d),me=Kr(_(Te),_(he),p.swap,40*d);a.card("c1",G[0],G[1]-p.lift*78*d,{face:"werewolf",c:"wolf",flip:Math.max(p.xray,p.show),s:(1.35+p.lift*1.1)*d,o:p.met,glow:p.swap>0&&p.swap<1?1:0}),a.card("c2",...me,{face:"villager",c:"village",flip:p.show,s:1.35*d,o:p.met});let[re,Pe]=x.me();a.person("me",re,Pe,{s:1.9*d,c:"village",o:p.met});let ge=p.met;a.card("mine",di(h/2,re+62*d,ge),di(f*.46-p.mine*64*d,Pe+16*d,ge),{face:"seer",flip:p.mine,s:di(4.6,1.45,ge)*d}),a.icon("star","star",h/2,f*.53,{size:120*d*(.4+.6*p.win),c:"accent",o:p.win})}let T=()=>{if(l)throw Ug},w=$=>new Promise(ee=>setTimeout(ee,$)).then(T),R=($,ee,he=500)=>new Promise(Te=>{let G=p[$],me=performance.now(),re=c?1:he,Pe=()=>{if(l)return Te();let ge=Math.min(1,(performance.now()-me)/re);p[$]=di(G,ee,Ye(ge,0,1)),ge<1?requestAnimationFrame(Pe):Te()};Pe()}).then(T),L=$=>{o.textContent=$},I=$=>s.forEach((ee,he)=>ee.classList.toggle("on",he<=$)),k=async($,ee,he=!1)=>{let Te=new Promise(me=>{m=me});S.show({targets:["a","b"],live:he,labelOf:me=>me==="a"?"\u5DE6\u908A\u7684\u4EBA":"\u53F3\u908A\u7684\u4EBA"}),b.hint($,ee);let G=await Te;return T(),S.hide(),b.done($),G},U=($,ee,he)=>new Promise(Te=>{let G=0,me=()=>{l||(p[$]+=Math.sign(G-p[$])*Math.min(Math.abs(G-p[$]),c?1:.07),$==="xray"&&(p.lift=p.xray),p[$]!==G&&requestAnimationFrame(me))};E=(re,Pe)=>{G=re?1:0,requestAnimationFrame(me),re?b.clear():Pe>500?(M.hide(),E=null,setTimeout(Te,350)):b.hint(`hold-${$}`,ee,"hold")},M.show(ee,he),b.hint(`hold-${$}`,ee,"hold")}).then(T),Y=($,ee,he="")=>new Promise(Te=>{let G=document.createElement("button");G.type="button",G.className=`ev-btn primary ${he}`,G.innerHTML=Di($),G.setAttribute("aria-label",ee),G.style.cssText="position:absolute;left:50%;translate:-50% 0;bottom:max(28px,env(safe-area-inset-bottom))",r.prepend(G),b.hint($,G),G.addEventListener("click",()=>{b.clear(),G.remove(),Te()},{once:!0})}).then(T);async function N(){I(0),L("\u6309\u4F4F\u724C\uFF0C\u770B\u4F60\u7684\u8EAB\u5206"),await U("mine","card","\u6309\u4F4F\u770B\u4F60\u7684\u724C"),L("\u4F60\u53EF\u4EE5\u770B\u7A7F\u4E00\u500B\u4EBA"),await R("met",1,700),I(1),L("\u591C\u665A\uFF0C\u9EDE\u4E00\u500B\u4EBA"),p.seen=p.wolf=await k("pick",["a","b"]),L("\u6309\u4F4F\u770B\u4ED6\u7684\u724C"),await U("xray","seen","\u6309\u4F4F\u770B\u4ED6\u7684\u724C"),L("\u4ED6\u62FF\u8457\u72FC\u4EBA\u724C"),I(2),await R("xray",1,350),await w(300),L("\u6709\u4EBA\u628A\u5169\u5F35\u724C\u5C0D\u8ABF\u4E86\uFF0C\u73FE\u5728\u72FC\u4EBA\u662F\u53E6\u4E00\u500B\u4EBA"),await Z(),await w(600),await R("xray",0,350),I(3),t.classList.add("day"),await R("day",1,900);for(let $=!0;;$=!1){L("\u6295\u7968\uFF0C\u9EDE\u51FA\u73FE\u5728\u7684\u72FC\u4EBA");let ee=await k("vote",$?["a","b"]:p.wolf,!0);if(p.fallen=ee,await R("fall",1,450),await R("show",1,450),await w(700),ee===p.wolf)break;L("\u4ED6\u5DF2\u7D93\u4E0D\u662F\u72FC\u4EBA\u4E86\uFF0C\u518D\u770B\u4E00\u6B21\u5C0D\u8ABF"),await w(700),p.fallen=null,p.fall=0,await R("show",0,300),p.wolf=p.seen,p.swap=0,await R("xray",1,300),await w(400),await Z(),await w(400),await R("xray",0,300)}L("\u72FC\u4EBA\u51FA\u5C40\uFF0C\u6751\u6C11\u7372\u52DD"),await R("win",1,500),await Y("play","\u958B\u59CB\u904A\u6232"),H(!0)}async function Z(){await R("swap",1,1300),p.wolf=p.seen==="a"?"b":"a"}function H($){l||(l=!0,cancelAnimationFrame(u),S.destroy(),M.destroy(),b.destroy(),t.remove(),e({finished:$}))}return t.querySelector(".ev-close").addEventListener("click",()=>H(!1)),u=requestAnimationFrame($=>{v($),N().catch(ee=>{if(ee!==Ug)throw ee})}),{close:()=>H(!1)}}var Ug=Symbol("stop");var $g,Gn,Fg,rd=Object.is,Au=0,Xg=[],Cu=[],nn=gt,Bg=nn.__r,zg=nn.diffed,Hg=nn.__c,Vg=nn.unmount;function Ru(n){var e=$g++;nn.__h&&nn.__h(Gn,e,Au||n),Au=0;var t=Gn.__H||(Gn.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function mn(n){return Au=1,Rw(Yg,n)}function Rw(n,e,t){var i,s=Ru(2);return s.t=n,s.__c||(s.__=[t?t(e):Yg(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);rd(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=Gn,Gn.__f||(Gn.__f=!0,Gn.shouldComponentUpdate=(i=Gn.shouldComponentUpdate,function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,u=this.props!=r;if(c.__.some(function(f){f.__N&&(l=!0,rd(f.__[0],f.__N[0])||(u=!0))}),i){var h=i.call(this,r,o,a);return l?h||u:h}return!l||u}))),s.__}function Kn(n,e){var t=Ru(3);!nn.__s&&cd(t.__H,e)&&(t.__P=!0,t.__=n,t.u=e,Gn.__H.__h.push(t))}function ad(n,e){var t=Ru(4);!nn.__s&&cd(t.__H,e)&&(t.__P=!1,t.__=n,t.u=e,Gn.__h.push(t))}function Ks(n){return Au=5,Pu(function(){return{current:n}},[])}function Pu(n,e){var t=Ru(7);return cd(t.__H,e)&&(t.__=n(),t.__H=e),t.__}function qg(n){for(var e,t=[],i=function(){try{Ta(e)}catch(s){n?nn.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=Cu.shift();)i();Cu=t}function Pw(){var n;do for(qg(1);n=Xg.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Ta),e.__h.some(od),e.__h=[]}catch(t){e.__h=[],nn.__e(t,n.__v)}}while(Cu.length)}nn.__k=qg,nn.__r=function(n){Bg&&Bg(n);var e=n.__c,t=e.__H;t&&(Gn==e?e.__h=[]:(t.__h.some(Ta),t.__h.some(od)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),Gn=e,$g=0},nn.diffed=function(n){zg&&zg(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&Wg(Xg.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),Gn=null},nn.__c=function(n,e){e.some(function(t){try{t.__h.some(Ta),t.__h=t.__h.filter(function(i){return!i.__||od(i)})}catch(i){t.__h=[function(){throw i}]}}),Hg&&Hg(n,e)},nn.unmount=function(n){Vg&&Vg(n);var e,t,i=n.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=n.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,Wg(Cu.push(s))}else Ta(s)}catch(r){e=r}}),i.__H=void 0,e&&nn.__e(e,i.__v))};var Gg=typeof requestAnimationFrame=="function";function Iw(n){var e=function(){clearTimeout(t),Gg&&cancelAnimationFrame(i),setTimeout(n)},t=setTimeout(e,35),i=Gg&&requestAnimationFrame(e)}function Wg(n){n!=1&&Fg==nn.requestAnimationFrame||((Fg=nn.requestAnimationFrame)||Iw)(Pw)}function Ta(n){var e=n.__c;typeof e=="function"&&(n.__c=void 0,e())}function od(n){n.__c=n.__()}function cd(n,e){return!n||n.length!=e.length||e.some(function(t,i){return!rd(t,n[i])})}function Yg(n,e){return typeof e=="function"?e(n):e}var jg=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var o=e[r++],a=e[r]?(e[0]|=o?1:2,t[e[r++]]):e[++r];o===3?i[0]=a:o===4?i[1]=Object.assign(i[1]||{},a):o===5?(i[1]=i[1]||{})[e[++r]]=a:o===6?i[1][e[++r]]+=a+"":o?(s=n.apply(a,jg(n,a,t,["",null])),i.push(s),a[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(a)}return i},Zg=new Map;function Jg(n){var e=Zg.get(this);return e||(e=new Map,Zg.set(this,e)),(e=jg(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,o="",a="",c=[0],l=function(f){r===1&&(f||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,f,o):r===3&&(f||o)?(c.push(3,f,o),r=2):r===2&&o==="..."&&f?c.push(4,f,0):r===2&&o&&!f?c.push(5,0,!0,o):r>=5&&((o||!f&&r===5)&&(c.push(r,0,o,s),r=6),f&&(c.push(r,f,0,s),r=6)),o=""},u=0;u<t.length;u++){u&&(r===1&&l(),l(u));for(var h=0;h<t[u].length;h++)i=t[u][h],r===1?i==="<"?(l(),c=[c],r=3):o+=i:r===4?o==="--"&&i===">"?(r=1,o=""):o=i+o[0]:a?i===a?a="":o+=i:i==='"'||i==="'"?a=i:i===">"?(l(),r=1):r&&(i==="="?(r=5,s=o,o=""):i==="/"&&(r<5||t[u][h+1]===">")?(l(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(l(),r=2):o+=i),r===3&&o==="!--"&&(r=4,c=c[0])}return l(),c})(n)),e),arguments,[])).length>1?e:e[0]}var se=Jg.bind(Qp),Kg={voice:'<path d="M12 27v10M22 18v28M32 11v42M42 20v24M52 27v10" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/>',bot:'<rect x="14" y="22" width="36" height="28" rx="12" fill="currentColor"/><path d="M32 22v-9" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="11" r="5" fill="currentColor"/><circle cx="25" cy="35" r="4.5" fill="var(--ev-cut)"/><circle cx="39" cy="35" r="4.5" fill="var(--ev-cut)"/>',camera:'<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/>',cameraOff:'<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/><path d="M12 10l42 45" stroke="var(--ev-cut)" stroke-width="11" stroke-linecap="round"/><path d="M12 10l42 45" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',flip:'<path d="M14 30a18 18 0 0 1 32-9m4-9v11H39M50 34a18 18 0 0 1-32 9m-4 9V41h11" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',plus:'<path d="M32 14v36M14 32h36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',fire:'<path d="M33 6c3 11 17 16 17 32a18 18 0 0 1-36 0c0-8 5-12 7-19 4 2 6 5 7 9 5-6 6-14 5-22z" fill="currentColor"/><path d="M32 53a9 9 0 0 1-9-9c0-6 6-8 8-14 5 4 10 8 10 14a9 9 0 0 1-9 9z" fill="var(--ev-cut)"/>',house:'<path d="M7 32L29 11c2-2 4-2 6 0l22 21c2 2 1 5-2 5h-4v13c0 3-2 5-5 5H18c-3 0-5-2-5-5V37H9c-3 0-4-3-2-5z" fill="currentColor"/><path d="M26 55V43a6 6 0 0 1 12 0v12z" fill="var(--ev-cut)"/>',door:'<path d="M15 55V26a17 17 0 0 1 34 0v29z" fill="currentColor"/><circle cx="41" cy="37" r="3.5" fill="var(--ev-cut)"/><path d="M24 32h8m-3-6l6 6-6 6" stroke="var(--ev-cut)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',send:'<path d="M10 30L52 11c2-1 4 1 3 3L39 54c-1 3-4 3-5 0l-6-15-17-5c-3-1-3-3-1-4z" fill="currentColor"/>',table:'<ellipse cx="32" cy="35" rx="15" ry="9" fill="currentColor"/><circle cx="32" cy="14" r="6.5" fill="currentColor"/><circle cx="10" cy="29" r="6.5" fill="currentColor"/><circle cx="54" cy="29" r="6.5" fill="currentColor"/><circle cx="19" cy="52" r="6.5" fill="currentColor"/><circle cx="45" cy="52" r="6.5" fill="currentColor"/>',apart:'<circle cx="13" cy="24" r="8" fill="currentColor"/><circle cx="51" cy="24" r="8" fill="currentColor"/><path d="M3 50c0-9 4-14 10-14s10 5 10 14zM41 50c0-9 4-14 10-14s10 5 10 14z" fill="currentColor"/><path d="M27 23c3-4 7-4 10 0M25 15c4-6 10-6 14 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',gear:'<path d="M32 9v46M12 20.500l40 23M52 20.500l-40 23" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><circle cx="32" cy="32" r="16" fill="currentColor"/><circle cx="32" cy="32" r="7" fill="var(--ev-cut)"/>',point:'<path d="M22 57V34l-5-6c-3-4 2-8 5-5l5 5V11c0-6 8-6 8 0v15l12 4c4 1 6 4 5 8l-3 13c-1 4-3 6-7 6z" fill="currentColor"/>',dice:'<rect x="11" y="11" width="42" height="42" rx="12" fill="currentColor"/><circle cx="23" cy="23" r="4.500" fill="var(--ev-cut)"/><circle cx="41" cy="41" r="4.500" fill="var(--ev-cut)"/><circle cx="32" cy="32" r="4.500" fill="var(--ev-cut)"/>',swap:'<path d="M12 23h36m-9-10l10 10-10 10M52 43H16m9-10L15 43l10 10" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'},kw=n=>Kg[n]?`<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">${Kg[n]}</svg>`:Di(n)||"",pt=({name:n})=>se`<i class="ic" aria-hidden="true" dangerouslySetInnerHTML=${{__html:kw(n)}} />`;function Ct({name:n,label:e,show:t,size:i="",on:s,class:r="",guide:o,...a}){return se`<button type="button" class=${`rb ${i} ${s?"on":""} ${r}`} aria-label=${e} aria-pressed=${s===void 0?void 0:String(!!s)} data-guide=${o} ...${a}>
    <span class="rb-face"><${pt} name=${n} /></span>${t&&se`<span class="rb-label">${e}</span>`}
  </button>`}function Ni({role:n,full:e=!1,class:t=""}){let[i,s]=mn({});if(!n)return se`<span class=${`face unknown ${t}`}>?</span>`;let r=e?_a.roleImage(n):_a.roleFace(n);return se`<span class=${`face ${e?"full":""} ${t}`} title=${ht[n]?.name}>
    ${i[r]?se`<${pt} name=${n} />`:se`<img src=${r} alt=${ht[n]?.name??""} draggable="false" onError=${()=>s(o=>({...o,[r]:!0}))} />`}
  </span>`}var Qr=function(n,e){let s=n,r=Ea[e],o=null,a=0,c=null,l=[],u={},h=function(m,v){a=s*4+17,o=(function(T){let w=new Array(T);for(let R=0;R<T;R+=1){w[R]=new Array(T);for(let L=0;L<T;L+=1)w[R][L]=null}return w})(a),f(0,0),f(a-7,0),f(0,a-7),x(),p(),_(m,v),s>=7&&g(m),c==null&&(c=S(s,r,l)),y(c,v)},f=function(m,v){for(let T=-1;T<=7;T+=1)if(!(m+T<=-1||a<=m+T))for(let w=-1;w<=7;w+=1)v+w<=-1||a<=v+w||(0<=T&&T<=6&&(w==0||w==6)||0<=w&&w<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=w&&w<=4?o[m+T][v+w]=!0:o[m+T][v+w]=!1)},d=function(){let m=0,v=0;for(let T=0;T<8;T+=1){h(!0,T);let w=vs.getLostPoint(u);(T==0||m>w)&&(m=w,v=T)}return v},p=function(){for(let m=8;m<a-8;m+=1)o[m][6]==null&&(o[m][6]=m%2==0);for(let m=8;m<a-8;m+=1)o[6][m]==null&&(o[6][m]=m%2==0)},x=function(){let m=vs.getPatternPosition(s);for(let v=0;v<m.length;v+=1)for(let T=0;T<m.length;T+=1){let w=m[v],R=m[T];if(o[w][R]==null)for(let L=-2;L<=2;L+=1)for(let I=-2;I<=2;I+=1)L==-2||L==2||I==-2||I==2||L==0&&I==0?o[w+L][R+I]=!0:o[w+L][R+I]=!1}},g=function(m){let v=vs.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let w=!m&&(v>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=w}for(let T=0;T<18;T+=1){let w=!m&&(v>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=w}},_=function(m,v){let T=r<<3|v,w=vs.getBCHTypeInfo(T);for(let R=0;R<15;R+=1){let L=!m&&(w>>R&1)==1;R<6?o[R][8]=L:R<8?o[R+1][8]=L:o[a-15+R][8]=L}for(let R=0;R<15;R+=1){let L=!m&&(w>>R&1)==1;R<8?o[8][a-R-1]=L:R<9?o[8][15-R-1+1]=L:o[8][15-R-1]=L}o[a-8][8]=!m},y=function(m,v){let T=-1,w=a-1,R=7,L=0,I=vs.getMaskFunction(v);for(let k=a-1;k>0;k-=2)for(k==6&&(k-=1);;){for(let U=0;U<2;U+=1)if(o[w][k-U]==null){let Y=!1;L<m.length&&(Y=(m[L]>>>R&1)==1),I(w,k-U)&&(Y=!Y),o[w][k-U]=Y,R-=1,R==-1&&(L+=1,R=7)}if(w+=T,w<0||a<=w){w-=T,T=-T;break}}},b=function(m,v){let T=0,w=0,R=0,L=new Array(v.length),I=new Array(v.length);for(let N=0;N<v.length;N+=1){let Z=v[N].dataCount,H=v[N].totalCount-Z;w=Math.max(w,Z),R=Math.max(R,H),L[N]=new Array(Z);for(let Te=0;Te<L[N].length;Te+=1)L[N][Te]=255&m.getBuffer()[Te+T];T+=Z;let $=vs.getErrorCorrectPolynomial(H),he=Aa(L[N],$.getLength()-1).mod($);I[N]=new Array($.getLength()-1);for(let Te=0;Te<I[N].length;Te+=1){let G=Te+he.getLength()-I[N].length;I[N][Te]=G>=0?he.getAt(G):0}}let k=0;for(let N=0;N<v.length;N+=1)k+=v[N].totalCount;let U=new Array(k),Y=0;for(let N=0;N<w;N+=1)for(let Z=0;Z<v.length;Z+=1)N<L[Z].length&&(U[Y]=L[Z][N],Y+=1);for(let N=0;N<R;N+=1)for(let Z=0;Z<v.length;Z+=1)N<I[Z].length&&(U[Y]=I[Z][N],Y+=1);return U},S=function(m,v,T){let w=Qg.getRSBlocks(m,v),R=e_();for(let I=0;I<T.length;I+=1){let k=T[I];R.put(k.getMode(),4),R.put(k.getLength(),vs.getLengthInBits(k.getMode(),m)),k.write(R)}let L=0;for(let I=0;I<w.length;I+=1)L+=w[I].dataCount;if(R.getLengthInBits()>L*8)throw"code length overflow. ("+R.getLengthInBits()+">"+L*8+")";for(R.getLengthInBits()+4<=L*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=L*8||(R.put(236,8),R.getLengthInBits()>=L*8));)R.put(17,8);return b(R,w)};u.addData=function(m,v){v=v||"Byte";let T=null;switch(v){case"Numeric":T=Lw(m);break;case"Alphanumeric":T=Dw(m);break;case"Byte":T=Nw(m);break;case"Kanji":T=Ow(m);break;default:throw"mode:"+v}l.push(T),c=null},u.isDark=function(m,v){if(m<0||a<=m||v<0||a<=v)throw m+","+v;return o[m][v]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let m=1;for(;m<40;m++){let v=Qg.getRSBlocks(m,r),T=e_();for(let R=0;R<l.length;R++){let L=l[R];T.put(L.getMode(),4),T.put(L.getLength(),vs.getLengthInBits(L.getMode(),m)),L.write(T)}let w=0;for(let R=0;R<v.length;R++)w+=v[R].dataCount;if(T.getLengthInBits()<=w*8)break}s=m}h(!1,d())},u.createTableTag=function(m,v){m=m||2,v=typeof v>"u"?m*4:v;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+v+"px;",T+='">',T+="<tbody>";for(let w=0;w<u.getModuleCount();w+=1){T+="<tr>";for(let R=0;R<u.getModuleCount();R+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+m+"px;",T+=" height: "+m+"px;",T+=" background-color: ",T+=u.isDark(w,R)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},u.createSvgTag=function(m,v,T,w){let R={};typeof arguments[0]=="object"&&(R=arguments[0],m=R.cellSize,v=R.margin,T=R.alt,w=R.title),m=m||2,v=typeof v>"u"?m*4:v,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let L=u.getModuleCount()*m+v*2,I,k,U,Y,N="",Z;for(Z="l"+m+",0 0,"+m+" -"+m+",0 0,-"+m+"z ",N+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',N+=R.scalable?"":' width="'+L+'px" height="'+L+'px"',N+=' viewBox="0 0 '+L+" "+L+'" ',N+=' preserveAspectRatio="xMinYMin meet"',N+=w.text||T.text?' role="img" aria-labelledby="'+E([w.id,T.id].join(" ").trim())+'"':"",N+=">",N+=w.text?'<title id="'+E(w.id)+'">'+E(w.text)+"</title>":"",N+=T.text?'<description id="'+E(T.id)+'">'+E(T.text)+"</description>":"",N+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',N+='<path d="',U=0;U<u.getModuleCount();U+=1)for(Y=U*m+v,I=0;I<u.getModuleCount();I+=1)u.isDark(U,I)&&(k=I*m+v,N+="M"+k+","+Y+Z);return N+='" stroke="transparent" fill="black"/>',N+="</svg>",N},u.createDataURL=function(m,v){m=m||2,v=typeof v>"u"?m*4:v;let T=u.getModuleCount()*m+v*2,w=v,R=T-v;return zw(T,T,function(L,I){if(w<=L&&L<R&&w<=I&&I<R){let k=Math.floor((L-w)/m),U=Math.floor((I-w)/m);return u.isDark(U,k)?0:1}else return 1})},u.createImgTag=function(m,v,T){m=m||2,v=typeof v>"u"?m*4:v;let w=u.getModuleCount()*m+v*2,R="";return R+="<img",R+=' src="',R+=u.createDataURL(m,v),R+='"',R+=' width="',R+=w,R+='"',R+=' height="',R+=w,R+='"',T&&(R+=' alt="',R+=E(T),R+='"'),R+="/>",R};let E=function(m){let v="";for(let T=0;T<m.length;T+=1){let w=m.charAt(T);switch(w){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=w;break}}return v},M=function(m){m=typeof m>"u"?2:m;let T=u.getModuleCount()*1+m*2,w=m,R=T-m,L,I,k,U,Y,N={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(L=0;L<T;L+=2){for(k=Math.floor((L-w)/1),U=Math.floor((L+1-w)/1),I=0;I<T;I+=1)Y="\u2588",w<=I&&I<R&&w<=L&&L<R&&u.isDark(k,Math.floor((I-w)/1))&&(Y=" "),w<=I&&I<R&&w<=L+1&&L+1<R&&u.isDark(U,Math.floor((I-w)/1))?Y+=" ":Y+="\u2588",H+=m<1&&L+1>=R?Z[Y]:N[Y];H+=`
`}return T%2&&m>0?H.substring(0,H.length-T-1)+Array(T+1).join("\u2580"):H.substring(0,H.length-1)};return u.createASCII=function(m,v){if(m=m||1,m<2)return M(v);m-=1,v=typeof v>"u"?m*2:v;let T=u.getModuleCount()*m+v*2,w=v,R=T-v,L,I,k,U,Y=Array(m+1).join("\u2588\u2588"),N=Array(m+1).join("  "),Z="",H="";for(L=0;L<T;L+=1){for(k=Math.floor((L-w)/m),H="",I=0;I<T;I+=1)U=1,w<=I&&I<R&&w<=L&&L<R&&u.isDark(k,Math.floor((I-w)/m))&&(U=0),H+=U?Y:N;for(k=0;k<m;k+=1)Z+=H+`
`}return Z.substring(0,Z.length-1)},u.renderTo2dContext=function(m,v){v=v||2;let T=u.getModuleCount();for(let w=0;w<T;w++)for(let R=0;R<T;R++)m.fillStyle=u.isDark(w,R)?"black":"white",m.fillRect(R*v,w*v,v,v)},u};Qr.stringToBytes=function(n){let e=[];for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);e.push(i&255)}return e};Qr.createStringToBytes=function(n,e){let t=(function(){let s=Fw(n),r=function(){let c=s.read();if(c==-1)throw"eof";return c},o=0,a={};for(;;){let c=s.read();if(c==-1)break;let l=r(),u=r(),h=r(),f=String.fromCharCode(c<<8|l),d=u<<8|h;a[f]=d,o+=1}if(o!=e)throw o+" != "+e;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let c=t[s.charAt(o)];typeof c=="number"?(c&255)==c?r.push(c):(r.push(c>>>8),r.push(c&255)):r.push(i)}}return r}};var gn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ea={L:1,M:0,Q:3,H:2},xs={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},vs=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case xs.PATTERN000:return function(a,c){return(a+c)%2==0};case xs.PATTERN001:return function(a,c){return a%2==0};case xs.PATTERN010:return function(a,c){return c%3==0};case xs.PATTERN011:return function(a,c){return(a+c)%3==0};case xs.PATTERN100:return function(a,c){return(Math.floor(a/2)+Math.floor(c/3))%2==0};case xs.PATTERN101:return function(a,c){return a*c%2+a*c%3==0};case xs.PATTERN110:return function(a,c){return(a*c%2+a*c%3)%2==0};case xs.PATTERN111:return function(a,c){return(a*c%3+(a+c)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Aa([1],0);for(let c=0;c<o;c+=1)a=a.multiply(Aa([1,ys.gexp(c)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case gn.MODE_NUMBER:return 10;case gn.MODE_ALPHA_NUM:return 9;case gn.MODE_8BIT_BYTE:return 8;case gn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case gn.MODE_NUMBER:return 12;case gn.MODE_ALPHA_NUM:return 11;case gn.MODE_8BIT_BYTE:return 16;case gn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case gn.MODE_NUMBER:return 14;case gn.MODE_ALPHA_NUM:return 13;case gn.MODE_8BIT_BYTE:return 16;case gn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let d=0,p=o.isDark(h,f);for(let x=-1;x<=1;x+=1)if(!(h+x<0||a<=h+x))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||x==0&&g==0||p==o.isDark(h+x,f+g)&&(d+=1);d>5&&(c+=3+d-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(h,f)&&(d+=1),o.isDark(h+1,f)&&(d+=1),o.isDark(h,f+1)&&(d+=1),o.isDark(h+1,f+1)&&(d+=1),(d==0||d==4)&&(c+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(c+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(c+=40);let l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(l+=1);let u=Math.abs(100*l/a/a-50)/5;return c+=u*10,c},s})(),ys=(function(){let n=new Array(256),e=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)e[n[i]]=i;let t={};return t.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},t.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},t})(),Aa=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let t=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+e);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return t[s]},i.getLength=function(){return t.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=ys.gexp(ys.glog(i.getAt(o))+ys.glog(s.getAt(a)));return Aa(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=ys.glog(i.getAt(0))-ys.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=ys.gexp(ys.glog(s.getAt(a))+r);return Aa(o,0).mod(s)},i},Qg=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},i=function(s,r){switch(r){case Ea.L:return n[(s-1)*4+0];case Ea.M:return n[(s-1)*4+1];case Ea.Q:return n[(s-1)*4+2];case Ea.H:return n[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,c=[];for(let l=0;l<a;l+=1){let u=o[l*3+0],h=o[l*3+1],f=o[l*3+2];for(let d=0;d<u;d+=1)c.push(e(h,f))}return c},t})(),e_=function(){let n=[],e=0,t={};return t.getBuffer=function(){return n},t.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},t.put=function(i,s){for(let r=0;r<s;r+=1)t.putBit((i>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(i){let s=Math.floor(e/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>e%8),e+=1},t},Lw=function(n){let e=gn.MODE_NUMBER,t=n,i={};i.getMode=function(){return e},i.getLength=function(o){return t.length},i.write=function(o){let a=t,c=0;for(;c+2<a.length;)o.put(s(a.substring(c,c+3)),10),c+=3;c<a.length&&(a.length-c==1?o.put(s(a.substring(c,c+1)),4):a.length-c==2&&o.put(s(a.substring(c,c+2)),7))};let s=function(o){let a=0;for(let c=0;c<o.length;c+=1)a=a*10+r(o.charAt(c));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},Dw=function(n){let e=gn.MODE_ALPHA_NUM,t=n,i={};i.getMode=function(){return e},i.getLength=function(r){return t.length},i.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Nw=function(n){let e=gn.MODE_8BIT_BYTE,t=n,i=Qr.stringToBytes(n),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},Ow=function(n){let e=gn.MODE_KANJI,t=n,i=Qr.stringToBytes;(function(o,a){let c=i(o);if(c.length!=2||(c[0]<<8|c[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,c=0;for(;c+1<a.length;){let l=(255&a[c])<<8|255&a[c+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(c+1)+"/"+l;l=(l>>>8&255)*192+(l&255),o.put(l,13),c+=2}if(c<a.length)throw"illegal char at "+(c+1)},r},t_=function(){let n=[],e={};return e.writeByte=function(t){n.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,i,s){i=i||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+i])},e.writeString=function(t){for(let i=0;i<t.length;i+=1)e.writeByte(t.charCodeAt(i))},e.toByteArray=function(){return n},e.toString=function(){let t="";t+="[";for(let i=0;i<n.length;i+=1)i>0&&(t+=","),t+=n[i];return t+="]",t},e},Uw=function(){let n=0,e=0,t=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,e+=8,t+=1;e>=6;)r(n>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(n<<6-e),n=0,e=0),t%3!=0){let a=3-t%3;for(let c=0;c<a;c+=1)i+="="}},s.toString=function(){return i},s},Fw=function(n){let e=n,t=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let c=e.charAt(t);if(t+=1,c=="=")return s=0,-1;if(c.match(/^\s$/))continue;i=i<<6|o(c.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},Bw=function(n,e){let t=n,i=e,s=new Array(n*e),r={};r.setPixel=function(l,u,h){s[u*t+l]=h},r.write=function(l){l.writeString("GIF87a"),l.writeShort(t),l.writeShort(i),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(t),l.writeShort(i),l.writeByte(0);let u=2,h=a(u);l.writeByte(u);let f=0;for(;h.length-f>255;)l.writeByte(255),l.writeBytes(h,f,255),f+=255;l.writeByte(h.length-f),l.writeBytes(h,f,h.length-f),l.writeByte(0),l.writeString(";")};let o=function(l){let u=l,h=0,f=0,d={};return d.write=function(p,x){if(p>>>x)throw"length over";for(;h+x>=8;)u.writeByte(255&(p<<h|f)),x-=8-h,p>>>=8-h,f=0,h=0;f=p<<h|f,h=h+x},d.flush=function(){h>0&&u.writeByte(f)},d},a=function(l){let u=1<<l,h=(1<<l)+1,f=l+1,d=c();for(let y=0;y<u;y+=1)d.add(String.fromCharCode(y));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(h));let p=t_(),x=o(p);x.write(u,f);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let y=String.fromCharCode(s[g]);g+=1,d.contains(_+y)?_=_+y:(x.write(d.indexOf(_),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(_+y)),_=y)}return x.write(d.indexOf(_),f),x.write(h,f),x.flush(),p.toByteArray()},c=function(){let l={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;l[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return l[f]},h.contains=function(f){return typeof l[f]<"u"},h};return r},zw=function(n,e,t){let i=Bw(n,e);for(let a=0;a<e;a+=1)for(let c=0;c<n;c+=1)i.setPixel(c,a,t(c,a));let s=t_();i.write(s);let r=Uw(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},n_=Qr,BR=Qr.stringToBytes;var Ji={calm:{name:"\u5E73\u975C\u6708",line:"\u4ECA\u665A\u6C92\u6709\u7570\u8C61",minPlayers:3},bright:{name:"\u660E\u6708",line:"\u516C\u958B\u4E00\u5F35\u5E95\u724C",minPlayers:3},mirror:{name:"\u93E1\u6708",line:"\u96A8\u6A5F\u5169\u4EBA\u8EAB\u5206\u5C0D\u8ABF",minPlayers:4},swift:{name:"\u6025\u6708",line:"\u8A0E\u8AD6\u6642\u9593\u8B8A\u77ED",minPlayers:3},blood:{name:"\u8840\u6708",line:"\u7B2C\u4E8C\u9AD8\u7968\u4E5F\u51FA\u5C40",minPlayers:7},twinfires:{name:"\u96D9\u71DF\u706B",line:"\u5148\u5206\u5169\u7D44\u8A0E\u8AD6",minPlayers:8}};var Hw={werewolf:["sniff","omen"],hushwolf:["hush","sniff"],minion:["sniff","omen"],seer:["see","suspect"],thief:["steal","suspect"],trickster:["swap","swap"],drunk:["sink","suspect"],insomniac:["suspect","omen"],twins:["suspect","omen"],hunter:["suspect","omen"],villager:["suspect","omen"],scapegoat:["suspect","omen"],bellringer:["suspect","omen"],alchemist:["compare","compare"],rooster:["crow","suspect"],mayor:["suspect","omen"]},Qs=3,Vw=["werewolf","hushwolf"],i_=["seer","alchemist","bellringer","insomniac","twins","rooster"],Gw={sink:["c"],peek:["c"],crow:["c"],see:["p","c"]},Ut=n=>Vw.includes(n),mt=n=>ht[n].team;function ld(n,e,t){return e===Qs-1?"lantern":n==="werewolf"&&e===0&&t?"peek":Hw[n][e]}var s_=n=>Gw[n]??["p"];var Qn="peace";function r_(n,e,t){let i={},s=0;for(let[u,h]of Object.entries(n)){let f=e[u]==="mayor"?2:1;h===Qn?s+=f:h&&(i[h]=(i[h]??0)+f)}let r=u=>Object.keys(i).filter(h=>i[h]===u),o=[...new Set(Object.values(i))].sort((u,h)=>h-u),a=o[0]??0,c=[];a>=2&&a>s&&(c=r(a),t==="blood"&&c.length===1&&o[1]>=2&&c.push(...r(o[1])));let l=[];for(let u of c){let h=n[u];e[u]==="hunter"&&h&&h!==Qn&&!c.includes(h)&&(l.push({hunter:u,target:h}),c.push(h))}return{tally:i,peace:s,out:c,shots:l}}function o_(n,e){let t=Object.keys(n),i=e.map(l=>n[l]),s=t.some(l=>Ut(n[l])),r=i.includes("scapegoat"),o=t.some(l=>n[l]==="minion"),a=[];r&&a.push("scapegoat"),s?i.some(Ut)?a.push("village"):r||a.push("wolf"):e.length===0||i.includes("minion")?a.push("village"):o&&!r&&a.push("wolf");let c=t.filter(l=>a.includes(mt(n[l]))&&(n[l]!=="scapegoat"||e.includes(l)));return{teams:a,winners:c}}var eo=3,to=12,Iu=3,Ww=n=>n.trim().split(/\s+/).flatMap(e=>{let[t,i=1]=e.split("*");return Array(Number(i)).fill(t)}),Ca=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ww(t)])),$w=Ca({3:"werewolf*2 seer thief hunter mayor",4:"werewolf*2 seer thief villager hunter mayor",5:"werewolf*2 seer thief villager*2 hunter mayor",6:"werewolf*2 seer thief trickster villager*2 hunter mayor",7:"werewolf*2 seer thief trickster villager*2 hunter mayor insomniac",8:"werewolf*3 scapegoat seer thief trickster villager*2 hunter insomniac",9:"werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat",10:"werewolf*3 seer thief trickster villager*3 hunter mayor insomniac scapegoat",11:"werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2",12:"werewolf*4 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2"}),a_=Ca({3:"werewolf*2 seer thief trickster villager",4:"werewolf*2 seer thief trickster villager insomniac",5:"werewolf*2 minion seer thief trickster insomniac drunk",6:"werewolf*2 minion seer thief trickster drunk insomniac hunter",7:"werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter",8:"werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter villager",9:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat twins*2",10:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2",11:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager",12:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager*2"}),c_=Ca({3:"werewolf hushwolf seer thief alchemist bellringer",4:"werewolf hushwolf seer thief trickster bellringer alchemist",5:"werewolf hushwolf scapegoat seer thief trickster bellringer alchemist",6:"werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster",7:"werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster mayor",8:"werewolf hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor",9:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor",10:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor hunter",11:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor twins*2",12:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor hunter twins*2"}),Xw=Ca({3:"werewolf*2 thief trickster drunk insomniac",4:"werewolf*2 thief trickster drunk insomniac bellringer",5:"werewolf*2 thief trickster drunk insomniac bellringer seer",6:"werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat",7:"werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist",8:"werewolf hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist",9:"werewolf*2 hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor",10:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor",11:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist twins*2",12:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor twins*2"}),qw=Ca({3:"werewolf*2 seer thief alchemist insomniac",4:"werewolf*2 seer thief alchemist insomniac hunter",5:"werewolf hushwolf minion seer thief alchemist insomniac hunter",6:"werewolf hushwolf minion seer thief alchemist insomniac hunter rooster",7:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster",8:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor",9:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager",10:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager",11:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor twins*2",12:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager twins*2"}),Yw={calm:2,bright:2,mirror:2,swift:1,blood:2,twinfires:2},er="first",mi={first:{id:"first",name:"\u521D\u6708\u591C",line:"\u7B2C\u4E00\u6B21\u73A9\uFF0C\u5F9E\u9019\u88E1\u958B\u59CB",minPlayers:3,maxPlayers:12,decks:$w,moons:{calm:1},dayScale:1,simple:!0},eclipse:{id:"eclipse",name:"\u6708\u8755\u591C",line:"\u5168\u65B0\u89D2\u8272\uFF0C\u6BCF\u665A\u6708\u76F8\u90FD\u4E0D\u540C",minPlayers:3,maxPlayers:12,decks:c_,moons:Yw,dayScale:1},classic:{id:"classic",name:"\u7D93\u5178\u591C",line:"\u6700\u7D14\u7CB9\u7684\u4E00\u591C\u63A8\u7406",minPlayers:3,maxPlayers:12,decks:a_,moons:{calm:1},dayScale:1},blitz:{id:"blitz",name:"\u9583\u96FB\u591C",line:"\u4E00\u5206\u9418\u6C7A\u52DD\u8CA0",minPlayers:3,maxPlayers:12,decks:a_,moons:{calm:1,bright:1},dayScale:.4},chaos:{id:"chaos",name:"\u63DB\u9B42\u591C",line:"\u5929\u4EAE\u6642\uFF0C\u4F60\u53EF\u80FD\u4E0D\u662F\u4F60",minPlayers:3,maxPlayers:12,decks:Xw,moons:{mirror:1},dayScale:1},bloodfeast:{id:"bloodfeast",name:"\u8840\u6708\u5BB4",line:"\u591A\u4EBA\u5927\u4E82\u9B25\uFF0C\u4E00\u6B21\u5012\u4E0B\u5169\u500B",minPlayers:7,maxPlayers:12,decks:c_,moons:{blood:1},dayScale:1.1},vigil:{id:"vigil",name:"\u5408\u529B\u6293\u72FC",line:"\u771F\u4EBA\u5408\u4F5C\uFF0C\u63EA\u51FA\u96FB\u8166\u72FC",minPlayers:3,maxPlayers:12,decks:qw,moons:{calm:2,bright:1},dayScale:1,coop:!0,minBots:2}},ei=1e3;function l_(n,e,t){let i=Math.min(300,75+20*t)*mi[n].dayScale*(e==="swift"?.6666666666666666:1),s=Math.round(Math.max(45,i));return{deal:6*ei,open:4*ei,tap:12*ei,tapMin:4*ei,vision:4*ei,dawn:8*ei,day:s*ei,dayMin:10*ei,vote:25*ei,voteSettle:3*ei,silence:Math.min(40,Math.round(s/3))*ei,split:Math.min(60,Math.round(s/2))*ei}}function ud(n,e){let t=mi[n]?.decks[e];if(!t)throw new Error(`\u6A21\u5F0F ${n} \u4E0D\u652F\u63F4 ${e} \u4EBA`);return[...t]}function hd(n,e){let t=Object.entries(mi[n].moons).filter(([i])=>Ji[i].minPlayers<=e);return t.length?Object.fromEntries(t):{calm:1}}function fd(n,e){return!Array.isArray(n)||n.length!==e+Iu?`\u9700\u8981 ${e+Iu} \u5F35\u89D2\u8272`:n.some(t=>!Object.hasOwn(ht,t))?"\u6709\u4E0D\u8A8D\u8B58\u7684\u89D2\u8272":n.some(t=>Ut(t))?null:"\u81F3\u5C11\u8981\u6709\u4E00\u96BB\u72FC"}function dd(n){let e=()=>{n.rng=n.rng+1831565813>>>0;let o=n.rng;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296},t=o=>Math.floor(e()*o);return{next:e,int:t,pick:o=>o[t(o.length)],shuffle:o=>{let a=[...o];for(let c=a.length-1;c>0;c--){let l=t(c+1);[a[c],a[l]]=[a[l],a[c]]}return a},weighted:o=>{let a=Object.entries(o),c=e()*a.reduce((l,[,u])=>l+u,0);for(let[l,u]of a)if((c-=u)<0)return l;return a[a.length-1][0]}}}var Zw=["\u7B2C\u4E00\u9846\u6708\u77F3","\u7B2C\u4E8C\u9846\u6708\u77F3","\u7B2C\u4E09\u9846\u6708\u77F3"];function Ra(n,e){return n.startsWith("c:")?Zw[Number(n.slice(2))]:e.find(t=>`p:${t.id}`===n)?.name??"\u67D0\u4EBA"}var jw=8,pd=Object.fromEntries(Object.entries(ht).map(([n,e])=>[n,e.name]));function u_(n){let e={...pd};for(let t of Object.keys(e)){let i=Object.hasOwn(n??{},t)&&typeof n[t]=="string"?n[t].trim().slice(0,jw):"";i&&(e[t]=i)}return e}function h_({role:n,targets:e=[],result:t},i,s=pd){let r=`\u6211\u662F${s[n]}`,o=e.map(u=>Ra(u,i)),a=Array.isArray(t)?t:[t],c=a.map(u=>s[u]),l=c.length>0&&c.every(Boolean);switch(n){case"seer":if(o.length&&l)return`${r}\uFF0C${o.map((u,h)=>`${u}\u662F${c[h]??c[0]}`).join("\uFF0C")}\u3002`;break;case"thief":if(o.length&&l)return`${r}\uFF0C\u6211\u5077\u4E86${o[0]}\uFF0C\u62FF\u5230${c[0]}\u3002`;if(o.length)return`${r}\uFF0C\u6211\u5077\u4E86${o[0]}\u3002`;break;case"trickster":if(o.length===2)return`${r}\uFF0C\u6211\u5C0D\u8ABF\u4E86${o[0]}\u548C${o[1]}\u3002`;break;case"drunk":if(o.length)return`${r}\uFF0C\u6211\u63DB\u4E86${o[0]}\uFF0C\u4E0D\u77E5\u9053\u73FE\u5728\u662F\u8AB0\u3002`;break;case"alchemist":if(o.length===2&&t)return`${r}\uFF0C${o[0]}\u548C${o[1]}${t==="same"?"\u662F\u540C\u4E00\u908A":"\u4E0D\u540C\u908A"}\u3002`;break;case"insomniac":if(l)return a[0]==="insomniac"?`${r}\uFF0C\u5929\u4EAE\u524D\u9084\u662F\u6211\u81EA\u5DF1\u3002`:`\u6211\u539F\u672C\u662F${s[n]}\uFF0C\u9192\u4F86\u8B8A\u6210${c[0]}\u3002`;break;case"bellringer":if(Number.isInteger(t))return t===0?`${r}\uFF0C\u6628\u665A\u6C92\u6709\u4EBA\u88AB\u63DB\u904E\u3002`:`${r}\uFF0C\u6628\u665A\u6709${t}\u500B\u4EBA\u88AB\u63DB\u904E\u3002`;break;case"twins":return o.length?`${r}\uFF0C${o[0]}\u662F\u6211\u7684\u53E6\u4E00\u534A\u3002`:`${r}\uFF0C\u53E6\u4E00\u534A\u4E0D\u5728\u5834\u4E0A\u3002`;case"rooster":if(o.length)return`${r}\uFF0C${o[0]}\u662F\u6211\u63ED\u958B\u7684\u3002`;break;default:}return`${r}\u3002`}var f_=n=>[...n].sort((e,t)=>t.name.length-e.name.length);function Jw(n,e,t){let i=[];for(let s of f_(e)){let r=s.name?n.indexOf(s.name):-1;r>=0&&s.id!==t&&i.push({at:r,id:s.id})}for(let s of n.matchAll(/(\d{1,2})\s*號/g)){let r=e[Number(s[1])-1];r&&r.id!==t&&!i.some(o=>o.id===r.id)&&i.push({at:s.index,id:r.id})}return i.sort((s,r)=>s.at-r.at).map(s=>s.id)}function Kw(n,e){let t=Object.entries(e).map(([i,s])=>({id:i,name:s}));return f_([...t,{id:"werewolf",name:"\u72FC"}]).find(i=>n.includes(i.name))?.id??null}function Pa(n,e,t,i=pd){let s={claim:null,accuse:null,trust:null,asked:[]};for(let r of n.split(/[，。,.!！；;\n]+/)){let o=/[?？嗎呢]/.test(r),a=Jw(r,e,t);if(o){s.asked.push(...a);continue}let c=Kw(r,i),l=/不是|不可能是|沒有/.test(r);if(/^我(就|才|真的)?是/.test(r.trim())&&c&&!a.length)s.claim=c;else if(a.length===1){let u=c&&mt(c)==="wolf";u&&l||!l&&/好人|相信|信任/.test(r)||c&&!u&&!l?s.trust=a[0]:(u&&!l||/懷疑|可疑|投|說謊|騙/.test(r))&&(s.accuse=a[0])}}return s}var Qw={accuse:["\u6211\u89BA\u5F97{x}\u602A\u602A\u7684\u3002","{x}\uFF0C\u4F60\u5728\u7DCA\u5F35\u4EC0\u9EBC\uFF1F","\u6211\u6703\u76EF\u8457{x}\u3002","\u5927\u5BB6\u770B\u770B{x}\u5427\u3002","{x}\u8AAA\u7684\u8A71\u5C0D\u4E0D\u8D77\u4F86\u3002"],sure:["{x}\u5C31\u662F\u72FC\uFF0C\u76F8\u4FE1\u6211\uFF01","\u6295{x}\uFF0C\u6211\u5F88\u78BA\u5B9A\u3002","\u5225\u88AB{x}\u9A19\u4E86\uFF01"],peace:["\u6211\u89BA\u5F97\u72FC\u4E0D\u5728\u6211\u5011\u4E4B\u4E2D\u3002","\u4ECA\u5929\u4E5F\u8A31\u4E0D\u8A72\u6295\u4EFB\u4F55\u4EBA\u3002","\u5927\u5BB6\u5148\u51B7\u975C\uFF0C\u8AAA\u4E0D\u5B9A\u6C92\u6709\u72FC\u3002"],defend:["\u4E0D\u662F\u6211\uFF0C\u4F60\u770B\u932F\u4EBA\u4E86\u3002","\u4F60\u6025\u8457\u6307\u6211\uFF0C\u624D\u5947\u602A\u5427\u3002","\u6211\u8AAA\u7684\u90FD\u662F\u771F\u7684\u3002","\u6295\u6211\u5C31\u6B63\u4E2D\u72FC\u7684\u4E0B\u61F7\u3002"],answer:["\u6211\u77E5\u9053\u7684\u90FD\u8AAA\u4E86\u3002","\u6211\u4E5F\u9084\u5728\u60F3\u3002","\u5148\u807D\u807D\u5225\u4EBA\u600E\u9EBC\u8AAA\u3002"],goat:["\u55EF\u2026\u2026\u6211\u6628\u665A\u505A\u4E86\u4E00\u4EF6\u58DE\u4E8B\u3002","\u4F60\u5011\u6700\u597D\u5225\u554F\u6211\u3002","\u5982\u679C\u6211\u8AAA\u6211\u662F\u72FC\u5462\uFF1F"],whisper:["\u6211\u4FE1\u4F60\u3002\u4F60\u89BA\u5F97\u662F{x}\u55CE\uFF1F","\u5C0F\u5FC3{x}\u3002","\u7B49\u7B49\u4E00\u8D77\u6295{x}\uFF1F"]};function tr(n,e,t=""){return e.pick(Qw[n]).replaceAll("{x}",t)}var eT=1e-5;function md(n){let e={};for(let t of n.log)if(t.kind==="claim")e[t.from]={role:t.role,targets:t.targets??[],result:t.result};else if(t.kind==="say"&&t.text){let{claim:i}=Pa(t.text,n.players,t.from,n.roleNames);i&&e[t.from]?.role!==i&&(e[t.from]={role:i,targets:[]})}return e}function d_(n){let e={};for(let t of n.log){if(t.kind!=="say"||!t.text)continue;let{accuse:i}=Pa(t.text,n.players,t.from,n.roleNames);i&&(e[t.from]=i)}for(let t of n.players)t.point&&(e[t.id]=t.point);return e}function tT(n,e,t,i){let s={...n},r=(a,c)=>{!(a in s)||!(c in s)||([s[a],s[c]]=[s[c],s[a]])},o={};for(let a of["thief","trickster","drunk"]){let c=t?.role===a?[[i,t]]:[];for(let[l,u]of Object.entries(e))l!==i&&u.role===a&&n[`p:${l}`]===a&&c.push([l,u]);for(let[l,u]of c){let[h,f]=u.targets;a==="trickster"?h&&f&&(r(h,f),o[h]=o[f]=!0):h&&(r(`p:${l}`,h),o[`p:${l}`]=o[h]=!0)}}return{now:s,moved:Object.keys(o).filter(a=>a.startsWith("p:")).length}}function nT(n,e,t,i){let{role:s,targets:r,result:o}=e,a=Array.isArray(o)?o:[o];switch(s){case"seer":return o==null||r.every((c,l)=>t[c]===(a[l]??a[0]));case"thief":return o==null||t[r[0]]===a[0];case"alchemist":return o==null||r.length<2||mt(t[r[0]])===mt(t[r[1]])==(o==="same");case"twins":return!r.length||t[r[0]]==="twins";case"insomniac":return o==null||i.now[`p:${n}`]===a[0]||"soft";case"bellringer":return o==null||i.moved===o||"soft";default:return!0}}function iT(n,e,t,i,s,r,o){let a=1;for(let[c,l]of Object.entries(t)){if(c===s)continue;let u=n[`p:${c}`],h=l.role===u;if(mt(u)==="wolf")a*=h?.01:.9/o;else if(mt(u)==="scapegoat")a*=Ut(l.role)?.1:.9/o;else if(!h)a*=.12/o;else{let f=nT(c,l,n,r);a*=f===!0?.85:f==="soft"?.3:.03}}for(let c of i)c(n,r)||(a*=eT);return a}function sT(n){let e=[],t=n.players.filter(i=>i.id!==n.me.id).map(i=>`p:${i.id}`);for(let i of n.reveals)i.kind==="pack"||i.kind==="masters"?e.push(s=>t.every(r=>Ut(s[r])===i.targets.includes(r))):i.kind==="partner"?e.push(s=>t.every(r=>s[r]==="twins"===i.targets.includes(r))):i.kind==="compare"?e.push(s=>mt(s[i.targets[0]])===mt(s[i.targets[1]])==(i.value==="same")):i.kind==="self"&&e.push((s,r)=>r.now[i.targets[0]]===i.role||i.role!==n.me.initial);return e}function no(n,e,{mine:t=!0,steps:i=1500}={}){let s=n.me.id,r=[...n.players.map(m=>`p:${m.id}`),...n.pool.map(m=>m.target)],o=md(n),a={},c=null;if(t){a[`p:${s}`]=n.me.initial;for(let m of n.reveals)["see","steal","peek","pack"].includes(m.kind)&&Object.assign(a,m.roles);n.me.truth&&(c=n.me.truth)}let l=t?sT(n):[],u=n.reveals.filter(m=>m.kind==="crow");for(let m of u)l.push((v,T)=>T.now[m.targets[0]]===m.role||m.role==="drunk"&&v[m.targets[0]]!=="drunk");let h=[...n.deck];for(let m of Object.values(a)){let v=h.indexOf(m);v>=0&&h.splice(v,1)}let f=r.filter(m=>!(m in a)),d=new Set(n.deck).size,p={...a};e.shuffle(h).forEach((m,v)=>{f[v]&&(p[f[v]]=m)});let x=()=>{let m=tT(p,o,c,s);return{after:m,w:iT(p,n,o,l,s,m,d)}},g=x(),_={},y={},b={},S=0,E=0,M=Math.floor(i/4);for(let m=0;m<i;m++){if(f.length>1){let T=e.pick(f),w=e.pick(f);if(p[T]!==p[w]){[p[T],p[w]]=[p[w],p[T]];let R=x();e.next()<R.w/g.w?g=R:[p[T],p[w]]=[p[w],p[T]]}}if(m<M)continue;E++;let v=!1;for(let T of n.players){let w=g.after.now[`p:${T.id}`];Ut(w)&&(_[T.id]=(_[T.id]??0)+1,v=!0),w==="scapegoat"&&(y[T.id]=(y[T.id]??0)+1),T.id===s&&(b[mt(w)]=(b[mt(w)]??0)+1)}v||S++}for(let m of[_,y,b])for(let v of Object.keys(m))m[v]/=E;return{wolf:_,goat:y,self:b,clear:S/E,claims:o}}var io=1e3,nr=n=>`p:${n}`,m_=(n,e,t)=>e+n.next()*(t-e);function g_(n){return Math.min(1/0,...Object.values(n.bots??{}).flatMap(e=>e.plan.map(t=>t.at)))}function vd(n,e,t,i){n.bots??={};for(let s of n.players){if(i&&!i.includes(s.id))continue;if(!s.isBot){delete n.bots[s.id];continue}let r=n.bots[s.id]??={plan:[],replies:0};n.phase==="deal"&&(r.replies=0,r.story=null),r.plan=[];let o=(c,l,u)=>r.plan.push({what:c,at:t+m_(e,l,u)}),a=n.endsAt===null?0:n.endsAt-t;n.phase==="night"&&n.step.kind==="tap"&&o("tap",1.5*io,Math.min(6*io,a*.6)),n.phase==="day"&&(o("claim",a*.05,a*.4),o("accuse",a*.45,a*.7),o("accuse",a*.75,a*.92),e.next()<.35&&o("whisper",a*.4,a*.8)),n.phase==="vote"&&o("vote",2*io,Math.min(12*io,a*.7)),r.plan.sort((c,l)=>c.at-l.at)}}function __(n,e,t,i,s){let r=!1,o=Math.min(t,n.endsAt??t);for(let[a,c]of Object.entries(n.bots??{})){if(!c.plan.length||c.plan[0].at>o)continue;let{what:l,at:u,...h}=c.plan.shift();r=!0;let f={view:s(n,a,u),rng:e,bot:c,id:a,do:d=>i(a,d,u),detail:h};x_[l](f)==="later"&&(c.plan.push({what:l,...h,at:u+5*io}),c.plan.sort((d,p)=>d.at-p.at))}return r}function Lu(n,e,t,i){if(n.phase!=="day"||!t.text)return;let s=n.players.find(a=>a.id===t.from);if(!s||s.isBot)return;let{accuse:r,asked:o}=Pa(t.text,n.players,t.from,n.roleNames);for(let a of n.players){if(!a.isBot||t.hears&&!t.hears.includes(a.id)||t.to&&t.to!==a.id)continue;let c=n.bots[a.id],l=r===a.id?"defend":o.includes(a.id)||t.to===a.id?"answer":null;!l||c.replies>=3||(c.replies++,c.plan.push({what:"reply",kind:l,to:t.to?t.from:null,at:i+m_(e,2,5)*io}),c.plan.sort((u,h)=>u.at-h.at))}}var _d=n=>n.players.filter(e=>e.id!==n.me.id),p_=(n,e)=>Ra(nr(e),n.players);function ku(n,e){if(n.me.initial==="drunk"&&n.me.role==="drunk")return"village";let t=Object.entries(e.self).sort((i,s)=>s[1]-i[1])[0];return t[1]>.6?t[0]:mt(n.me.role)}var x_={tap({view:n,rng:e,do:t}){let{ability:i,targets:s}=n.prompt;t({type:"pick",targets:[rT(n,i,s,e)]})},claim({view:n,rng:e,bot:t,do:i}){if(!n.comms.canText)return"later";let s=no(n,e,{steps:600}),r=ku(n,s);t.story=r==="village"?n.me.truth:oT(n,r,s,e),r==="scapegoat"&&e.next()<.6&&i({type:"say",text:tr("goat",e)}),i(t.story)},accuse({view:n,rng:e,do:t}){let i=no(n,e),s=ku(n,i),r=gd(n,s,i,e),o=r?i.wolf[r]??0:0,a=n.comms.canText;if(!r||s==="village"&&o<.3){a&&s==="village"&&i.clear>.5&&t({type:"say",text:tr("peace",e)});return}n.players.find(c=>c.id===n.me.id).point!==r&&t({type:"point",target:nr(r)}),a&&e.next()<.6&&t({type:"say",text:tr(o>.75?"sure":"accuse",e,p_(n,r))})},whisper({view:n,rng:e,do:t}){if(!n.comms.whispersLeft||!n.comms.audience.length)return;let i=no(n,e,{steps:800}),s=gd(n,ku(n,i),i,e),r=n.comms.audience.filter(a=>a!==s);if(!s||!r.length)return;let o=r.sort((a,c)=>(i.wolf[a]??0)-(i.wolf[c]??0))[0];t({type:"whisper",to:o,text:tr("whisper",e,p_(n,s))})},reply({view:n,rng:e,bot:t,detail:i,do:s}){if(!n.comms.canText)return;if(i.to&&n.comms.whispersLeft&&n.comms.audience.includes(i.to)){s({type:"whisper",to:i.to,text:tr("answer",e)});return}md(n)[n.me.id]?s({type:"say",text:tr(i.kind,e)}):(x_.claim({view:n,rng:e,bot:t,do:s}),t.plan=t.plan.filter(o=>o.what!=="claim"))},vote({view:n,rng:e,do:t}){let i=no(n,e,{steps:2500}),s=ku(n,i),r=gd(n,s,i,e),o=s==="village"&&(!r||i.clear>.5);t({type:"pick",targets:[o?Qn:r?nr(r):Qn]})}};function rT(n,e,t,i){let s=n.reveals.filter(c=>c.kind==="pack"||c.kind==="masters").flatMap(c=>c.targets),r=t.filter(c=>!s.includes(c)),o=t.filter(c=>c.startsWith("c:")),a=t.filter(c=>c.startsWith("p:"));if(e==="see")return i.pick(i.next()<.7||!o.length?a:o);if(["sniff","hush","omen","lantern"].includes(e)&&r.length)return i.pick(r);if(e==="suspect"){let c=t.filter(u=>{let h=n.players.find(f=>nr(f.id)===u)?.known;return!h||Ut(h)}),l=c.filter(u=>Ut(n.players.find(h=>nr(h.id)===u).known??"villager"));return i.pick(l.length?l:c.length?c:t)}return i.pick(t)}function gd(n,e,t,i){let s=d_(n),r={};for(let[u,h]of Object.entries(s))u!==n.me.id&&(r[h]=(r[h]??0)+(1-(t.wolf[u]??0)));let o=n.players.length,a=_d(n).map(u=>u.id),c;if(e==="village")c=u=>(t.wolf[u]??0)-.8*(t.goat[u]??0)+.5*(r[u]??0)/o;else if(e==="wolf"){let u=no(n,i,{mine:!1,steps:800});c=h=>(u.wolf[h]??0)+(r[h]??0)/o-3*(t.wolf[h]??0)-(t.goat[h]??0)}else c=()=>i.next();let l=a.map(u=>[c(u)+i.next()*.04,u]).sort((u,h)=>h[0]-u[0]);return e==="wolf"&&(t.wolf[l[0][1]]??0)>.9?null:l[0][1]}function oT(n,e,t,i){let s=n.me;if(e==="wolf"&&mt(s.initial)==="village"&&s.truth){let h={...s.truth};return s.initial==="thief"&&(h.result=xd(n,i)),s.initial==="insomniac"&&(h.result="insomniac"),h}let r={};for(let h of Object.values(t.claims))r[h.role]=(r[h.role]??0)+1;let o={};for(let h of n.deck)o[h]=(o[h]??0)+1;let a=n.pool.map(h=>h.known).filter(h=>h&&mt(h)==="village"),c=Object.keys(o).filter(h=>mt(h)==="village"&&!["twins","rooster"].includes(h)&&(r[h]??0)<o[h]),l=c.filter(h=>a.includes(h)),u=l.length?i.pick(l):c.length?i.pick(c):i.pick(n.deck.filter(h=>mt(h)==="village"));return{type:"claim",role:u,...aT(n,u,t,i)}}function xd(n,e){let t=n.deck.filter(i=>mt(i)==="village"&&!["twins","rooster","thief"].includes(i));return t.length?e.pick(t):"villager"}function aT(n,e,t,i){let s=i.shuffle(_d(n).filter(o=>(t.wolf[o.id]??0)<.8).map(o=>nr(o.id))),r=s.length?s:_d(n).map(o=>nr(o.id));switch(e){case"seer":{let o=n.pool.find(u=>u.known);if(o&&i.next()<.5)return{targets:[o.target],result:o.known};let a=r[0],c=t.claims[a.slice(2)]?.role,l=i.next()<.45;return{targets:[a],result:l?n.deck.find(Ut):c&&mt(c)==="village"?c:xd(n,i)}}case"thief":{let o=t.claims[r[0].slice(2)]?.role;return{targets:[r[0]],result:o&&mt(o)==="village"?o:xd(n,i)}}case"trickster":return r.length>1?{targets:r.slice(0,2)}:{targets:[]};case"drunk":return{targets:[i.pick(n.pool).target]};case"insomniac":return{targets:[],result:"insomniac"};case"bellringer":return{targets:[],result:i.int(3)};case"alchemist":return r.length>1?{targets:r.slice(0,2),result:i.pick(["same","different"])}:{targets:[]};default:return{targets:[]}}}var M_=1,cT=200,lT=400,Qi=["c:0","c:1","c:2"],uT={village:2,wolf:3,scapegoat:4},hT=["day","vote","result"],Ft=n=>({ok:!1,error:n}),Ki={ok:!0},it=n=>`p:${n}`,so=n=>n.slice(2);function Md({players:n,mode:e=er,moon:t="random",seed:i=1,deck:s,scores:r={},roleNames:o}){if(!Object.hasOwn(mi,e))throw new Error(`\u6C92\u6709\u9019\u500B\u6A21\u5F0F\uFF1A${e}`);let a=n.length;if(a<eo||a>to)throw new Error(`\u9700\u8981 ${eo} \u5230 ${to} \u4EBA`);if(new Set(n.map(f=>f.id)).size!==a)throw new Error("\u73A9\u5BB6\u4EE3\u865F\u91CD\u8907");let c=s?[...s]:ud(e,a),l=fd(c,a);if(l)throw new Error(l);if(t!=="random"&&!Object.hasOwn(Ji,t))throw new Error(`\u6C92\u6709\u9019\u500B\u6708\u76F8\uFF1A${t}`);let u={v:M_,rng:i>>>0,mode:e,deck:c,scores:{...r},roleNames:u_(o),phase:"lobby"},h=dd(u);return t==="random"?u.moon=h.weighted(hd(e,a)):u.moon=Ji[t].minPlayers<=a?t:"calm",u.players=n.map(({id:f,name:d,isBot:p})=>({id:f,name:d,isBot:!!p})),S_(u)}function Sd(n){let e=typeof n=="string"?JSON.parse(n):structuredClone(n);if(e?.v!==M_)throw new Error("\u5B58\u6A94\u7248\u672C\u4E0D\u7B26");return S_(e)}function S_(n){let e=dd(n),t={start(i){fT(n,e,i)},act(i,s,r){return t.tick(r),y_(n,e,i,s,r)},tick(i){let s=!1;for(let r=0;r<500;r++){let o=__(n,e,i,(c,l,u)=>y_(n,e,c,l,u),b_),a=mT(n,e,i);if(!o&&!a)break;s=!0}return s},viewFor:(i,s)=>b_(n,i,s),setBot(i,s,r){let o=wd(n,i);!o||o.isBot===!!s||(o.isBot=!!s,n.phase!=="lobby"&&vd(n,e,r,[i]))},nextWake(){return Math.min(n.endsAt??1/0,g_(n))},serialize:()=>JSON.stringify(n)};return t}var wd=(n,e)=>n.players.find(t=>t.id===e),Ms=(n,e)=>Object.fromEntries(n.players.map(t=>[t.id,e(t)]));function bs(n,e,t,i,s,r=null){n.phase=t,n.step=r,n.since=i,n.endsAt=s===null?null:i+s,n.done={},vd(n,e,i)}function fT(n,e,t){n.times=l_(n.mode,n.moon,n.players.length);let i=dT(n,e);n.dealt=i,n.now=structuredClone(i),n.role=Ms(n,s=>i[it(s.id)]),n.taps=Ms(n,()=>[]),n.known=Ms(n,()=>({})),n.reveals=Ms(n,()=>[]),n.shown={},n.lanterns={},n.point={},n.ready={},n.votes={},n.whispered={},n.log=[],n.nextLog=1,n.swaps=[],n.silenced=[],n.fires=null,n.result=null,bs(n,e,"deal",t,n.times.deal)}function dT(n,e){let t=[...n.players.map(s=>it(s.id)),...Qi],i=e.shuffle(n.deck);return mi[n.mode].coop&&n.players.some(s=>s.isBot)&&(i=pT(n,e)),Object.fromEntries(t.map((s,r)=>[s,i[r]]))}function pT(n,e){let t=e.shuffle(n.deck.filter(u=>mt(u)==="village")),i=e.shuffle(n.deck.filter(Ut)),s=n.players.filter(u=>!u.isBot);if(t.length<s.length)return e.shuffle(n.deck);let r=t.slice(0,s.length),o=i[0],a=e.shuffle([...t.slice(s.length),...i.slice(1),...n.deck.filter(u=>!Ut(u)&&mt(u)!=="village")]),c=n.players.filter(u=>u.isBot),l=e.shuffle([o,...a.splice(0,c.length-1)]);return[...n.players.map(u=>u.isBot?l.pop():r.pop()),...a]}function mT(n,e,t){if(n.phase==="lobby"||n.phase==="result"||!gT(n,t))return!1;let i=Math.min(t,n.endsAt),s=n.times,r=n.step;switch(n.phase){case"deal":_T(n),bs(n,e,"night",i,s.open,{index:0,total:Qs,kind:"open"});break;case"night":if(r.kind==="tap")vT(n,e,r.index),bs(n,e,"night",i,s.vision,{...r,kind:"vision"});else{let o=r.kind==="open"?0:r.index+1;o<Qs?bs(n,e,"night",i,s.tap,{index:o,total:Qs,kind:"tap"}):(bT(n,e,i),bs(n,e,"dawn",i,s.dawn))}break;case"dawn":MT(n,e,i),bs(n,e,"day",i,s.day);break;case"day":n.fires=null,n.silenced=[],bs(n,e,"vote",i,s.vote);break;case"vote":ET(n),bs(n,e,"result",i,null);break;default:throw new Error(`\u672A\u77E5\u968E\u6BB5\uFF1A${n.phase}`)}return!0}function gT(n,e){if(e>=n.endsAt)return!0;let t=i=>n.players.every(s=>s.id in i);if(n.phase==="night"&&n.step.kind==="tap")return t(n.done)&&e>=n.since+n.times.tapMin;if(n.phase==="vote")return t(n.done)&&e>=n.touched+n.times.voteSettle;if(n.phase==="day"){let i=n.players.filter(s=>!s.isBot);return i.length>0&&i.every(s=>n.ready[s.id])&&e>=n.since+n.times.dayMin}return!1}var w_=n=>n.players.filter(e=>Ut(n.dealt[it(e.id)])).map(e=>e.id),T_=(n,e)=>{let t=w_(n);return t.length===1&&t[0]===e};function Wn(n,e,t){let s={step:n.step?.kind==="tap"?n.step.index+1:n.phase==="night"?Qs+1:0,targets:[],...t};if(s.roles){Object.assign(n.known[e],s.roles);let r=Object.values(s.roles);r.length===1&&([s.role]=r)}n.reveals[e].push(s)}function _T(n){let e=w_(n),t=i=>Object.fromEntries(i.map(s=>[it(s),n.dealt[it(s)]]));for(let{id:i}of n.players){let s=n.dealt[it(i)],r=e.filter(a=>a!==i),o=n.players.filter(a=>a.id!==i&&n.dealt[it(a.id)]==="twins").map(a=>a.id);Ut(s)?Wn(n,i,{kind:"pack",targets:r.map(it),roles:t(r)}):s==="minion"?Wn(n,i,{kind:"masters",targets:e.map(it),roles:t(e)}):s==="twins"?Wn(n,i,{kind:"partner",targets:o.map(it),roles:t(o)}):Wn(n,i,{kind:"calm"})}}var La=(n,e)=>ld(n.dealt[it(e)],n.step.index,T_(n,e));function xT(n,e){let t=s_(La(n,e)),i=La(n,e)==="swap"||La(n,e)==="compare"?n.taps[e].filter(Boolean):[];return[...t.includes("p")?n.players.filter(s=>s.id!==e).map(s=>it(s.id)):[],...t.includes("c")?Qi:[]].filter(s=>!i.includes(s))}function vT(n,e,t){for(let{id:i}of n.players){i in n.done||(n.taps[i][t]=null);let s=La(n,i),r=n.taps[i][t],o=a=>Object.fromEntries(a.map(c=>[c,n.dealt[c]]));if(s==="sink"&&!r&&(n.taps[i][t]=e.pick(Qi)),s==="lantern"&&r&&(n.lanterns[so(r)]=(n.lanterns[so(r)]??0)+1),r&&s==="see"){let a=r.startsWith("c:")?[r,Qi[(Qi.indexOf(r)+1)%Iu]]:[r];Wn(n,i,{kind:"see",targets:a,roles:o(a)})}else if(r&&s==="peek")Wn(n,i,{kind:"peek",targets:[r],roles:o([r])});else if(r&&s==="steal")Wn(n,i,{kind:"steal",targets:[r],roles:o([r])}),n.role[i]=n.dealt[r],n.known[i][r]="thief";else if(s==="compare"&&t===1&&r&&n.taps[i][0]){let a=[n.taps[i][0],r];Wn(n,i,{kind:"compare",targets:a,value:mt(n.dealt[a[0]])===mt(n.dealt[a[1]])?"same":"different"})}else Wn(n,i,{kind:"calm"})}}function yT(n,e,t,i){[n.now[t],n.now[i]]=[n.now[i],n.now[t]],n.swaps.push({by:e,a:t,b:i})}var Ia=(n,e)=>n.players.filter(t=>n.dealt[it(t.id)]===e).map(t=>t.id);function bT(n,e,t){let i=Object.fromEntries(Object.keys(n.dealt).map(a=>[a,a])),s=(a,c,l)=>{yT(n,a,c,l),[i[c],i[l]]=[i[l],i[c]]};for(let a of Ia(n,"thief"))n.taps[a][0]&&s(a,it(a),n.taps[a][0]);for(let a of Ia(n,"trickster"))n.taps[a][0]&&n.taps[a][1]&&s(a,n.taps[a][0],n.taps[a][1]);for(let a of Ia(n,"drunk"))s(a,it(a),n.taps[a][0]);let r=n.players.filter(a=>i[it(a.id)]!==it(a.id)).length;for(let{id:a}of n.players){let c=n.dealt[it(a)];c==="insomniac"?(n.role[a]=n.now[it(a)],Wn(n,a,{kind:"self",targets:[it(a)],role:n.role[a]})):c==="bellringer"?Wn(n,a,{kind:"bells",value:r}):Wn(n,a,{kind:"calm"})}let o=a=>{if(!n.shown[a]){n.shown[a]=n.now[a];for(let{id:c}of n.players)Wn(n,c,{kind:"crow",targets:[a],roles:{[a]:n.now[a]}});ST(n,t,`${Ra(a,n.players)}\u4EAE\u4E86\uFF1A${n.roleNames[n.now[a]]}`)}};for(let a of Ia(n,"rooster"))n.taps[a][0]&&o(n.taps[a][0]);if(n.moon==="bright"&&o(e.pick(Qi.filter(a=>!n.shown[a]))),n.moon==="mirror"){let[a,c]=e.shuffle(n.players);s("moon",it(a.id),it(c.id))}for(let a of Ia(n,"hushwolf"))n.taps[a][0]&&n.silenced.push(so(n.taps[a][0]))}function MT(n,e,t){if(n.silencedUntil=t+n.times.silence,n.moon==="twinfires"){let i=e.shuffle(n.players);n.fires=Object.fromEntries(i.map((s,r)=>[s.id,r%2])),n.splitUntil=t+n.times.split}}var Nu=(n,e,t)=>n.phase==="day"&&n.fires&&t<n.splitUntil?n.fires[e]:null,E_=(n,e,t)=>n.phase==="dawn"&&n.silenced.includes(e)||n.phase==="day"&&n.silenced.includes(e)&&t<n.silencedUntil,ir=(n,e,t)=>hT.includes(n.phase)&&!E_(n,e,t);function Ou(n,e,t){let i=Nu(n,e,t);return n.players.filter(s=>s.id!==e&&Nu(n,s.id,t)===i).map(s=>s.id)}function ka(n,e,t,i){return n.log.push({id:n.nextLog++,at:e,...t,...i?{hears:i}:{}}),n.log.length>lT&&n.log.shift(),n.log[n.log.length-1]}var ST=(n,e,t)=>ka(n,e,{from:null,kind:"system",text:t});function Du(n,e,t){return Nu(n,e,t)===null?null:[e,...Ou(n,e,t)]}var v_=n=>typeof n=="string"?n.trim().slice(0,cT):"";function y_(n,e,t,i,s){if(!wd(n,t))return Ft("no-player");let r=Object.hasOwn(yd,i?.type??"")?yd[i.type]:null;return r?r(n,t,i,s,e):Ft("bad-action")}function wT(n){return Array.isArray(n.targets)&&n.targets.length===1?n.targets[0]:null}var yd={pick(n,e,t,i){let s=wT(t);if(n.phase==="day")return s?yd.point(n,e,{target:s}):Ft("bad-target");let r=bd(n,e);return!r||r.max===0?Ft("not-now"):r.done&&n.phase!=="vote"?Ft("done"):r.targets.includes(s)?(n.phase==="vote"?n.votes[e]=s===Qn?Qn:so(s):n.taps[e][n.step.index]=s,n.done[e]=!0,n.touched=i,Ki):Ft("bad-target")},skip(n,e,t,i){let s=bd(n,e);return!s?.canSkip||s.done&&n.phase!=="vote"?Ft("not-now"):(n.phase==="vote"?n.votes[e]=Qn:n.taps[e][n.step.index]=null,n.done[e]=!0,n.touched=i,Ki)},ready(n,e){return n.phase!=="day"?Ft("not-now"):(n.ready[e]=!n.ready[e],Ki)},point(n,e,{target:t}){return n.phase!=="day"?Ft("not-now"):t==null?(delete n.point[e],Ki):n.players.some(i=>i.id!==e&&it(i.id)===t)?(n.point[e]===t?delete n.point[e]:n.point[e]=t,Ki):Ft("bad-target")},say(n,e,t,i,s){if(!ir(n,e,i))return Ft("silenced");let r=v_(t.text);if(!r)return Ft("empty");let o=ka(n,i,{from:e,kind:"say",text:r},Du(n,e,i));return Lu(n,s,o,i),Ki},claim(n,e,t,i,s){if(!ir(n,e,i))return Ft("silenced");let r=TT(n,t);if(!r)return Ft("bad-claim");let o=ka(n,i,{from:e,kind:"claim",...r,text:h_(r,n.players,n.roleNames)},Du(n,e,i));return Lu(n,s,o,i),Ki},whisper(n,e,t,i,s){if(n.phase!=="day"||!ir(n,e,i))return Ft("not-now");if(n.whispered[e])return Ft("used");if(!Ou(n,e,i).includes(t.to))return Ft("bad-target");let r=v_(t.text);if(!r)return Ft("empty");n.whispered[e]=!0;let o=ka(n,i,{from:e,kind:"whisper",to:t.to,text:r},Du(n,e,i));return Lu(n,s,o,i),Ki},clip(n,e,t,i){if(!ir(n,e,i))return Ft("silenced");if(typeof t.clipId!="string"||!t.clipId||t.clipId.length>80)return Ft("bad-clip");let s=Math.min(15e3,Math.max(0,Number(t.ms)||0)),r={from:e,kind:"clip",clipId:t.clipId,ms:s};if(t.to!==void 0&&t.to!==null){if(n.phase!=="day"||n.whispered[e])return Ft("used");if(!Ou(n,e,i).includes(t.to))return Ft("bad-target");n.whispered[e]=!0,r.to=t.to}return ka(n,i,r,Du(n,e,i)),Ki}};function TT(n,{role:e,target:t,targets:i=t?[t]:[],result:s}){if(!n.deck.includes(e))return null;let r=[...n.players.map(c=>it(c.id)),...Qi];if(!Array.isArray(i)||i.length>2||i.some(c=>!r.includes(c)))return null;let o=c=>typeof c=="string"&&Object.hasOwn(ht,c);return s==null||s==="same"||s==="different"||o(s)||Number.isInteger(s)&&s>=0&&s<=n.players.length||Array.isArray(s)&&s.length>0&&s.length<=2&&s.every(o)?{role:e,targets:[...i],...i.length?{target:i[0]}:{},...s!=null?{result:s}:{}}:null}function ET(n){let e=Ms(n,h=>n.now[it(h.id)]),t=Ms(n,h=>n.votes[h.id]??null),{tally:i,peace:s,out:r,shots:o}=r_(t,e,n.moon),{teams:a,winners:c}=o_(e,r),l=Ms(n,()=>0);for(let h of c)l[h]+=uT[mt(e[h])];let u={};for(let{id:h}of n.players)for(let f=0;f<Qs;f++){let d=ld(n.dealt[it(h)],f,T_(n,h)),p=n.taps[h][f];if(!p||!["suspect","sniff","omen"].includes(d))continue;let x=d==="suspect"?Ut(n.dealt[p]):d==="sniff"?i_.includes(n.dealt[p]):r.includes(so(p));(u[h]??=[]).push({kind:d,target:p,hit:x}),x&&(l[h]+=1)}for(let[h,f]of Object.entries(l))n.scores[h]=(n.scores[h]??0)+f;n.result={winners:a,winnerIds:c,out:r,votes:t,tally:i,peace:s,shots:o,final:e,initial:Ms(n,h=>n.dealt[it(h.id)]),pool:Qi.map(h=>n.now[h]),swaps:n.swaps,hunches:u,gained:l,scores:{...n.scores},awards:AT(n,{final:e,votes:t,tally:i,out:r,winners:c,hunches:u})}}function AT(n,{final:e,votes:t,tally:i,out:s,winners:r,hunches:o}){let a=[],c=(u,h,f)=>{f&&a.push({id:u,name:h,player:f})},l=u=>{let h=n.players.map(f=>[u(f.id),f.id]).sort((f,d)=>d[0]-f[0]);return h[0][0]>0&&h[0][0]>h[1][0]?h[0][1]:null};return c("oracle","\u76F4\u89BA\u6700\u6E96",l(u=>(o[u]??[]).filter(h=>h.hit).length)),c("target","\u773E\u77E2\u4E4B\u7684",l(u=>i[u]??0)),c("liar","\u6700\u4F73\u6F14\u6280",l(u=>Ut(e[u])&&r.includes(u)&&!i[u]?1:0)),c("hawk","\u4E00\u7968\u547D\u4E2D",l(u=>Ut(e[t[u]]??"villager")&&s.includes(t[u])&&!Ut(e[u])?1:0)),c("dizzy","\u63DB\u4E86\u53C8\u63DB",l(u=>n.swaps.filter(h=>h.a===it(u)||h.b===it(u)).length-1)),a}function bd(n,e){let t=e in n.done,i=n.players.filter(r=>r.id!==e).map(r=>it(r.id)),s={ability:"look",targets:[],min:0,max:0,canSkip:!1,done:!1,picked:[]};switch(n.phase){case"deal":case"dawn":return s;case"night":{if(n.step.kind!=="tap")return s;let r=n.taps[e][n.step.index];return{ability:La(n,e),targets:xT(n,e),min:1,max:1,canSkip:!0,done:t,picked:r?[r]:[]}}case"day":return{ability:"point",targets:i,min:1,max:1,canSkip:!1,done:!1,picked:n.point[e]?[n.point[e]]:[]};case"vote":{let r=n.votes[e];return{ability:"vote",targets:[...i,Qn],min:1,max:1,canSkip:!0,done:t,picked:r?[r===Qn?Qn:it(r)]:[]}}default:return null}}function CT(n,e){let t=n.dealt[it(e)],i={type:"claim",role:t,targets:[]},[s,r]=n.taps[e],o=c=>n.reveals[e].find(l=>l.kind===c),a=c=>{c&&(i.targets=c.targets,i.result=c.targets.map(l=>c.roles[l]))};if(t==="seer")a(o("see"));else if(t==="thief")a(o("steal"));else if(t==="trickster"&&s&&r)i.targets=[s,r];else if((t==="drunk"||t==="rooster")&&s)i.targets=[s];else if(t==="twins")i.targets=o("partner")?.targets??[];else if(t==="insomniac")i.result=o("self")?.role;else if(t==="bellringer")i.result=o("bells")?.value;else if(t==="alchemist"){let c=o("compare");c&&(i.targets=c.targets,i.result=c.value)}return i.result===void 0&&delete i.result,i}function RT(n,e){let t=[];for(let{hears:i,...s}of n.log)if(!(i&&!i.includes(e)&&!s.to))if(s.to&&s.to!==e&&s.from!==e){let{text:r,clipId:o,ms:a,...c}=s;t.push(c)}else t.push(s);return t}function b_(n,e,t){if(!wd(n,e)||n.phase==="lobby")return null;let i=RT(n,e),s={};for(let l of i)l.kind==="claim"&&(s[l.from]=l.role);let r=n.phase==="result",o=["dawn","day","vote","result"].includes(n.phase),a={...n.known[e],...n.shown},c=l=>E_(n,l,t);return structuredClone({phase:n.phase,now:t,since:n.since,endsAt:n.endsAt,step:n.step,mode:n.mode,moon:n.moon,me:{id:e,role:n.role[e],initial:n.dealt[it(e)],team:mt(n.role[e]),truth:o?CT(n,e):null},deck:n.deck,roleNames:n.roleNames,players:n.players.map(l=>({id:l.id,name:l.name,isBot:l.isBot,known:a[it(l.id)]??null,claim:s[l.id]??null,silenced:c(l.id),silencedUntil:c(l.id)?n.silencedUntil??null:null,ready:!!n.ready[l.id],voted:n.phase==="vote"&&l.id in n.done,fire:Nu(n,l.id,t),lanterns:o?n.lanterns[l.id]??0:null,point:n.point[l.id]?so(n.point[l.id]):null})),pool:Qi.map(l=>({target:l,known:a[l]??null,open:l in n.shown})),prompt:bd(n,e),reveals:n.reveals[e],comms:{canText:ir(n,e,t),canVoice:ir(n,e,t),audience:ir(n,e,t)?Ou(n,e,t):[],whispersLeft:n.phase==="day"&&!n.whispered[e]?1:0},log:i,result:r?n.result:null})}function R_(n){let{state:e}=n,t=e.view?.phase??(e.room?"lobby":"home"),[i,s]=mn(null);Kn(()=>s(null),[t]),Kn(()=>n.scene.setCalm(!!i),[i]);let r={...n,phase:t,sheet:i,setSheet:s};return se`
    ${e.room&&se`<${NT} ...${r} />`}
    ${t==="home"&&se`<${IT} ...${r} />`}
    ${t==="lobby"&&se`<${kT} ...${r} />`}
    ${e.view&&se`<${BT} ...${r} />`}
    ${i==="chat"&&se`<${qT} ...${r} />`}
    ${e.net?.error&&se`<${PT} text=${e.net.error} />`}
    ${e.net?.status==="connecting"&&se`<div class="wait" role="status" aria-label="連線中"><i></i></div>`}`}function PT({text:n}){let[e,t]=mn(!0);return Kn(()=>{t(!0);let i=setTimeout(()=>t(!1),5e3);return()=>clearTimeout(i)},[n]),e&&se`<div class="toast" role="alert">${n}</div>`}function IT({state:n,dispatch:e}){let t=n.inviteCode,[i,s]=mn(n.profile?.name??""),[r,o]=mn(!1),[a,c]=mn(""),l=i.trim()||"\u6751\u6C11",u=h=>h&&e({type:"join",name:l,code:h.trim().toUpperCase()});return se`<div class="home">
    <h1 class="logo" aria-label="月蝕村">${[..."\u6708\u8755\u6751"].map((h,f)=>se`<span style=${`--i:${f}`}>${h}</span>`)}</h1>
    <div class="home-foot">
      ${r?se`<form class="code-in" onSubmit=${h=>{h.preventDefault(),u(a)}}>
            <button type="button" class="mini" aria-label="返回" onClick=${()=>o(!1)}><${pt} name="close" /></button>
            <input autofocus value=${a} onInput=${h=>c(h.target.value)} placeholder="房號" aria-label="房號" autocapitalize="characters" autocomplete="off" spellcheck=${!1} maxlength="12" />
            <button class="mini go" aria-label="進村"><${pt} name="door" /></button>
          </form>`:se`<label class="name-in"><${pt} name="person" /><input value=${i} onInput=${h=>s(h.target.value)} placeholder="你的名字" aria-label="你的名字" maxlength="8" autocomplete="nickname" /></label>
          <div class="row">
            ${t?se`<${Ct} name="door" label="進村" show size="xl" class="main" guide="join" onClick=${()=>u(t)} />`:se`<${Ct} name="play" label="自己玩" show size="lg" guide="solo" onClick=${()=>e({type:"solo",name:l})} />
                <${Ct} name="fire" label="開房間" show size="xl" class="main" guide="create" onClick=${()=>e({type:"create",name:l})} />
                <${Ct} name="door" label="加入" show size="lg" guide="join" onClick=${()=>o(!0)} />`}
          </div>`}
    </div>
    <${Ct} name="help" label="怎麼玩" class="corner" size="sm" guide="guide" onClick=${()=>e({type:"guide"})} />
  </div>`}function kT({state:n,dispatch:e,sheet:t,setSheet:i,scene:s}){let{room:r}=n,o=r.hostId===r.me,a=r.players.length>=3,c=async()=>{if(matchMedia("(pointer: coarse)").matches&&navigator.share&&!r.together)try{await navigator.share({title:"\u6708\u8755\u6751",url:r.invite});return}catch(l){if(l.name==="AbortError")return}i("invite")};return se`
    <div class="top">
      <${Ct} name="close" label="離開" size="sm" onClick=${()=>e({type:"leave"})} />
      ${r.code&&se`<button type="button" class="code" onClick=${()=>i("invite")} aria-label=${`\u623F\u865F ${r.code}\uFF0C\u958B\u555F\u9080\u8ACB`}>${r.code}</button>`}
      ${o?se`<${Ct} name="gear" label="設定" size="sm" onClick=${()=>i("setup")} />`:se`<span class="gap"></span>`}
    </div>
    <div class="dock">
      <${Ct} name="invite" label="邀請" show guide="invite" onClick=${c} />
      ${o?a?se`<${Ct} name="play" label="開始" show size="xl" class="main pulse" guide="start" onClick=${()=>e({type:"start"})} />`:se`<${Ct} name="bot" label="加電腦" show size="xl" class="main" onClick=${()=>e({type:"addBot"})} />`:se`<${Ct} name="chat" label="說話" show size="xl" guide="chat" onClick=${()=>i("chat")} />`}
      ${o&&a?se`<${Ct} name="bot" label="加電腦" show onClick=${()=>e({type:"addBot"})} />`:se`<${Uu} state=${n} dispatch=${e} show />`}
    </div>
    <div class="side">
      ${o&&se`<${Ct} name="chat" label="文字聊天" size="sm" guide="chat" onClick=${()=>i("chat")} />`}
      ${o&&a&&se`<${Uu} state=${n} dispatch=${e} size="sm" />`}
      <${I_} state=${n} dispatch=${e} />
      <${P_} scene=${s} />
    </div>
    ${t==="invite"&&se`<${LT} room=${r} close=${()=>i(null)} />`}
    ${t==="setup"&&se`<${DT} room=${r} dispatch=${e} close=${()=>i(null)} />`}`}function P_({scene:n}){let[e,t]=mn(!1);return Kn(()=>n.onFrame(()=>t(n.shot==="walk")),[n]),e&&se`<${Ct} name="fire" label="回到營火" size="sm" class="warm" onClick=${()=>n.setShot("ring")} />`}function Uu({state:n,dispatch:e,size:t="",show:i,off:s}){let{mic:r,denied:o}=n.voice;return se`<${Ct} name=${r&&!s?"mic":"micOff"} label=${o?"\u9EA5\u514B\u98A8\u88AB\u64CB\u4F4F\u4E86":"\u901A\u8A71"} show=${i} size=${t} on=${r&&!s} class=${o?"denied":""} disabled=${s}
    guide="mic" style=${`--lv:${n.voice.levels[n.view?.me.id??n.room.me]??0}`} onClick=${()=>e({type:"mic",on:!r})} />`}function I_({state:n,dispatch:e}){let t=n.video;return!t||!n.room?.code?null:se`<${Ct} name=${t.active?"camera":"cameraOff"} label="鏡頭" size="sm" on=${t.active} class=${t.denied?"denied":""} guide="camera" onClick=${()=>e({type:"camera",on:!t.active})} />
    ${t.active&&matchMedia("(pointer: coarse)").matches&&se`<${Ct} name="flip" label="切換前後鏡頭" size="sm" onClick=${()=>e({type:"flipCamera"})} />`}`}function Ss({label:n,close:e,children:t,class:i=""}){return Kn(()=>{let s=r=>r.key==="Escape"&&e();return addEventListener("keydown",s),()=>removeEventListener("keydown",s)},[]),se`<div class="shade" onClick=${e}></div>
    <section class=${`sheet ${i}`} role="dialog" aria-label=${n}>
      <button type="button" class="mini x" aria-label="關閉" onClick=${e}><${pt} name="close" /></button>${t}
    </section>`}function LT({room:n,close:e}){let[t,i]=mn(!1),s=Pu(()=>{let o=n_(0,"M");return o.addData(n.invite),o.make(),o.createSvgTag({cellSize:4,margin:0,scalable:!0})},[n.invite]),r=async()=>{try{await navigator.clipboard.writeText(n.invite),i(!0),setTimeout(()=>i(!1),1800)}catch{}};return se`<${Ss} label="邀請朋友" close=${e} class="invite">
    <div class="qr" role="img" aria-label="掃描加入" dangerouslySetInnerHTML=${{__html:s}}></div>
    <strong class="big-code">${n.code}</strong>
    <${Ct} name=${t?"check":"invite"} label=${t?"\u5DF2\u8907\u88FD":"\u8907\u88FD\u9023\u7D50"} show class="main" onClick=${r} />
  </${Ss}>`}function DT({room:n,dispatch:e,close:t}){let i=n.players.length,s=o=>e({type:"settings",mode:n.mode,moon:n.moon,together:n.together,...o}),r=Object.entries(mi).filter(([,o])=>i>=o.minPlayers&&i<=o.maxPlayers);return se`<${Ss} label="設定" close=${t} class="setup">
    <div class="pair">
      ${[[!0,"table","\u540C\u684C"],[!1,"apart","\u9060\u7AEF"]].map(([o,a,c])=>se`<button type="button" class=${`tile ${!!n.together===o?"on":""}`} aria-pressed=${!!n.together===o} onClick=${()=>s({together:o})}><${pt} name=${a} /><b>${c}</b></button>`)}
    </div>
    ${r.length>0&&se`<div class="tiles">
      ${r.map(([o,a],c)=>{let l=n.mode?n.mode===o:c===0;return se`<button type="button" class=${`tile wide ${l?"on":""}`} aria-pressed=${l} onClick=${()=>s({mode:o})}><b>${a.name}</b><small>${a.line}</small></button>`})}
    </div>`}
    <div class="moons">
      ${["random",...Object.keys(Ji)].map(o=>{let a=Ji[o];return se`<button type="button" class=${`tile ${n.moon===o?"on":""}`} aria-pressed=${n.moon===o} disabled=${a&&i<a.minPlayers} onClick=${()=>s({moon:o})}><${pt} name=${a?o:"dice"} /><b>${a?.name??"\u96A8\u6A5F"}</b></button>`})}
    </div>
  </${Ss}>`}function NT({state:n,scene:e,act:t,phase:i,seen:s}){let r=n.view,o=r?.players??n.room.players,a=r?.me.id??n.room.me,c=n.room.hostId,l=Ks();ad(()=>{let p=()=>{for(let x of l.current?.children??[]){let g=e.headOf(x.dataset.id);if(x.style.visibility=g&&!e.flying?"visible":"hidden",!g)continue;let _=Math.max(.72,Math.min(1.15,g.r/30)),y=x.firstElementChild.offsetWidth/2*_+4,b=Math.max(y,Math.min(innerWidth-y,g.x));x.style.transform=`translate(${b}px, ${g.y}px)`,x.style.zIndex=Math.round(g.y),x.style.setProperty("--s",_)}};return p(),e.onFrame(p)},[e]);let u=r?.log??n.lobbyLog,h=r?.comms?.audience,[,f]=mn(0);Kn(()=>{let p=setInterval(()=>f(x=>x+1),1e3);return()=>clearInterval(p)},[]);let d=UT(r,t);return se`<div class="tags" ref=${l}>${o.map(p=>{let x=u.findLast?.(S=>S.from===p.id&&["say","clip",void 0].includes(S.kind)),g=x&&performance.now()-(s.get(x.id)??0)<4200+(x.text?.length??0)*90,_=p.id===a?n.video?.self:n.video?.streams?.[p.id],y=h&&p.id!==a&&i==="day"&&!h.includes(p.id),b=(n.voice.levels[p.id]??0)>.12;return se`<div class=${`tag ${p.id===a?"me":""} ${y?"far":""} ${b?"talk":""} ${p.connected===!1?"lost":""}`} data-id=${p.id} key=${p.id}>
      <div class="stack">
        ${g&&i!=="result"&&se`<div class="say">${x.kind==="clip"?se`<${pt} name="mic" />`:x.text}</div>`}
        ${_&&i!=="night"&&se`<${OT} stream=${_} />`}
        ${i==="result"&&se`<div class="fate"><${Ni} role=${d[p.id]} key=${d[p.id]} class=${t>=3?`team-${ht[d[p.id]]?.team}`:""} />${r.result.scores?.[p.id]?se`<em><${pt} name="star" />${r.result.scores[p.id]}</em>`:null}</div>`}
        ${i!=="result"&&(p.claim||p.lanterns>0||p.silenced)?se`<div class="marks">
          ${p.claim&&se`<${Ni} role=${p.claim} class="claim" />`}
          ${p.lanterns>0&&se`<span class="mark lamp"><${pt} name="lantern" />${p.lanterns}</span>`}
          ${p.silenced&&se`<span class="mark"><${pt} name="micOff" /></span>`}
        </div>`:null}
        <div class="nm" style=${`--c:${e.colorOf(p.id)}`}>${p.name}${p.id===c&&i==="lobby"?se`<${pt} name="fire" />`:null}${i==="vote"&&p.voted||i==="day"&&p.ready?se`<${pt} name="check" />`:null}</div>
      </div>
    </div>`})}${i==="result"&&t>=3&&(r.result.pool??[]).map((p,x)=>se`<div class="tag" data-id=${`c:${x}`} key=${`c:${x}`}><div class="stack"><div class="fate small"><${Ni} role=${p} /></div></div></div>`)}</div>
  ${r&&se`<${FT} v=${r} act=${t} scene=${e} />`}`}function OT({stream:n}){let e=Ks();return Kn(()=>{e.current&&e.current.srcObject!==n&&(e.current.srcObject=n,e.current.play?.().catch(()=>{}))},[n]),se`<video class="cast" ref=${e} muted playsinline autoplay></video>`}function UT(n,e){let[t,i]=mn(0),s=n?.phase==="result"?n.result:null,r=Pu(()=>{if(!s)return[{}];let o={};for(let[l,u]of Object.entries(s.final))o[`p:${l}`]=u;(s.pool??[]).forEach((l,u)=>{o[`c:${u}`]=l});let a=l=>/^[pc]:/.test(l)?l:`p:${l}`,c=[{...o}];for(let l of[...s.swaps??[]].reverse()){let u=a(l.a),h=a(l.b);[o[u],o[h]]=[o[h],o[u]],c.unshift({...o})}return c.map(l=>Object.fromEntries(Object.entries(l).filter(([u])=>u[0]==="p").map(([u,h])=>[u.slice(2),h])))},[s&&JSON.stringify([s.final,s.swaps])]);return Kn(()=>{if(!s||e<2){i(0);return}if(e>=3){i(r.length-1);return}let o=setInterval(()=>i(a=>Math.min(r.length-1,a+1)),1100);return()=>clearInterval(o)},[e,r]),!s||e<2?{}:r[Math.min(t,r.length-1)]}function FT({v:n,act:e,scene:t}){let i=Ks(),s=n.phase==="result"&&e<3?Object.entries(n.result.votes??{}):n.phase==="day"?n.players.filter(r=>r.point).map(r=>[r.id,r.point]):[];return ad(()=>t.onFrame(()=>{for(let r of i.current?.children??[]){let o=t.anchorOf(`p:${r.dataset.a}`),a=r.dataset.b==="peace"?t.anchorOf("peace"):t.anchorOf(`p:${r.dataset.b}`);if(!o||!a||t.flying){r.setAttribute("d","");continue}let c=a.x-o.x,l=a.y-o.y,u=Math.hypot(c,l)||1,h=Math.min(.4,a.r*.9/u),f=a.x-c*h,d=a.y-l*h;r.setAttribute("d",`M${o.x} ${o.y} Q${(o.x+f)/2-l*.16} ${(o.y+d)/2+c*.16-14} ${f} ${d}`)}}),[t]),se`<svg class="lines" aria-hidden="true"><defs><marker id="ev-tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M1 1L9 5L1 9z" /></marker></defs>
    <g ref=${i}>${s.map(([r,o])=>{let a=String(Array.isArray(o)?o[0]:o).replace(/^p:/,"");return se`<path key=${r} data-a=${r} data-b=${a} style=${`stroke:${t.colorOf(r)}`} marker-end="url(#ev-tip)" />`})}</g></svg>`}function BT(n){let{state:e,dispatch:t,send:i,phase:s,setSheet:r,act:o,peeking:a,scene:c}=n,l=e.view,u=l.players.find(f=>f.id===l.me.id)??{},h=l.comms&&!l.comms.canVoice;return se`
    <div class="top">
      <${Ct} name="close" label="離開" size="sm" onClick=${()=>{(s==="result"||zT())&&t({type:"leave"})}} />
      ${s!=="result"&&se`<${HT} v=${l} />`}
      <${Ct} name="help" label="怎麼玩" size="sm" onClick=${()=>r("roles")} />
    </div>
    ${s==="day"&&se`<div class="dock">
      <${Ct} name="chat" label="打字" show guide="chat" disabled=${l.comms&&!l.comms.canText} onClick=${()=>r("chat")} />
      ${e.room.code?se`<${Uu} state=${e} dispatch=${t} size="xl" show off=${h} />`:se`<${C_} state=${e} dispatch=${t} size="xl" show off=${h} />`}
      <${Ct} name="check" label="投票" show on=${!!u.ready} class="yes" guide="ready" onClick=${()=>i({type:"ready"})} />
    </div>
    <div class="side">
      ${e.room.code&&se`<${C_} state=${e} dispatch=${t} size="sm" off=${h} />`}
      <${I_} state=${e} dispatch=${t} /><${P_} scene=${c} />
    </div>`}
    ${s==="result"&&se`<${XT} ...${n} />`}
    ${a&&se`<${GT} v=${l} nameOf=${n.nameOf} scene=${c} />`}
    ${n.sheet==="roles"&&se`<${$T} v=${l} close=${()=>r(null)} />`}`}var A_=0;function zT(){let n=Date.now(),e=n-A_<2500;if(A_=n,!e){let t=document.querySelector(".ev-ui .top .rb");t?.classList.add("sure"),setTimeout(()=>t?.classList.remove("sure"),2500)}return e}function HT({v:n}){let[,e]=mn(0),t=Ks({}),i=`${n.phase}:${n.step?.index}:${n.step?.kind}`;t.current.key!==i&&(t.current={key:i,total:Math.max(1,n.endsAt-n.now)}),t.current.vn!==n.now&&(t.current.vn=n.now,t.current.at=performance.now()),Kn(()=>{let c=setInterval(()=>e(l=>l+1),200);return()=>clearInterval(c)},[]);let s=n.endsAt?Math.max(0,n.endsAt-n.now-(performance.now()-t.current.at)):0,r=Math.max(0,Math.min(1,s/t.current.total)),o=Math.ceil(s/1e3),a={deal:"eye",night:"sleep",dawn:"sun",day:"chat",vote:"tap"}[n.phase];return se`<div class=${`clock ${n.phase==="day"&&o<=10?"soon":""}`} role="timer" aria-label=${`\u5269\u4E0B ${o} \u79D2`}>
    <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="ev-disc"><circle cx="32" cy="32" r="27" /></clipPath></defs>
      <circle cx="32" cy="32" r="30" class="edge" /><circle cx="32" cy="32" r="27" class="lit" />
      <g clip-path="url(#ev-disc)"><circle cx=${32+56*r} cy=${32-10*r} r="28.5" class="dark" /></g></svg>
    <b>${o}</b>
    ${n.phase==="night"&&n.step?se`<span class="steps">${Array.from({length:n.step.total},(c,l)=>se`<i class=${l<n.step.index||l===n.step.index&&n.step.kind!=="open"?"on":""}></i>`)}</span>`:se`<span class="now"><${pt} name=${a} />${n.moon&&n.moon!=="calm"&&Ji[n.moon]?se`<${pt} name=${n.moon} />`:null}</span>`}
  </div>`}function C_({state:n,dispatch:e,size:t,show:i,off:s}){let r=n.recording,o=c=>{s||(c.currentTarget.setPointerCapture?.(c.pointerId),e({type:"clipStart"}))},a=()=>e({type:"clipStop"});return se`<${Ct} name="voice" label=${r?"\u653E\u958B\u9001\u51FA":"\u6309\u4F4F\u9304\u97F3"} show=${i} size=${t} on=${r} disabled=${s} class="rec" guide="clip" onPointerDown=${o} onPointerUp=${a} onPointerCancel=${a} onContextMenu=${c=>c.preventDefault()} />`}function k_({role:n}){let e=Ks();return Kn(()=>{let t=id(n);return e.current.replaceChildren(t.el??t),t.play?.(),()=>t.destroy?.()},[n]),se`<div class="demo" ref=${e}></div>`}var L_=(n,e,t)=>se`<span class="who" style=${`--c:${n.startsWith("p:")?t.colorOf(n):"var(--ev-person)"}`}>${n.startsWith("p:")?e(n):se`<${pt} name="bright" />`}</span>`,VT={see:["seer","\u770B\u7A7F\u4ED6"],steal:["thief","\u5077\u4ED6\u7684\u8EAB\u5206"],swap:["trickster","\u5C0D\u8ABF\u5169\u500B\u4EBA"],compare:["alchemist","\u6BD4\u5C0D\u5169\u500B\u4EBA"],sink:["drunk","\u63DB\u4E00\u9846\u6708\u77F3"],hush:["hushwolf","\u8B93\u4ED6\u9589\u5634"],peek:["eye","\u5077\u770B\u6708\u77F3"],crow:["rooster","\u5929\u4EAE\u7FFB\u958B\u5B83"],suspect:["werewolf","\u8AB0\u662F\u72FC\uFF1F"],sniff:["eye","\u8AB0\u77E5\u9053\u6700\u591A\uFF1F"],omen:["sleep","\u8AB0\u6703\u51FA\u5C40\uFF1F"],lantern:["lantern","\u9001\u4ED6\u4E00\u76DE\u71C8"]};function GT({v:n,nameOf:e,scene:t}){let i=n.me.role,s=n.step?.kind,r=s==="tap"&&VT[n.prompt?.ability],o=n.reveals?.findLast?.(l=>l.kind!=="crow"),a=n.players.filter(l=>l.known&&l.id!==n.me.id).slice(0,5),c;return r?c=se`<${pt} name=${r[0]} /><b>${r[1]}</b>`:o&&o.kind!=="calm"&&(s||n.phase==="dawn")?c=se`<${WT} r=${o} nameOf=${e} scene=${t} />`:(s==="vision"||n.phase==="dawn")&&(c=se`<${pt} name="calm" /><b>一夜無事</b>`),se`<div class="peek">
    ${c?se`<div class="news">${c}</div>`:se`<${Ni} role=${i} full class="hero" />
      <div class="peek-side"><b>${ht[i].name}</b><${k_} role=${i} /><small>${ht[i].line}</small></div>`}
    ${!c&&a.length>0&&se`<div class="known">${a.map(l=>se`<span>${L_(`p:${l.id}`,e,t)}<${Ni} role=${l.known} /></span>`)}</div>`}
  </div>`}function WT({r:n,nameOf:e,scene:t}){let i=s=>n.roles?.[s]??(n.targets.length===1?n.role:null);return se`
    ${n.kind==="bells"&&se`<span class="tally"><${pt} name="swap" /><b class="num">${n.value}</b></span>`}
    ${n.targets?.length>0&&se`<div class="news-row">${n.targets.map(s=>se`<span class="news-one">${i(s)&&se`<${Ni} role=${i(s)} /><b>${ht[i(s)].name}</b>`}${L_(s,e,t)}</span>`)}</div>`}
    ${n.kind==="compare"&&se`<${pt} name=${n.value==="same"?"check":"close"} /><b>${n.value==="same"?"\u540C\u4E00\u908A":"\u4E0D\u540C\u908A"}</b>`}
    ${n.kind==="steal"&&se`<${pt} name="swap" />`}`}function $T({v:n,close:e}){let t=[...new Set(n.deck)],[i,s]=mn(t[0]);return se`<${Ss} label="本局角色" close=${e} class="deck">
    <div class="deck-show"><${k_} role=${i} key=${i} /><b>${ht[i].name}</b><small>${ht[i].line}</small></div>
    <div class="deck-row">${t.map(r=>{let o=n.deck.filter(a=>a===r).length;return se`<button type="button" class=${`dk team-${ht[r].team} ${i===r?"on":""}`} aria-label=${ht[r].name} onClick=${()=>s(r)}><${Ni} role=${r} />${o>1&&se`<em>${o}</em>`}</button>`})}</div>
  </${Ss}>`}function XT({state:n,dispatch:e,act:t}){let i=n.view.result,s=i.winners,r=i.winnerIds?i.winnerIds.includes(n.view.me.id):s.includes(ht[i.final[n.view.me.id]]?.team),o=!n.room.code||n.room.hostId===n.room.me;return t<3?null:se`<div class=${`win team-${s[0]??"none"}`} role="status">
      <span class="win-face"><${pt} name=${{village:"villager",wolf:"werewolf",scapegoat:"scapegoat"}[s[0]]??"peace"} /></span>
      <b>${s.length?`${s.map(a=>wu[a].name).join("\u3001")}\u8D0F\u4E86`:"\u6C92\u6709\u4EBA\u8D0F"}</b>
      ${r&&se`<i class="rays" aria-hidden="true"></i>`}
    </div>
    <div class="dock">${o?se`<${Ct} name="replay" label="再玩一次" show size="xl" class="main pulse" guide="again" onClick=${()=>e({type:"again"})} />`:se`<${Uu} state=${n} dispatch=${e} show size="xl" />`}</div>`}function qT({state:n,dispatch:e,send:t,setSheet:i,scene:s}){let r=n.view,o=r?.log??n.lobbyLog,a=r?.me.id??n.room.me,c=r?.players??n.room.players,l=y=>c.find(b=>b.id===y)?.name??"",[u,h]=mn(""),[f,d]=mn(null),p=Ks();Kn(()=>{p.current?.scrollIntoView({block:"end"})},[o.length]);let x=y=>{y.preventDefault();let b=u.trim();b&&(e(f?{type:"whisper",to:f,text:b}:{type:"chat",text:b}),h(""),d(null))},g=r?.me.truth,_=r?[...new Set(r.deck)]:[];return se`<${Ss} label="對話" close=${()=>i(null)} class="chat">
    <div class="log" aria-live="polite">
      ${o.map(y=>se`<div key=${y.id} class=${`line ${y.from===a?"mine":""} ${y.kind??"say"}`} style=${`--c:${s.colorOf(y.from??"")??"var(--ev-person)"}`}>
        ${y.from&&se`<span class="by">${l(y.from)}</span>`}
        <span class="txt">${y.kind==="whisper"?se`<${pt} name="whisper" />${l(y.to)} ${y.text??""}`:y.kind==="clip"?se`<button type="button" class="clip" onClick=${()=>e({type:"playClip",clipId:y.clipId})}><${pt} name="play" />${Math.ceil((y.ms??1e3)/1e3)}″</button>`:y.kind==="claim"?se`<${Ni} role=${y.role} />${ht[y.role]?.name}`:y.text}</span>
      </div>`)}<span ref=${p}></span>
    </div>
    ${r&&r.phase==="day"&&se`<div class="claims" role="group" aria-label="說自己是">
      ${g?.role&&se`<button type="button" class="dk true" aria-label="說實話" onClick=${()=>t({...g,type:"claim"})}><${pt} name="chat" /></button>`}
      ${_.map(y=>se`<button type="button" class="dk" aria-label=${`\u6211\u662F${ht[y].name}`} onClick=${()=>t({type:"claim",role:y})}><${Ni} role=${y} /></button>`)}
    </div>`}
    ${r&&r.phase==="day"&&r.comms?.whispersLeft>0&&se`<div class="tos" role="group" aria-label="說悄悄話"><${pt} name="whisper" />
      ${c.filter(y=>y.id!==a).map(y=>se`<button type="button" class=${`who ${f===y.id?"on":""}`} aria-pressed=${f===y.id} style=${`--c:${s.colorOf(y.id)}`} onClick=${()=>d(f===y.id?null:y.id)}>${y.name}</button>`)}</div>`}
    <form class="say-in" onSubmit=${x}><input value=${u} onInput=${y=>h(y.target.value)} maxlength="120" aria-label="訊息" placeholder=${f?`\u6084\u6084\u544A\u8A34${l(f)}`:""} enterkeyhint="send" autocomplete="off" />
      <button class="mini go" aria-label="送出"><${pt} name="send" /></button></form>
  </${Ss}>`}var YT={deal:"dusk",night:"night",dawn:"dawn",day:"day",vote:"vote",result:"dawn"};function D_({root:n,dispatch:e}){n.classList.add("ev-ui"),n.innerHTML='<div class="hud"></div><div class="touch"></div><div class="over"></div>';let[t,i,s]=n.children,r=document.getElementById("scene")??document.body.insertBefore(document.createElement("canvas"),n),o=new URLSearchParams(location.search),a=Ag({canvas:r,quality:o.get("quality")??"auto"}),c=null,l={},u=!1,h=null,f=[],d=0,p=[],x=k=>e({type:"act",action:k}),g=k=>a.anchorOf(k),_=Ma({layer:i,anchorOf:g,onCommit(k){b.done("pick"),x(k.length?{type:"pick",targets:k}:{type:"skip"})},onChange(k){f=k,E()}}),y=Sa({layer:i,anchorOf:g,onOpen(){u=!0,h=l.step,L()},onClose(k){u=!1,k>350&&(b.done("peek"),b.done("task")),L()}}),b=wa({layer:i,anchorOf:g}),S=k=>{if(k==="peace")return"\u4ECA\u5929\u4E0D\u6295\u4EFB\u4F55\u4EBA";if(k?.startsWith("c:"))return`\u6708\u77F3 ${+k.slice(2)+1}`;let U=k?.replace(/^p:/,"");return(c?.view?.players??c?.room?.players??[]).find(Y=>Y.id===U)?.name??""};a.onTap(k=>{let U=c?.view;if(U?.phase!=="day"||!k?.startsWith("p:"))return!1;let Y=k.slice(2);return Y===U.me.id?!1:(x({type:"point",target:Y}),b.done("point"),!0)});function E(){let k=c?.view,U=k?.players??c?.room?.players??[],Y=c?.voice?.levels??{},N=k?.phase==="night",Z=U.reduce((H,$)=>(Y[$.id]??0)>(Y[H]??.12)?$.id:H,null)??m();for(let H of U){let $=Y[H.id]??(m()===H.id?.7:0);a.setPerson(H.id,{sleep:N&&!f.includes(`p:${H.id}`)?1:0,talk:$>.08?Math.min(1,$*1.5):0,pop:f.includes(`p:${H.id}`)?1:$>.12?.45:0,raise:H.point||k?.phase==="vote"&&H.voted||k?.phase==="result"&&d>=3&&M(H.id)?1:0,out:k?.result&&d>=1&&k.result.out.includes(H.id)?1:0}),a.lookAt(H.id,H.point??(Z!==H.id?Z:null))}}let M=k=>{let U=c.view.result;return U?.winnerIds?.includes(k)??U?.winners.includes(ht[U.final[k]]?.team)},m=()=>{let k=c?.view?.log?.at(-1)??c?.lobbyLog?.at(-1);return k&&k.from&&(k.kind??"say")==="say"&&performance.now()-(v.get(k.id)??0)<1200+(k.text?.length??0)*110?k.from:null},v=new Map;function T(k){p.forEach(clearTimeout),p=[],d=0;let U=k.result.swaps?.length??0,Y=(N,Z)=>p.push(setTimeout(()=>{d=Z,w(k),E(),L()},N));Y(1900,1),Y(3700,2),Y(5e3+Math.min(U,6)*1100,3)}function w(k){if(d>=3)for(let U of k.players)a.setRole(U.id,k.result.final[U.id],ht[k.result.final[U.id]]?.team)}function R(){let{room:k,view:U}=c,Y=U?.players??k?.players??[],N=U?.phase??(k?"lobby":"home"),Z=N!==l.phase;for(let re of U?.log??c.lobbyLog??[])v.has(re.id)||v.set(re.id,Z&&!l.phase?0:performance.now());k&&a.setPlayers(Y,U?.me.id??k.me),Z&&(a.setSky(YT[N]??"dusk",!l.phase),N==="home"?(a.setShot("home"),a.setPlayers([],null)):a.shot==="home"&&a.setShot("ring"),a.setWalkable(N==="lobby"||N==="day"),N!=="day"&&N!=="lobby"&&a.shot==="walk"&&a.setShot("ring"),(N==="night"||N==="dawn")&&!a.flying&&a.glance(),l.phase==="result"&&Y.forEach(re=>a.setRole(re.id,null)),N==="result"?T(U):(p.forEach(clearTimeout),d=0));let H=innerHeight,$=H<=500;a.setInset({top:($?N==="result"?118:62:N==="result"?230:150)/H,bottom:($?8:(N==="night"||N==="vote"?112:172)+(H<=700&&innerWidth<H&&(N==="day"||N==="lobby")?52:0))/H,side:$?.24:.05}),a.setStones(N==="night"||N==="result");let ee=N==="night"&&(U.step?.kind??"tap")==="tap"||N==="vote"?U.prompt:null,he=`${N}:${U?.step?.index??0}`,Te=ee&&N==="night"?[...Y.filter(re=>re.id!==U.me.id).map(re=>`p:${re.id}`),"c:0","c:1","c:2"].filter(re=>!ee.targets.includes(re)):[];_.update({prompt:ee,turn:he,live:N==="vote",labelOf:S,selected:ee?.picked,decoys:Te});let G=U&&`p:${U.me.id}`;U&&N!=="result"&&!(ee?.targets??[]).includes(G)?y.show(G,"\u6309\u4F4F\u770B\u81EA\u5DF1\u7684\u8EAB\u5206"):(y.hide(),u=!1),N==="deal"||U?.step?.kind==="open"||U?.step?.kind==="vision"?b.hint("peek",G,"hold"):N==="night"&&ee&&!ee.done&&h!==he&&!f.length?b.hint("task",G,"hold"):ee&&!ee.done?b.hint("pick",[...ee.targets,...Te].filter(re=>re!=="peace").sort(),"tap"):N==="day"?b.hint("point",U.players.filter(re=>re.id!==U.me.id).map(re=>`p:${re.id}`),"tap"):b.clear(),n.dataset.phase=N,l={phase:N,step:he}}function L(){c&&Eh(se`<${R_} state=${c} dispatch=${e} send=${x} scene=${a} act=${d} peeking=${u} nameOf=${S} seen=${v} over=${s} />`,t)}let I=setInterval(()=>{c&&E()},250);return{render(k){c=k,R(),E(),L()},anchorOf:g,setHighlight(k){f=k,E()},scene:a,destroy(){clearInterval(I),p.forEach(clearTimeout),_.destroy(),y.destroy(),b.destroy(),Eh(null,t),a.destroy()}}}var ti=class{#e=new Map;on(e,t){return this.#e.has(e)||this.#e.set(e,new Set),this.#e.get(e).add(t),()=>this.off(e,t)}off(e,t){this.#e.get(e)?.delete(t)}emit(e,t){for(let i of[...this.#e.get(e)??[]])try{i(t)}catch(s){console.error(`[net] "${e}" \u7684\u76E3\u807D\u51FD\u5F0F\u51FA\u932F`,s)}}},Fu={"room-not-found":"\u627E\u4E0D\u5230\u9019\u500B\u623F\u9593\uFF0C\u8ACB\u78BA\u8A8D\u623F\u865F\uFF0C\u6216\u8ACB\u623F\u4E3B\u91CD\u65B0\u6574\u7406\u3002","signal-failed":"\u9023\u4E0D\u4E0A\u914D\u5C0D\u670D\u52D9\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","connect-failed":"\u627E\u5230\u623F\u9593\u4E86\uFF0C\u4F46\u7121\u6CD5\u548C\u623F\u4E3B\u5EFA\u7ACB\u9023\u7DDA\u3002\u8ACB\u63DB\u4E00\u500B\u7DB2\u8DEF\u518D\u8A66\u3002","code-taken":"\u9019\u500B\u623F\u9593\u6B63\u5728\u53E6\u4E00\u500B\u5206\u9801\u958B\u8457\u3002",full:"\u623F\u9593\u5DF2\u7D93\u6EFF\u4E86\u3002","in-progress":"\u9019\u4E00\u5C40\u5DF2\u7D93\u958B\u59CB\uFF0C\u8ACB\u7B49\u4E0B\u4E00\u5C40\u3002",version:"\u904A\u6232\u7248\u672C\u4E0D\u540C\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406\u7DB2\u9801\u3002",removed:"\u4F60\u5DF2\u7D93\u88AB\u79FB\u51FA\u9019\u500B\u623F\u9593\u3002",replaced:"\u4F60\u5728\u53E6\u4E00\u500B\u5206\u9801\u9032\u5165\u4E86\u540C\u4E00\u500B\u623F\u9593\u3002","host-left":"\u623F\u4E3B\u5DF2\u7D93\u95DC\u9589\u623F\u9593\u3002",left:"\u4F60\u5DF2\u7D93\u96E2\u958B\u623F\u9593\u3002",closed:"\u623F\u9593\u5DF2\u7D93\u95DC\u9589\u3002",silenced:"\u4F60\u73FE\u5728\u4E0D\u80FD\u8AAA\u8A71\u6216\u6253\u5B57\u3002","chat-off":"\u73FE\u5728\u4E0D\u80FD\u804A\u5929\u3002","whisper-off":"\u73FE\u5728\u4E0D\u80FD\u50B3\u5BC6\u8A9E\u3002","bad-target":"\u73FE\u5728\u4E0D\u80FD\u50B3\u7D66\u9019\u4F4D\u73A9\u5BB6\u3002","too-fast":"\u50B3\u5F97\u592A\u5FEB\u4E86\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u3002","too-long":"\u5167\u5BB9\u592A\u9577\u4E86\u3002",empty:"\u6C92\u6709\u5167\u5BB9\u53EF\u4EE5\u50B3\u9001\u3002","host-error":"\u623F\u4E3B\u7AEF\u8655\u7406\u6642\u767C\u751F\u932F\u8AA4\u3002","mic-denied":"\u9EA5\u514B\u98A8\u6C92\u6709\u53D6\u5F97\u6388\u6B0A\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","mic-missing":"\u627E\u4E0D\u5230\u9EA5\u514B\u98A8\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","mic-failed":"\u9EA5\u514B\u98A8\u7121\u6CD5\u4F7F\u7528\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","camera-denied":"\u93E1\u982D\u6C92\u6709\u53D6\u5F97\u6388\u6B0A\u3002","camera-missing":"\u627E\u4E0D\u5230\u93E1\u982D\u3002","camera-failed":"\u93E1\u982D\u7121\u6CD5\u4F7F\u7528\uFF0C\u53EF\u80FD\u6B63\u88AB\u5176\u4ED6\u7A0B\u5F0F\u5360\u7528\u3002","camera-full":"\u540C\u6642\u958B\u93E1\u982D\u7684\u4EBA\u5DF2\u9054\u4E0A\u9650\u3002",unsupported:"\u9019\u500B\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u9304\u97F3\u3002"},_n=class extends Error{constructor(e){super(Fu[e]??e),this.name="NetError",this.code=e}},Bu=n=>new Promise(e=>setTimeout(e,n)),N_="ABCDEFGHJKMNPQRSTUVWXYZ23456789",O_=5;function $n(n,e="abcdefghijklmnopqrstuvwxyz0123456789"){let t="";for(;t.length<n;)for(let i of crypto.getRandomValues(new Uint8Array(n*2)))i<256-256%e.length&&t.length<n&&(t+=e[i%e.length]);return t}var U_=()=>$n(O_,N_);function sr(n){let e=String(n??"").toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===O_&&[...e].every(t=>N_.includes(t))?e:null}function zu(n){return[...String(n??"").replace(/[\p{C}\s]+/gu," ").trim()].slice(0,12).join("")||"\u65C5\u4EBA"}function Td(n){return String(n??"").replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]+/gu," ").trim()}function Ed(n,e){if(!n||typeof n!="object"||Array.isArray(n))return null;let t=JSON.stringify(n);return t.length<=e?JSON.parse(t):null}function Ad(n,e){try{return JSON.parse(globalThis[n].getItem(e))}catch{return null}}function ro(n,e,t){try{return t==null?globalThis[n].removeItem(e):globalThis[n].setItem(e,JSON.stringify(t)),!0}catch{return!1}}var Hu=Object.freeze({voice:!0,video:!0,chat:!0,whisper:!0,silenced:[],groups:null});function Vu(n,e=Hu){let t={...e,...n},i=s=>Array.isArray(s)?s.map(String):[];return{voice:!!t.voice,video:!!t.video,chat:!!t.chat,whisper:!!t.whisper,silenced:i(t.silenced),groups:Array.isArray(t.groups)&&t.groups.length?t.groups.map(i):null}}function rr(n,e,t){return e===t||!n.groups||n.groups.some(i=>i.includes(e)&&i.includes(t))}function Gu(n,e){return n.voice&&!n.silenced.includes(e)}function Wu(n,e,t){return n.video&&rr(n,e,t)}function Cd(n,e,t){return Gu(n,e)&&rr(n,e,t)}var Rd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return ZT(e).buffer}};function ZT(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function kd(n){return new Pd(n).unpack()}function Ld(n){let e=new Id,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Pd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Id=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Rd,this._textEncoder=new TextEncoder}};var B_=!0,z_=!0;function oo(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Oi(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Da("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function H_(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(B_=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function V_(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(z_=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Da(){if(typeof window=="object"){if(B_)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ao(n,e){z_&&console.warn(n+" is deprecated, please use "+e+" instead.")}function G_(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(oo(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(oo(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(oo(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=oo(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function F_(n){return Object.prototype.toString.call(n)==="[object Object]"}function Nd(n){return F_(n)?Object.keys(n).reduce(function(e,t){let i=F_(n[t]),s=i?Nd(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Dd(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Dd(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Dd(n,n.get(s),t)})}))}function Od(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Dd(n,a,s)})}),s}var qu={};Ka(qu,{fixNegotiationNeeded:()=>Vd,shimAddTrackRemoveTrack:()=>Hd,shimAddTrackRemoveTrackWithNative:()=>$_,shimGetSendersWithDtmf:()=>Bd,shimGetUserMedia:()=>$u,shimMediaStream:()=>Ud,shimOnTrack:()=>Fd,shimPeerConnection:()=>Xu,shimSenderReceiverGetStats:()=>zd});var W_=Da;function $u(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(p=>p.kind==="videoinput");let d=f.find(p=>h.some(x=>p.label.toLowerCase().includes(x)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),W_("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return W_("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(r(h))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function Ud(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Fd(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Oi(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Bd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function zd(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Od(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Oi(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Od(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function $_(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Hd(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return $_(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let p=this._streams[h.id];if(p)p.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([u]);this._streams[h.id]=x,this._reverseStreams[x.id]=h,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],p=l._streams[d.id];h=h.replace(new RegExp(p.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function o(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],p=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[p=>{let x=r(this,p);f[0].apply(null,[x])},p=>{f[1]&&f[1].apply(null,p)},arguments[2]]):u.apply(this,arguments).then(p=>r(this,p))}};n.RTCPeerConnection.prototype[l]=h[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(x=>u.track===x)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Xu(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Vd(n,e){e.version>102||Oi(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var ju={};Ka(ju,{shimAddTransceiver:()=>Zd,shimCreateAnswer:()=>Kd,shimCreateOffer:()=>Jd,shimGetDisplayMedia:()=>X_,shimGetParameters:()=>jd,shimGetStats:()=>Wd,shimGetUserMedia:()=>Yu,shimOnTrack:()=>Gd,shimPeerConnection:()=>Zu,shimRTCDataChannel:()=>Yd,shimReceiverGetStats:()=>Xd,shimRemoveStream:()=>qd,shimSenderGetStats:()=>$d});function Yu(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){ao("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function X_(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Gd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Zu(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Wd(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function $d(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Xd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Oi(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function qd(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ao("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Yd(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Zd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function jd(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Jd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Kd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Ju={};Ka(Ju,{shimAudioContext:()=>op,shimCallbacksAPI:()=>tp,shimConstraints:()=>q_,shimCreateOfferLegacy:()=>rp,shimGetUserMedia:()=>np,shimLocalStreamsAPI:()=>Qd,shimRTCIceServerUrls:()=>ip,shimRemoteStreamsAPI:()=>ep,shimTrackEventTransceiver:()=>sp});function Qd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function ep(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function tp(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let a=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=a,a=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=a,a=function(c,l,u){let h=o.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=a}function np(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(q_(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function q_(n){return n&&n.video!==void 0?Object.assign({},n,{video:Nd(n.video)}):n}function ip(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ao("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function sp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function rp(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function op(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var lp={};Ka(lp,{removeExtmapAllowMixed:()=>eh,shimAddIceCandidateNullOrEmpty:()=>Fa,shimConnectionState:()=>Qu,shimMaxMessageSize:()=>Oa,shimParameterlessSetLocalDescription:()=>Ba,shimRTCIceCandidate:()=>Na,shimRTCIceCandidateRelayProtocol:()=>Ku,shimSendThrowTypeError:()=>Ua});var co=Xp(cp());function Na(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=co.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Oi(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Ku(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Oi(n,"icecandidate",e=>{if(e.candidate){let t=co.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Oa(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=co.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let u=co.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=co.default.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),u=r(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return o.apply(this,arguments)}}function Ua(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Oi(n,"datachannel",s=>(t(s.channel,s.target),s))}function Qu(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function eh(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Fa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ba(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var jT=Xp(cp());function Y_({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Da,i=G_(n),s={browserDetails:i,commonShim:lp,extractVersion:oo,disableLog:H_,disableWarnings:V_,sdp:jT};switch(i.browser){case"chrome":if(!qu||!Xu||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=qu,Fa(n,i),Ba(n,i),$u(n,i),Ud(n,i),Xu(n,i),Fd(n,i),Hd(n,i),Bd(n,i),zd(n,i),Vd(n,i),Na(n,i),Ku(n,i),Qu(n,i),Oa(n,i),Ua(n,i),eh(n,i);break;case"firefox":if(!ju||!Zu||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=ju,Fa(n,i),Ba(n,i),Yu(n,i),Zu(n,i),Wd(n,i),Gd(n,i),qd(n,i),$d(n,i),Xd(n,i),Yd(n,i),Zd(n,i),jd(n,i),Jd(n,i),Kd(n,i),Na(n,i),Qu(n,i),Oa(n,i),Ua(n,i);break;case"safari":if(!Ju||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Ju,Fa(n,i),Ba(n,i),ip(n,i),rp(n,i),tp(n,i),Qd(n,i),ep(n,i),sp(n,i),np(n,i),op(n,i),Na(n,i),Ku(n,i),Oa(n,i),Ua(n,i),eh(n,i);break;default:t("Unsupported browser!");break}return s}var JT=Y_({window:typeof window>"u"?void 0:window}),up=JT;function ar(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var nh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function KT(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var hp=up.default||up,za=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return hp.browserDetails.browser}getVersion(){return hp.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=hp.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},QT=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),j_=()=>Math.random().toString(36).slice(2),Z_={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},fp=class extends nh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Z_,this.browser=za.getBrowser(),this.browserVersion=za.getVersion(),this.pack=Ld,this.unpack=kd,this.supports=(function(){let t={browser:za.isBrowserSupported(),webRTC:za.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Z_),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!za.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=QT,this.randomToken=j_}},kn=new fp,eE="PeerJS: ";var dp=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[eE,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},De=new dp,yp={},tE=Object.prototype.hasOwnProperty,Tn="~";function Va(){}Object.create&&(Va.prototype=Object.create(null),new Va().__proto__||(Tn=!1));function nE(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function J_(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new nE(t,i||n,s),o=Tn?Tn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function th(n,e){--n._eventsCount===0?n._events=new Va:delete n._events[e]}function vn(){this._events=new Va,this._eventsCount=0}vn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)tE.call(t,i)&&e.push(Tn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};vn.prototype.listeners=function(e){var t=Tn?Tn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};vn.prototype.listenerCount=function(e){var t=Tn?Tn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};vn.prototype.emit=function(e,t,i,s,r,o){var a=Tn?Tn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,s);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};vn.prototype.on=function(e,t,i){return J_(this,e,t,i,!1)};vn.prototype.once=function(e,t,i){return J_(this,e,t,i,!0)};vn.prototype.removeListener=function(e,t,i,s){var r=Tn?Tn+e:e;if(!this._events[r])return this;if(!t)return th(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&th(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:th(this,r)}return this};vn.prototype.removeAllListeners=function(e){var t;return e?(t=Tn?Tn+e:e,this._events[t]&&th(this,t)):(this._events=new Va,this._eventsCount=0),this};vn.prototype.off=vn.prototype.removeListener;vn.prototype.addListener=vn.prototype.on;vn.prefixed=Tn;vn.EventEmitter=vn;yp=vn;var cr={};ar(cr,"ConnectionType",()=>Ts);ar(cr,"PeerErrorType",()=>Xt);ar(cr,"BaseConnectionErrorType",()=>pp);ar(cr,"DataConnectionErrorType",()=>bp);ar(cr,"SerializationType",()=>lh);ar(cr,"SocketEventType",()=>ws);ar(cr,"ServerMessageType",()=>xn);var Ts=(function(n){return n.Data="data",n.Media="media",n})({}),Xt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),pp=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),bp=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),lh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ws=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),xn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),K_="1.5.5",mp=class extends yp.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+K_),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),De.log("Server message received:",r)}catch{De.log("Invalid server message",s.data);return}this.emit(ws.Message,r)},this._socket.onclose=s=>{this._disconnected||(De.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ws.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:xn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ws.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ih=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ts.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:xn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(pp.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(pp.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=o=>{De.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},De.log("Listening for remote stream"),e.ontrack=o=>{De.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===Ts.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ts.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:xn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Xt.WebRTC,s),De.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Xt.WebRTC,i),De.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:xn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Xt.WebRTC,s),De.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Xt.WebRTC,i),De.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;De.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Xt.WebRTC,o),De.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Xt.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},sh=class extends yp.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new gp(`${e}`,t))}},gp=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},rh=class extends sh{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},oh=class n extends rh{static#e=this.ID_PREFIX="mc_";get type(){return Ts.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+kn.randomToken(),this._negotiator=new ih(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case xn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case xn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},_p=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",K_),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==kn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===kn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ah=class n extends rh{static#e=this.ID_PREFIX="dc_";static#i=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ts.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+j_(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ih(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(bp.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case xn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case xn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Ga=class extends ah{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ah.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ha=class extends Ga{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new nh,this.serialization=lh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=kd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=KT(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Ld(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},xp=class extends Ga{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=lh.None}},vp=class extends Ga{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=kn.chunkedMTU){this.emitError(bp.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=lh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var ch=class n extends sh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:xp,json:vp,binary:Ha,"binary-utf8":Ha,default:Ha},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:kn.CLOUD_HOST,port:kn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:kn.randomToken(),config:kn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==kn.CLOUD_HOST?this._options.secure=kn.isSecure():this._options.host==kn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new _p(t),this._socket=this._createServerConnection(),!kn.supports.audioVideo&&!kn.supports.data){this._delayedAbort(Xt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!kn.validateId(i)){this._delayedAbort(Xt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Xt.ServerError,s))}_createServerConnection(){let e=new mp(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ws.Message,t=>{this._handleMessage(t)}),e.on(ws.Error,t=>{this._abort(Xt.SocketError,t)}),e.on(ws.Disconnected,()=>{this.disconnected||(this.emitError(Xt.Network,"Lost connection to server."),this.disconnect())}),e.on(ws.Close,()=>{this.disconnected||this._abort(Xt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case xn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case xn.Error:this._abort(Xt.ServerError,i.msg);break;case xn.IdTaken:this._abort(Xt.UnavailableID,`ID "${this.id}" is taken`);break;case xn.InvalidKey:this._abort(Xt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case xn.Leave:De.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case xn.Expire:this.emitError(Xt.PeerUnavailable,`Could not connect to peer ${s}`);break;case xn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),De.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ts.Media){let c=new oh(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Ts.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{De.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){De.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Xt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Xt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new oh(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Xt.ServerError,t))}};var Wa=class extends ti{#e;#i;#n;#t=0;#o=!1;#r=!1;peer=null;online=!1;constructor(e,t){super(),this.#e=e,this.#i=t,this.wake=()=>{this.online||(this.#t=0,this.#s(0))},addEventListener("online",this.wake)}get id(){return this.online?this.peer.id:null}async open(e=12e3){this.#u();try{await this.waitOpen(e,!0)}catch(t){throw this.close(),t}return this}waitOpen(e,t=!1){return this.online?Promise.resolve():new Promise((i,s)=>{let r=[],o=(c,l)=>{clearTimeout(a),r.forEach(u=>u()),c(l)},a=setTimeout(()=>o(s,new _n("signal-failed")),e);r.push(this.on("open",()=>o(i))),t&&r.push(this.on("fatal",c=>o(s,new _n(c))))})}#u(){let e=new ch(this.#e(),{debug:0,...this.#i});this.peer=e;let t=s=>r=>{this.peer===e&&!this.#o&&s(r)};e.on("open",t(s=>{this.online=this.#r=!0,this.#t=0,this.emit("open",s)})),e.on("connection",t(s=>this.emit("connection",s))),e.on("call",t(s=>this.emit("call",s))),e.on("error",t(s=>{s.type==="peer-unavailable"?this.emit("peer-unavailable",s):this.#r||this.emit("fatal",s.type==="unavailable-id"?"code-taken":"signal-failed")}));let i=t(()=>{this.online&&(this.online=!1,this.emit("offline")),this.#r&&this.#s()});e.on("disconnected",i),e.on("close",i)}#s(e=Math.min(1e3*2**this.#t++,15e3)){clearTimeout(this.#n),this.#n=setTimeout(()=>{this.#o||this.online||!this.#r||(this.peer.destroyed?this.#u():this.peer.disconnected&&this.peer.reconnect())},e)}close(){this.#o=!0,this.online=!1,clearTimeout(this.#n),removeEventListener("online",this.wake),this.peer?.destroy()}};var iE="@sapphi-red/web-noise-suppressor/noise-gate",iI=class extends AudioWorkletNode{constructor(n,{openThreshold:e,closeThreshold:t=e,holdMs:i,maxChannels:s}){super(n,iE,{processorOptions:{openThreshold:e,closeThreshold:t,holdMs:i,maxChannels:s}})}};var sE="@sapphi-red/web-noise-suppressor/gtcrn",sI=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,sE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var rE="@sapphi-red/web-noise-suppressor/rnnoise",Q_=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,rE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var oE="@sapphi-red/web-noise-suppressor/speex",rI=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,oE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var nx=()=>new URL("./assets/voice/",document.baseURI).href,uh,ex=new WeakSet;async function tx(n){let e=await fetch(nx()+n);if(!e.ok)throw new Error(`${n}: ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))throw new Error(`${n} \u7121\u6CD5\u5728\u9019\u500B\u700F\u89BD\u5668\u57F7\u884C`);return t}async function ix(n){if(ex.has(n))return!0;if(!n.audioWorklet||n.sampleRate!==48e3)return!1;try{return uh??=tx("rnnoise_simd.wasm").catch(()=>tx("rnnoise.wasm")),await Promise.all([uh,n.audioWorklet.addModule(`${nx()}rnnoise-worklet.js`)]),ex.add(n),!0}catch(e){return uh=void 0,console.warn("[net] AI \u53BB\u96DC\u97F3\u6C92\u6709\u8F09\u5165\uFF0C\u6539\u7528\u700F\u89BD\u5668\u5167\u5EFA\u7684\u8655\u7406",e),!1}}async function sx(n,e){let t=new Q_(n,{maxChannels:1,wasmBinary:await uh}),i=n.createMediaStreamDestination();i.channelCount=1,t.connect(i);let s=!1;return{track:i.stream.getAudioTracks()[0],node:t,run(r){r!==s&&(s=r,r?e.connect(t):e.disconnect(t))},stop(){this.run(!1),t.disconnect(),t.destroy()}}}var aE=15e3,cE=15e3,lE=6e3,uE=n=>({audio:{echoCancellation:"all",noiseSuppression:!n,autoGainControl:!0,channelCount:1}});function Mp(n){return n?.name==="NotAllowedError"||n?.name==="SecurityError"?"mic-denied":n?.name==="NotFoundError"||n?.name==="OverconstrainedError"?"mic-missing":"mic-failed"}var hh=class extends ti{joined=!1;muted=!1;deafened=!1;levels={};#e;#i=null;#n=null;#t=null;#o=null;#r=null;#u=null;#s=new Map;#l=new Map;#g=new Map;#h=new Set;#a=[];#c=null;#p=!1;#f={};#d=!1;#_=0;constructor(e){super(),this.#e=e}get hasMic(){return!!this.#i}get live(){return this.joined&&!!this.#i&&!this.muted&&Gu(this.#e.comms,this.#e.id)}get cleaning(){return!!this.#n&&this.#t?.state==="running"}get peers(){return Object.fromEntries([...this.#s].map(([e,t])=>[e,t.state]))}attach(){this.#p=!0;let{signal:e}=this.#e;e.on("call",t=>{t.metadata?.kind!=="video"&&this.#T(t)}),e.on("open",()=>this.#v()),this.#e.on("players",()=>this.#v()),this.#e.on("comms",()=>this.#m())}async join({mic:e=!0}={}){if(!this.#p)return{ok:!1,error:"closed"};this.#y();let t=this.#_,i;if(e&&!this.#i)try{let s=this.#t,r=await ix(s),o=await navigator.mediaDevices.getUserMedia(uE(r));if(t!==this.#_)return o.getTracks().forEach(a=>a.stop()),{ok:!1,error:"left"};await this.#C(o,r)}catch(s){i=Mp(s)}return t!==this.#_?{ok:!1,error:"left"}:(this.joined=!0,this.#a.length||(this.#a=[setInterval(()=>this.#v(),2e3),setInterval(()=>this.#P(),200)]),this.announce(),this.#m(),this.#v(),this.emit("state",this.#x()),{ok:!0,mic:this.hasMic,...i&&{error:i}})}leave(){this.#_++,this.#a.forEach(clearInterval),this.#a=[];for(let e of[...this.#s.keys()])this.#S(e);this.#l.clear(),this.#h.clear(),this.#i?.stop(),this.#n?.stop(),this.#n=this.#i=this.#r=this.#o=null,this.#t?.close().catch(()=>{}),this.#t=null,this.#c?.remove(),this.#c=null,this.levels={},this.joined&&(this.joined=!1,this.announce(),this.emit("state",this.#x()))}setMuted(e){this.muted=!!e,this.#m(),this.announce(),this.emit("state",this.#x())}setDeafened(e){this.deafened=!!e,this.#m(),this.emit("state",this.#x())}setVolume(e,t){this.#g.set(e,Math.min(1,Math.max(0,t))),this.#m()}resume(){this.#d=!1,this.#t?.resume().catch(()=>{});for(let e of this.#s.values())this.#E(e)}announce(){if(!this.#p||this.#e.status==="closed")return;let e=this.joined?this.#i?this.muted?"muted":"mic":"listen":null;(e||this.#e.me?.voice)&&this.#e.setVoiceState(e)}#x(){return{joined:this.joined,mic:this.hasMic,cleaning:this.cleaning,muted:this.muted,deafened:this.deafened,live:this.live}}#y(){if(this.#t){this.#t.resume().catch(()=>{});return}try{this.#t=new AudioContext({sampleRate:48e3,latencyHint:"interactive"})}catch{this.#t=new AudioContext}this.#t.onstatechange=()=>this.#m(),this.#t.resume().catch(()=>{}),this.#o=this.#t.createMediaStreamDestination().stream.getAudioTracks()[0],this.#c=document.createElement("div"),this.#c.hidden=!0,document.body.append(this.#c)}async#C(e,t){let i=e.getAudioTracks()[0];this.#i=i,this.#r=this.#t.createAnalyser(),this.#r.fftSize=512,this.#u=new Float32Array(this.#r.fftSize);let s=this.#t.createMediaStreamSource(e);if(t)try{let r=await sx(this.#t,s);if(this.#i!==i)return r.stop();this.#n=r,r.node.connect(this.#r)}catch(r){console.warn("[net] AI \u53BB\u96DC\u97F3\u555F\u52D5\u5931\u6557",r)}this.#n||s.connect(this.#r),i.addEventListener("ended",async()=>{this.#i===i&&(this.#n?.stop(),this.#n=this.#i=this.#r=null,this.#m(),await this.join())})}#v(){if(!this.joined)return;let{players:e,id:t,signal:i}=this.#e,s=new Map(e.filter(r=>r.id!==t&&!r.isBot).map(r=>[r.id,r]));for(let[r,o]of this.#s){let a=s.get(r);(!a||a.online&&(!a.voice||a.peerId!==o.peerId))&&this.#S(r)}for(let r of[...this.#h])this.#T(r);if(i.online)for(let[r,o]of s){if(!o.voice||!o.peerId||this.#s.has(r)||t>r||(this.#l.get(r)?.at??0)>Date.now())continue;let a=i.peer.call(o.peerId,this.#b(r));a&&this.#R(r,a)}}#T(e){let t=this.#e.players.find(i=>i.peerId===e.peer&&i.id!==this.#e.id);if(!this.joined||!t){this.#h.has(e)||(this.#h.add(e),setTimeout(()=>{this.#h.delete(e)&&e.close()},8e3));return}if(this.#h.delete(e),t.id>this.#e.id)return e.close();this.#S(t.id),e.answer(this.#b(t.id)),this.#R(t.id,e)}#b(e){return new MediaStream([this.#M(e)??this.#o])}#M(e){return this.live&&rr(this.#e.comms,this.#e.id,e)?this.cleaning?this.#n.track:this.#i:this.#o}#R(e,t){let i={id:e,call:t,peerId:t.peer,state:"connecting",audio:null};this.#s.set(e,i);let s=t.peerConnection,r=()=>{if(this.#s.get(e)!==i)return;this.#S(e);let a=(this.#l.get(e)?.tries??0)+1;this.#l.set(e,{tries:a,at:Date.now()+Math.min(1e3*2**a,aE)}),this.emit("peers",{...this.peers,...a>=3&&{[e]:"failed"}})};i.setup=setTimeout(r,cE),t.on("stream",a=>{if(this.#s.get(e)!==i||i.audio)return;let c=document.createElement("audio");c.autoplay=!0,c.setAttribute("playsinline",""),c.srcObject=a,this.#c.append(c),i.audio=c,this.#m(),this.#E(i)}),t.on("close",r),t.on("error",r);let o=()=>{let a=s.iceConnectionState;clearTimeout(i.drop),a==="connected"||a==="completed"?(clearTimeout(i.setup),this.#l.delete(e),i.state="connected",this.#m(),this.emit("peers",this.peers)):a==="failed"||a==="closed"?r():a==="disconnected"&&(i.drop=setTimeout(r,lE))};s?.addEventListener("iceconnectionstatechange",o),this.emit("peers",this.peers)}#S(e){let t=this.#s.get(e);t&&(this.#s.delete(e),clearTimeout(t.setup),clearTimeout(t.drop),t.audio&&(t.audio.srcObject=null,t.audio.remove()),t.call.close(),this.#w(e,0),this.emit("peers",this.peers))}#E(e){e.audio?.play().catch(t=>{t.name!=="NotAllowedError"||this.#d||(this.#d=!0,this.emit("blocked"))})}#m(){let{comms:e,id:t}=this.#e;this.#i&&(this.#i.enabled=this.live),this.#n&&(this.#n.track.enabled=this.live,this.#n.run(this.live));for(let[i,s]of this.#s){let r=s.call.peerConnection?.getSenders()[0],o=this.#M(i);if(r&&o&&r.track!==o&&r.replaceTrack(o).catch(()=>{}),s.audio){let a=this.#g.get(i)??1;s.audio.volume=a,s.audio.muted=this.deafened||a===0||!Cd(e,i,t)}}}#P(){if(this.#r){this.#r.getFloatTimeDomainData(this.#u);let e=0;for(let t of this.#u)e+=t*t;this.#w(this.#e.id,this.live?Math.sqrt(e/this.#u.length)*2:0)}for(let[e,t]of this.#s){let s=t.call.peerConnection?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel??0;this.#w(e,t.audio&&!t.audio.muted?s:0)}}#w(e,t){let i=Date.now(),s=Math.min(1,t);s>.02&&(this.#f[e]=i+350);let r=s>0&&i<(this.#f[e]??0),o=this.levels[e]??0,a=r?Math.max(.05,Math.round(s*100)/100):0;o!==a&&(this.levels={...this.levels,[e]:a},this.emit("speaking",this.levels))}};var Sp=8,ax=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,hE=ax?500:1e3,rx=ax?12:15,fE=15e3,fh=class extends ti{self=null;streams={};#e;#i="user";#n=new Map;#t=new Map;#o=new Map;#r=new Set;#u;#s=0;#l=!1;constructor(e){super(),this.#e=e,this.onVisible=()=>this.#h()}get active(){return!!this.self}attach(){this.#l=!0;let{signal:e}=this.#e;e.on("call",t=>{t.metadata?.kind==="video"&&this.#p(t)}),e.on("open",()=>this.#c()),this.#e.on("players",()=>this.#c()),this.#e.on("comms",()=>this.#c())}async start(){if(!this.#l)return{ok:!1,error:"closed"};if(this.self)return{ok:!0};let e=++this.#s;if(this.#e.players.filter(r=>r.camera&&r.id!==this.#e.id).length>=Sp)return{ok:!1,error:"camera-full"};let i;try{i=await this.#g()}catch(r){return{ok:!1,error:ox(r)}}if(e!==this.#s)return $a(i),{ok:!1,error:"left"};let s=await this.#e.setCameraState(!0);return!s.ok||e!==this.#s?($a(i),{ok:!1,error:s.error??"left"}):(this.#a(i),this.#u=setInterval(()=>this.#c(),2e3),document.addEventListener("visibilitychange",this.onVisible),this.#c(),{ok:!0})}stop(){this.#s++,clearInterval(this.#u),document.removeEventListener("visibilitychange",this.onVisible);for(let e of[...this.#n.keys()])this.#d(this.#n,e);this.#o.clear(),this.self&&($a(this.self),this.self=null,this.#e.status!=="closed"&&this.#e.setCameraState(!1),this.emit("state",{active:!1}))}leave(){this.stop();for(let e of[...this.#t.keys()])this.#d(this.#t,e)}async flip(){if(!this.self)return{ok:!1,error:"closed"};let e=this.#s;this.#i=this.#i==="user"?"environment":"user",$a(this.self);let t;try{t=await this.#g()}catch(s){return this.stop(),{ok:!1,error:ox(s)}}if(e!==this.#s)return $a(t),{ok:!1,error:"left"};this.#a(t);let i=t.getVideoTracks()[0];for(let s of this.#n.values())s.call.peerConnection?.getSenders()[0]?.replaceTrack(i).catch(()=>{});return{ok:!0}}async announce(){if(!this.self)return;(await this.#e.setCameraState(!0)).error==="camera-full"&&this.stop()}#g(){return navigator.mediaDevices.getUserMedia({video:{width:{ideal:320},height:{ideal:240},frameRate:{ideal:rx,max:20},facingMode:this.#i}})}#h(){this.self?.getVideoTracks().forEach(e=>{e.enabled=document.visibilityState==="visible"})}#a(e){this.self=e;let t=e.getVideoTracks()[0];t.contentHint="motion",t.addEventListener("ended",()=>{this.self===e&&this.stop()}),this.#h(),this.emit("state",{active:!0})}#c(){let{players:e,id:t,comms:i,signal:s}=this.#e,r=new Map(e.filter(a=>!a.isBot&&a.id!==t).map(a=>[a.id,a]));for(let[a,c]of this.#t){let l=r.get(a);(!l||!Wu(i,a,t)||l.online&&(!l.camera||l.peerId!==c.peerId))&&this.#d(this.#t,a)}for(let a of[...this.#r])this.#p(a);let o=a=>a&&Wu(i,t,a.id);for(let[a,c]of this.#n){let l=r.get(a);(!o(l)||l.online&&l.peerId!==c.peerId)&&this.#d(this.#n,a)}if(!(!this.self||!s.online)){for(let[a,c]of r){if(!o(c)||!c.online||!c.peerId||this.#n.has(a)||(this.#o.get(a)?.at??0)>Date.now())continue;let l=s.peer.call(c.peerId,this.self,{metadata:{kind:"video"}});l&&this.#f(this.#n,a,l)}this.#_()}}#p(e){let{players:t,id:i,comms:s}=this.#e,r=t.find(o=>o.peerId===e.peer&&o.id!==i);if(!r?.camera||!Wu(s,r.id,i)){this.#r.has(e)||(this.#r.add(e),setTimeout(()=>{this.#r.delete(e)&&e.close()},8e3));return}this.#r.delete(e),this.#d(this.#t,r.id),e.answer(),this.#f(this.#t,r.id,e),e.on("stream",o=>{this.#t.get(r.id)?.call===e&&(this.streams={...this.streams,[r.id]:o},this.emit("streams",this.streams))})}#f(e,t,i){let s={call:i,peerId:i.peer};e.set(t,s);let r=()=>{if(e.get(t)!==s||(this.#d(e,t),e!==this.#n))return;let a=(this.#o.get(t)?.tries??0)+1;this.#o.set(t,{tries:a,at:Date.now()+Math.min(1e3*2**a,fE)})};s.timer=setTimeout(r,15e3),i.on("close",r),i.on("error",r);let o=i.peerConnection;o?.addEventListener("iceconnectionstatechange",()=>{clearTimeout(s.timer);let a=o.iceConnectionState;a==="connected"||a==="completed"?(this.#o.delete(t),this.#_()):a==="failed"||a==="closed"?r():s.timer=setTimeout(r,a==="disconnected"?6e3:15e3)})}#d(e,t){let i=e.get(t);if(i&&(e.delete(t),clearTimeout(i.timer),i.call.close(),e===this.#t&&this.streams[t])){let{[t]:s,...r}=this.streams;this.streams=r,this.emit("streams",r)}}#_(){let e=this.#n.size;if(!e)return;let t=Math.round(Math.min(300,hE/e)),i=t>=200?1:t>=120?1.5:2;for(let s of this.#n.values()){let r=s.call.peerConnection?.getSenders()[0],o=r?.getParameters();!o?.encodings?.length||s.kbps===t||(Object.assign(o.encodings[0],{maxBitrate:t*1e3,maxFramerate:e>5?8:rx,scaleResolutionDownBy:i}),s.kbps=t,r.setParameters(o).catch(()=>{s.kbps=0}))}}},$a=n=>n.getTracks().forEach(e=>e.stop());function ox(n){return n?.name==="NotAllowedError"||n?.name==="SecurityError"?"camera-denied":n?.name==="NotFoundError"||n?.name==="OverconstrainedError"?"camera-missing":"camera-failed"}var Ep=1,cx=12,lx=2e3,ux=8e3,dE=6e4,pE=12e4,mE=4e5,gE=3e5,_E=16e3,xE=12,hx=100,mh="eclipse-village:session",fx=3*3600*1e3,dx=["removed","version","in-progress","full"],vE=["\u963F\u79BE","\u5C0F\u6EFF","\u77F3\u982D","\u4E5D\u6708","\u8C46\u5B50","\u963F\u5D50","\u677E\u5B50","\u971C\u971C","\u8001\u9EA5","\u7C73\u7C92","\u963F\u71C8","\u9752\u82D4"],wp=n=>`eclipse-village-${Ep}-${n}`,Tp=n=>`eclipse-village:seat:${n}`,yE=(n,e)=>new Promise(t=>{let i=setTimeout(t,n);e?.(()=>{clearTimeout(i),t()})}),dh=class{lastSeen=Date.now();dead=!1;constructor(e,t,i){this.conn=e,this.onDown=i,e.on("data",s=>{if(this.dead||typeof s!="string"||s.length>mE)return;this.lastSeen=Date.now();let r;try{r=JSON.parse(s)}catch{return}r&&typeof r=="object"&&t(r)}),e.on("close",()=>this.down()),e.on("error",()=>this.down())}send(e){if(this.dead||!this.conn.open)return!1;try{return this.conn.send(JSON.stringify(e)),!0}catch{return!1}}down(){if(!this.dead){this.dead=!0;try{this.conn.close()}catch{}this.onDown?.()}}},ph=class extends ti{code;id;signal;players=[];settings={};comms=Vu(Hu);view=null;locked=!1;messages=[];clips=new Map;status="connecting";error=null;#e;#i=Date.now();#n;constructor(){super(),this.voice=new hh(this),this.video=new fh(this),this.#e=setInterval(()=>{let e=Date.now(),t=e-this.#i>4e3;this.#i=e,this.tick(e,t)},1e3),this.onVisible=()=>{document.visibilityState==="visible"&&(this.#t(),this.wake())},this.onHide=()=>this.goodbye(),document.addEventListener("visibilitychange",this.onVisible),addEventListener("pagehide",this.onHide),this.#t()}get me(){return this.players.find(e=>e.id===this.id)??null}get hostId(){return this.players.find(e=>e.isHost)?.id??null}setStatus(e,t){this.status===e||this.status==="closed"||(this.status=e,this.error=t??null,this.emit("status",e))}sendAction(e){return this.request("action",e)}sendChat({text:e,to:t=null}){return this.request("chat",{text:e,to:t})}sendClip(e,{to:t=null}={}){let{clipId:i,mime:s,data:r,ms:o}=e;return this.request("clip",{clipId:i,mime:s,data:r,ms:o,to:t})}setProfile({name:e,profile:t}={}){return this.request("profile",{name:e,profile:t})}setVoiceState(e){return this.request("voice",{state:e})}setCameraState(e){return this.request("camera",{on:e})}applySettings(e){let t=e.together&&!this.settings.together;this.settings=e,t&&(this.voice.leave(),this.video.stop()),this.emit("settings",e)}addMessage(e){this.messages.some(t=>t.id===e.id)||(this.messages.push(e),this.messages.length>hx&&this.messages.shift(),this.emit("chat",e))}addClip(e,t=!1){this.clips.has(e.clipId)||(this.clips.set(e.clipId,e),this.clips.size>xE&&this.clips.delete(this.clips.keys().next().value),t||this.emit("clip",e))}async#t(){if(!(this.status==="closed"||document.visibilityState!=="visible"))try{let e=await navigator.wakeLock?.request("screen");this.status==="closed"?e?.release():this.#n=e}catch{}}close(e){if(this.status==="closed")return;let t=this.status!=="connecting";this.voice.leave(),this.video.leave(),this.setStatus("closed",e),clearInterval(this.#e),document.removeEventListener("visibilitychange",this.onVisible),removeEventListener("pagehide",this.onHide),this.#n?.release().catch(()=>{}),(t||dx.includes(e))&&ro("sessionStorage",mh,null),this.emit("closed",e==="left"?null:e),setTimeout(()=>this.signal?.close(),300)}},Xa=class n extends ph{isHost=!0;appState=null;#e=new Map;#i=new Set;#n=new Set;#t=[];#o=null;#r=null;#u=null;#s;static async create({name:e,profile:t,peerOptions:i,saved:s}={}){let r=new n;try{await r.#l({name:e,profile:t,peerOptions:i,saved:s})}catch(o){throw r.close(o.code),o}return r}async#l({name:e,profile:t,peerOptions:i,saved:s}){if(s){Object.assign(this,{code:s.code,id:s.id,settings:s.settings,locked:s.locked,comms:Vu(s.comms),appState:s.appState});for(let o of s.seats)this.#e.set(o.id,{...o,link:null,voice:null,seen:new Map,offlineAt:o.isBot?null:Date.now()});this.#n=new Set(s.removed),this.#t=s.messages,this.messages=this.#t.map(o=>this.#b(o,this.id)),this.#e.get(this.id).offlineAt=null}else this.id=$n(8),this.#g({id:this.id,name:e,profile:t,token:$n(24)});let r=Date.now()+(s?45e3:0);for(let o=0;;o++){s||(this.code=U_());let a=wp(this.code);this.signal=new Wa(()=>a,i);try{await this.signal.open();break}catch(c){if(!(c.code==="code-taken"&&(s?Date.now()<r:o<5)))throw c;s&&await Bu(1500)}}this.signal.on("connection",o=>this.#p(o)),this.signal.on("open",()=>this.#a()),this.voice.attach(),this.video.attach(),this.setStatus("connected"),this.#a()}#g({id:e=$n(8),name:t,profile:i,token:s=null,isBot:r=!1}){let o=new Set([...this.#e.values()].map(u=>u.name)),a=zu(t),c=a;for(let u=2;o.has(c);u++)c=`${a}${u}`;let l={id:e,name:c,profile:Ed(i,500)??{},token:s,isBot:r,link:null,voice:null,offlineAt:null,seen:new Map};return this.#e.set(e,l),l}#h(e){return e.isBot||e.id===this.id||!!e.link}#a(){this.players=[...this.#e.values()].map(e=>({id:e.id,name:e.name,profile:e.profile,isBot:e.isBot,isHost:e.id===this.id,online:this.#h(e),voice:this.#h(e)?e.voice:null,camera:this.#h(e)&&!!e.camera,peerId:e.isBot?null:e.id===this.id?wp(this.code):e.link?.conn.peer??null})),this.#c({t:"players",players:this.players,locked:this.locked}),this.emit("players",this.players),this.#A()}#c(e,t){for(let i of this.#e.values())i.link&&i.id!==t&&i.link.send(e)}#p(e){let t=null,i=new dh(e,s=>{s.t==="ping"?i.send({t:"pong",at:s.at,now:Date.now()}):s.t==="hello"&&!t?t=this.#d(i,s):t?.link===i&&this.#_(t,s)},()=>{this.#i.delete(i),t?.link===i&&(t.link=null,t.voice=null,t.camera=!1,t.offlineAt=Date.now(),this.#e.has(t.id)&&this.#a())});this.#i.add(i)}#f(e,t){return e.send({t:"refuse",error:t}),setTimeout(()=>e.down(),500),null}#d(e,t){if(t.v!==Ep)return this.#f(e,"version");let i=typeof t.token=="string"&&t.token.length>=16&&t.token.length<=64?t.token:null;if(!i)return this.#f(e,"version");if(this.#n.has(i)||this.#n.has(t.seat))return this.#f(e,"removed");let s=[...this.#e.values()].find(o=>o.token===i&&o.id!==this.id);if(!s&&t.seat&&(s=[...this.#e.values()].find(o=>o.token===t.seat&&o.id!==this.id),s?.link&&Date.now()-s.link.lastSeen<lx+1500&&(s=null),s&&(s.token=i)),!s){if(this.locked)return this.#f(e,"in-progress");if(this.#e.size>=cx)return this.#f(e,"full");s=this.#g({name:t.name,profile:t.profile,token:i})}let r=s.link;s.link=e,s.offlineAt=null,s.voice=null,s.camera=!1,r&&(r.tab!==t.tab&&r.send({t:"bye",reason:"replaced"}),setTimeout(()=>r.down(),500)),e.tab=t.tab,e.lastView=null,e.send({t:"welcome",id:s.id,now:Date.now(),settings:this.settings,comms:this.comms,messages:this.#t.filter(o=>this.#T(o,s.id)).map(o=>this.#b(o,s.id))}),this.#a();for(let o of this.clips.values())o.audience.includes(s.id)&&e.send({t:"clip",clip:this.#E(o)});return this.#m(s),s}async#_(e,t){if(t.t==="gone")return e.link.down();if(t.t==="leave")return this.#P(e);if(t.t!=="req"||typeof t.seq!="string")return;e.seen.has(t.seq)||(e.seen.set(t.seq,this.#x(e,t.kind,t.body)),e.seen.size>60&&e.seen.delete(e.seen.keys().next().value));let i=await e.seen.get(t.seq);e.link?.send({t:"res",seq:t.seq,result:i})}request(e,t){return this.status==="closed"?Promise.resolve({ok:!1,error:"closed"}):this.#x(this.#e.get(this.id),e,JSON.parse(JSON.stringify(t??null)))}async#x(e,t,i){if(!i||typeof i!="object")return{ok:!1,error:"empty"};if(t==="action")return this.#y(e.id,i);if(t==="chat")return this.#R(e,i);if(t==="clip")return this.#S(e,i);if(t==="voice")return e.voice=["mic","muted","listen"].includes(i.state)?i.state:null,this.#a(),{ok:!0};if(t==="camera"){let s=[...this.#e.values()].filter(r=>r!==e&&r.camera).length;return i.on&&s>=Sp?{ok:!1,error:"camera-full"}:(e.camera=!!i.on,this.#a(),{ok:!0})}if(t==="profile"){if(i.name!=null&&!this.locked){let s=zu(i.name),r=s;for(let o=2;[...this.#e.values()].some(a=>a!==e&&a.name===r);o++)r=`${s}${o}`;e.name=r}return i.profile&&(e.profile=Ed({...e.profile,...i.profile},500)??e.profile),this.#a(),{ok:!0}}return{ok:!1,error:"bad-target"}}async#y(e,t){if(!this.#o)return{ok:!1,error:"closed"};try{let i=await this.#o(e,t);return i&&typeof i=="object"?{...i,ok:i.ok!==!1}:{ok:i!==!1}}catch(i){return console.error("[net] \u8655\u7406\u73A9\u5BB6\u52D5\u4F5C\u6642\u51FA\u932F",i),{ok:!1,error:"host-error"}}}#C(e,t){if(this.comms.silenced.includes(e.id))return"silenced";if(t!=null){if(!this.#e.get(t)||t===e.id||!rr(this.comms,e.id,t))return"bad-target";if(!this.comms.whisper)return"whisper-off"}else if(!this.comms.chat)return"chat-off";let i=Date.now();return e.recent=(e.recent??[]).filter(s=>i-s<5e3),e.recent.length>=6?"too-fast":(e.recent.push(i),null)}#v(e,t){return t!=null?[e,t]:[...this.#e.keys()].filter(i=>rr(this.comms,e,i))}#T(e,t){return!e.audience||e.to!=null||e.audience.includes(t)}#b({audience:e,...t},i){if(t.to==null||e.includes(i))return t;let{text:s,...r}=t;return{...r,hidden:!0}}#M(e){this.#t.push(e),this.#t.length>hx&&this.#t.shift();for(let t of this.#e.values()){if(!this.#T(e,t.id))continue;let i=this.#b(e,t.id);t.id===this.id?this.addMessage(i):t.link?.send({t:"chat",msg:i})}this.#A()}#R(e,{text:t,to:i=null}){let s=Td(t);if(!s)return{ok:!1,error:"empty"};if([...s].length>200)return{ok:!1,error:"too-long"};let r=this.#C(e,i);return r?{ok:!1,error:r}:(this.#M({id:$n(10),at:Date.now(),from:e.id,kind:i==null?"say":"whisper",text:s,to:i,audience:i==null&&!this.comms.groups?null:this.#v(e.id,i)}),{ok:!0})}async#S(e,{clipId:t,mime:i,data:s,ms:r,to:o=null}){if(typeof t!="string"||!/^[a-z0-9]{8,32}$/.test(t)||this.clips.has(t)||typeof i!="string"||!/^audio\/[\w.+-]+(;[ \w.="+-]*)?$/.test(i)||typeof s!="string"||!s||!(r>0))return{ok:!1,error:"empty"};if(s.length>gE||r>_E)return{ok:!1,error:"too-long"};let a=this.#C(e,o);if(a)return{ok:!1,error:a};let c=this.#v(e.id,o);if(this.locked&&this.#o){let u=await this.#y(e.id,{type:"clip",clipId:t,ms:r,...o!=null&&{to:o}});if(!u.ok)return u}let l={clipId:t,from:e.id,to:o,mime:i,data:s,ms:Math.round(r),at:Date.now(),audience:c};this.addClip(l,!c.includes(this.id));for(let u of c)this.#e.get(u)?.link?.send({t:"clip",clip:this.#E(l)});return this.locked||this.#M({id:t,at:l.at,from:e.id,kind:"clip",clipId:t,ms:l.ms,to:o,audience:this.comms.groups||o!=null?c:null}),{ok:!0}}#E({audience:e,...t}){return t}onAction(e){this.#o=e}setViewProvider(e){this.#r=e,this.pushViews()}pushViews(){for(let e of this.#e.values())(e.link||e.id===this.id)&&this.#m(e)}#m(e){if(!this.#r)return;let t;try{t=this.#r(e.id)??null}catch(s){console.error("[net] \u7522\u751F\u73A9\u5BB6\u756B\u9762\u6642\u51FA\u932F",s);return}let i=JSON.stringify(t&&{...t,now:0});if(e.id===this.id){if(i===this.#u)return;this.#u=i,this.view=JSON.parse(JSON.stringify(t)),this.emit("view",this.view)}else e.link&&i!==e.link.lastView&&e.link.send({t:"view",view:t})&&(e.link.lastView=i)}setSettings(e){this.applySettings(JSON.parse(JSON.stringify({...this.settings,...e}))),this.#c({t:"settings",settings:this.settings}),this.#A()}setComms(e){let t=Vu(e,Hu);JSON.stringify(t)!==JSON.stringify(this.comms)&&(this.comms=t,this.#c({t:"comms",comms:t}),this.emit("comms",t),this.#A())}setLocked(e){this.locked=!!e,this.#a()}addBot({name:e,profile:t}={}){if(this.#e.size>=cx)return null;let i=new Set([...this.#e.values()].map(r=>r.name)),s=this.#g({isBot:!0,name:e??vE.find(r=>!i.has(r)),profile:t});return this.#a(),this.players.find(r=>r.id===s.id)}removePlayer(e){let t=this.#e.get(e);!t||e===this.id||(t.token&&this.#n.add(t.token),t.link?.send({t:"bye",reason:"removed"}),this.#w(t))}#P(e){this.locked?e.link?.down():this.#w(e)}#w(e){this.#e.delete(e.id);let t=e.link;e.link=null,setTimeout(()=>t?.down(),500),this.#a()}postChat({from:e,text:t}){this.#M({id:$n(10),at:Date.now(),from:e,kind:e?"say":"system",text:Td(t),to:null,audience:e&&this.comms.groups?this.#v(e,null):null})}saveState(e){this.appState=e,this.#A()}#A(){this.#s||this.status!=="connected"||(this.#s=setTimeout(()=>{this.#s=null,this.#I()},200))}#I(){this.status==="connected"&&ro("sessionStorage",mh,{role:"host",at:Date.now(),code:this.code,id:this.id,settings:this.settings,comms:this.comms,locked:this.locked,appState:this.appState,removed:[...this.#n],messages:this.#t.filter(e=>e.kind!=="clip"),seats:[...this.#e.values()].map(({id:e,name:t,profile:i,token:s,isBot:r})=>({id:e,name:t,profile:i,token:s,isBot:r}))})}now(){return Date.now()}tick(e,t){let i=!1;for(let s of this.#i)t?s.lastSeen=e:e-s.lastSeen>ux&&s.down();for(let s of this.#e.values())!this.locked&&s.offlineAt&&!t&&e-s.offlineAt>dE&&(this.#e.delete(s.id),i=!0);i&&this.#a()}wake(){this.signal?.wake()}retry(){this.wake()}goodbye(){this.#I(),this.#c({t:"gone"})}leave(){this.#c({t:"bye",reason:"host-left"}),this.close("left")}},qa=class n extends ph{isHost=!1;#e=null;#i;#n;#t;#o;#r=0;#u=1/0;#s=0;#l=new Map;#g=0;#h=$n(6);#a=$n(8);#c=!1;#p=null;static async join({code:e,name:t,profile:i,peerOptions:s,token:r,tab:o,seat:a}={}){let c=sr(e);if(!c)throw new _n("room-not-found");let l=new n;l.code=c,l.#i=r??$n(24),l.#n=a,o&&(l.#a=o),l.#t=zu(t),l.#o=i,l.signal=new Wa(()=>`ev-${$n(20)}`,s);try{await l.signal.open(),await l.#f(15e3)}catch(u){throw l.close(u.code),u}return l.voice.attach(),l.video.attach(),l}#f(e){return new Promise((t,i)=>{let s=this.signal.peer.connect(wp(this.code),{reliable:!0});if(!s)return i(new _n("signal-failed"));let r=!1,o=new dh(s,u=>{if(u.t==="refuse")return l(new _n(u.error));if(u.t==="welcome"&&!r)return this.#d(o,u),l();this.#e===o&&this.#_(u)},()=>{l(new _n("connect-failed")),this.#e===o&&this.#x()}),a=this.signal.on("peer-unavailable",()=>l(new _n("room-not-found"))),c=setTimeout(()=>l(new _n("connect-failed")),e),l=u=>{r||(r=!0,clearTimeout(c),a(),u?(i(u),o.down()):t())};s.on("open",()=>o.send({t:"hello",v:Ep,name:this.#t,profile:this.#o,token:this.#i,seat:this.#n,tab:this.#a}))})}#d(e,t){this.#e=e,this.id=t.id,this.applySettings(t.settings),this.comms=t.comms,this.#r=t.now-Date.now(),this.#u=1/0,this.#s=0;let i={role:"guest",at:Date.now(),code:this.code,name:this.#t,profile:this.#o,token:this.#i,tab:this.#a};ro("sessionStorage",mh,i),ro("localStorage",Tp(this.code),{at:i.at,token:this.#i}),this.setStatus("connected"),this.emit("comms",this.comms);for(let s of t.messages)this.addMessage(s);for(let s of this.#l.values())e.send(s.msg);this.voice.announce(),this.video.announce()}#_(e){if(e.t==="pong"){let t=Date.now(),i=t-e.at;i<=this.#u&&(this.#u=i,this.#r=e.now+i/2-t)}else e.t==="players"?(this.players=e.players,this.locked=e.locked,this.emit("players",this.players)):e.t==="view"?(this.view=e.view,this.emit("view",this.view)):e.t==="chat"?this.addMessage(e.msg):e.t==="clip"?this.addClip(e.clip):e.t==="comms"?(this.comms=e.comms,this.emit("comms",this.comms)):e.t==="settings"?this.applySettings(e.settings):e.t==="res"?(this.#l.get(e.seq)?.resolve(e.result),this.#l.delete(e.seq)):e.t==="gone"?this.#e.down():e.t==="bye"&&this.close(e.reason)}request(e,t){return this.status==="closed"?Promise.resolve({ok:!1,error:"closed"}):new Promise(i=>{let s=`${this.#h}-${++this.#g}`,r={t:"req",seq:s,kind:e,body:t};this.#l.set(s,{msg:r,resolve:i}),this.#e?.send(r)})}#x(){this.#e=null;for(let[e,t]of this.#l)["voice","camera"].includes(t.msg.kind)&&(t.resolve({ok:!1,error:"connect-failed"}),this.#l.delete(e));this.status!=="closed"&&(this.setStatus("reconnecting"),this.#y())}async#y(){if(this.#c)return;this.#c=!0;let e=Date.now();for(let t=0;this.status!=="closed"&&!this.#e;t++){if(Date.now()-e>pE){this.setStatus("lost","connect-failed");break}if(t&&await yE(Math.min(500*2**t,5e3),i=>{this.#p=i}),this.status==="closed")break;try{if(await this.signal.waitOpen(8e3),this.status==="closed")break;await this.#f(9e3)}catch(i){dx.includes(i.code)&&this.close(i.code)}}this.#c=!1}now(){return Math.round(Date.now()+this.#r)}tick(e,t){let i=this.#e;if(i){if(t)i.lastSeen=e;else if(e-i.lastSeen>ux)return i.down();(e-this.#s>=lx||t)&&(this.#s=e,i.send({t:"ping",at:e}))}}wake(){this.signal?.wake(),this.#p?.(),this.tick(Date.now(),!0)}retry(){if(this.status!=="lost")return this.wake();this.setStatus("reconnecting"),this.signal.wake(),this.#y()}goodbye(){this.#e?.send({t:"gone"})}close(e){if(this.status==="closed")return;super.close(e),this.#p?.();for(let i of this.#l.values())i.resolve({ok:!1,error:"closed"});this.#l.clear(),["left","removed","host-left"].includes(e)&&ro("localStorage",Tp(this.code),null);let t=this.#e;this.#e=null,setTimeout(()=>t?.down(),300)}leave(){this.#e?.send({t:"leave"}),this.close("left")}};function px(){let n=Ad("sessionStorage",mh);return n&&Date.now()-n.at<fx?n:null}function mx(n){let e=Ad("localStorage",Tp(n));return e&&Date.now()-e.at<fx?e.token:null}var gx=15e3,bE=["audio/mp4;codecs=mp4a.40.2","audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"];function ME(n){return new Promise((e,t)=>{let i=new FileReader;i.onload=()=>e(i.result.slice(i.result.indexOf(",")+1)),i.onerror=()=>t(i.error),i.readAsDataURL(n)})}function gh(){let n=new ti,e=null,t=null,i=r=>{clearTimeout(r.timer),r.stream?.getTracks().forEach(o=>o.stop())};function s(){t?.()}return{on:n.on.bind(n),get recording(){return!!e},async start(){if(e)return;let r=globalThis.MediaRecorder&&bE.find(a=>MediaRecorder.isTypeSupported(a));if(!r)throw new _n("unsupported");s();let o=e={chunks:[]};try{if(o.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:"all",noiseSuppression:!0}}),e!==o)return i(o);o.recorder=new MediaRecorder(o.stream,{mimeType:r,audioBitsPerSecond:32e3})}catch(a){throw e===o&&(e=null),i(o),new _n(Mp(a))}o.done=new Promise(a=>{o.recorder.onstop=a}),o.recorder.ondataavailable=a=>{a.data.size&&o.chunks.push(a.data)},o.recorder.start(),o.startedAt=performance.now(),o.timer=setTimeout(()=>{o.ms=gx,o.recorder.state!=="inactive"&&o.recorder.stop(),n.emit("limit")},gx)},async stop(){let r=e;if(e=null,!r?.recorder)return null;let o=r.ms??Math.round(performance.now()-r.startedAt);if(r.recorder.state!=="inactive"&&r.recorder.stop(),await r.done,i(r),o<500||!r.chunks.length)return null;let a=r.recorder.mimeType||r.chunks[0].type;return{clipId:$n(12),mime:a,data:await ME(new Blob(r.chunks,{type:a})),ms:o}},cancel(){let r=e;e=null,r&&(r.recorder&&r.recorder.state!=="inactive"&&r.recorder.stop(),i(r))},play(r){s();let o=Uint8Array.from(atob(r.data),l=>l.charCodeAt(0)),a=URL.createObjectURL(new Blob([o],{type:r.mime})),c=new Audio(a);return new Promise((l,u)=>{let h=d=>{t===f&&(t=null,c.pause(),URL.revokeObjectURL(a),d?u(d):l())},f=t=()=>h();c.onended=f,c.onerror=()=>h(new Error("\u64AD\u653E\u5931\u6557")),c.play().catch(h)})},stopPlaying:s}}function _x({name:n,profile:e,peerOptions:t}={}){return Xa.create({name:n,profile:e,peerOptions:t})}function xx({code:n,name:e,profile:t,peerOptions:i}={}){let s=sr(n);return qa.join({code:s,name:e,profile:t,peerOptions:i,seat:s?mx(s):null})}async function vx({peerOptions:n}={}){let e=px();if(!e)return null;if(e.role==="host")return Xa.create({saved:e,peerOptions:n});for(let t=0;;t++)try{return await qa.join({...e,peerOptions:n})}catch(i){if(t>=4||!["room-not-found","connect-failed"].includes(i.code))throw i;await Bu(2e3)}}function yx(n){return`${location.origin}${location.pathname}#${n}`}function bx(){return sr(location.hash.slice(1))??sr(new URLSearchParams(location.search).get("room"))}function Mx(n){let e=n,t=new Set;return{get:()=>e,set(i){e={...e,...typeof i=="function"?i(e):i};for(let s of[...t])s(e)},subscribe(i){return t.add(i),i(e),()=>t.delete(i)}}}var wE=250;function TE(n,e){let t=mi[n];return t&&e>=(t.minPlayers??0)&&e<=(t.maxPlayers??1/0)?n:er}function Sx({now:n,onChange:e,seed:t=()=>Math.floor(Math.random()*2**31)}){let i=null,s={},r=new Set,o=null,a=null;function c(){clearInterval(o),o=null}function l(){i.tick(n());let h=i.viewFor(a,n())?.result;h&&(s=h.scores),e()}function u(){c(),o=setInterval(l,wE)}return{get running(){return i!==null},start({players:h,mode:f,moon:d,roleNames:p}){i=Md({players:h.map(({id:x,name:g,isBot:_})=>({id:x,name:g,isBot:!!_})),mode:TE(f,h.length),moon:d,scores:s,roleNames:p,seed:t()}),r.clear(),a=h[0].id,i.start(n()),u(),e()},act(h,f){if(!i)return{ok:!1,error:"no-game"};let d=i.act(h,f,n());return e(),d},syncOnline(h){if(i)for(let{id:f,isBot:d,online:p}of h)d||p===!r.has(f)||(p?r.delete(f):r.add(f),i.setBot(f,!p,n()))},viewFor(h){return i?i.viewFor(h,n()):null},end(){c(),i=null,e()},serialize(){return i?{game:i.serialize(),scores:s,watcher:a,away:[...r]}:null},restore(h){i=Sd(h.game),s=h.scores,a=h.watcher,h.away.forEach(f=>r.add(f)),u(),e()},dispose(){c(),i=null}}}function wx(n,e){let t=[],i=[[],[]],s=!0,r=!1;for(let{id:o}of e){let a=n.viewFor(o);if(!a)continue;let c=a.phase==="day"||a.phase==="result";c||(s=!1),c&&!a.comms.canVoice&&t.push(o);let l=a.players.find(u=>u.id===o)?.fire;(l===0||l===1)&&(r=!0,i[l].push(o))}return{voice:s,video:s,chat:!0,whisper:!0,silenced:t,groups:r?i:[]}}var EE=4,AE=["\u963F\u67F4","\u5C0F\u9E7F","\u9EA5\u5B50","\u77F3\u982D","\u674F\u4EC1","\u963F\u71C8","\u9234\u943A","\u6817\u5B50","\u9727\u9727","\u8C46\u8C46","\u677E\u679C","\u9752\u82D4"],Ax="eclipse-village:profile",Ya=new URLSearchParams(location.search),Rp=Ya.has("peer")?{host:Ya.get("peer").split(":")[0],port:Number(Ya.get("peer").split(":")[1]),path:"/",secure:!1,config:{iceServers:[]}}:void 0,Cx=()=>({active:!1,denied:!1,self:null,streams:{}}),Rt=Mx({room:null,view:null,lobbyLog:[],voice:{mic:!1,denied:!1,levels:{}},video:Cx(),recording:!1,net:{status:"idle"},profile:CE(),inviteCode:bx()}),Ne=null,en=null,En=null,Pp="",Ip=new Map,Ap={current:null},gi={mode:er,moon:"random",together:!1,roleNames:Tu(Rt.get().profile.roleNames)};function CE(){try{return JSON.parse(localStorage.getItem(Ax))??{name:""}}catch{return{name:""}}}function kp(n){let e={...Rt.get().profile,...n};try{localStorage.setItem(Ax,JSON.stringify(e))}catch{}Rt.set({profile:e})}var RE=n=>Fu?.[n?.code??n]??String(n?.message??n),Np=n=>Rt.set(e=>({net:{status:Ne?e.net.status:"idle",error:RE(n)}})),Op=()=>En??Ne?.players??[],Rx=()=>AE.find(n=>!Op().some(e=>e.name===n))??"\u6751\u6C11";function PE(){return En?{code:null,me:En[0].id,hostId:En[0].id,players:En.map(n=>({...n,connected:!0})),...gi}:Ne?{code:Ne.code,me:typeof Ne.me=="string"?Ne.me:Ne.me.id,hostId:Ne.players.find(n=>n.isHost)?.id,players:Ne.players.map(n=>({id:n.id,name:n.name,isBot:!!n.isBot,connected:n.online,camera:!!n.camera})),invite:yx(Ne.code),...gi,...Ne.settings}:null}function Za(){let n=PE();Qf(n?.roleNames??gi.roleNames),Rt.set({room:n})}function IE(){if(!en)return;if(En){Rt.set({view:en.viewFor(En[0].id)});return}let n=JSON.stringify(wx(en,Ne.players));en.running&&n!==Pp&&(Pp=n,Ne.setComms(JSON.parse(n))),Ne.pushViews(),kE()}var Tx=0;function kE(){Date.now()-Tx<1e3||(Tx=Date.now(),Ne.saveState(en.serialize()))}function Px(n){en=Sx({now:n,onChange:IE})}function Lp(){if(!en)return;let n=Op();n.length<eo||(Ne?.setLocked(!0),en.start({players:n,mode:gi.mode,moon:gi.moon,roleNames:gi.roleNames}))}function LE(){_h(),En=[{id:"me",name:Rt.get().profile.name||"\u4F60",isBot:!1}];for(let e=0;e<EE;e++)En.push({id:`bot${e}`,name:Rx(),isBot:!0});Px(()=>Date.now()),Za(),Lp()}async function Dp(n,e){_h(),e&&kp({name:e}),Rt.set({net:{status:"connecting"}});try{Ne=await n()}catch(t){Np(t);return}if(!Ne){Rt.set({net:{status:"idle"}});return}DE(),Rt.set({net:{status:"connected"}}),Za()}function DE(){Ne.on("players",()=>{en?.syncOnline(Ne.players),Za()}),Ne.on("view",e=>Rt.set({view:e})),Ne.on("chat",e=>Rt.set(t=>({lobbyLog:[...t.lobbyLog,e].slice(-100)}))),Ne.on("settings",Za),Ne.on("status",e=>Rt.set({net:{status:e}})),Ne.on("closed",e=>{_h(),e&&Np(e)}),Ne.voice.on("speaking",e=>Rt.set(t=>({voice:{...t.voice,levels:e}}))),Ne.voice.on("blocked",()=>addEventListener("pointerdown",()=>Ne?.voice.resume(),{once:!0}));let n=()=>Rt.set(e=>({video:{...e.video,active:Ne.video.active,self:Ne.video.self,streams:Ne.video.streams}}));Ne.video.on("streams",n),Ne.video.on("state",n),Ne.isHost&&(Ne.appState?Object.assign(gi,Ne.settings):Ne.setSettings(gi),Px(()=>Ne.now()),Ne.onAction((e,t)=>en.act(e,t)),Ne.setViewProvider(e=>en.viewFor(e)),Ne.appState&&en.restore(Ne.appState))}function _h(){en?.dispose(),en=null;let n=Ne;Ne=null,En=null,Pp="",n?.leave(),Ip.clear(),Rt.set({room:null,view:null,lobbyLog:[],voice:{mic:!1,denied:!1,levels:{}},video:Cx(),recording:!1,net:{status:"idle"}})}var Cp=n=>En?en.act(En[0].id,n):Ne?.sendAction(n);async function NE(n){if(!Ne)return;let e=!1,t=!1;if(n){let i=await Ne.voice.join();t=!i.ok||i.mic===!1,e=!t}Ne?.voice.setMuted(!e),Rt.set(i=>({voice:{...i.voice,mic:e,denied:t}}))}async function OE(n){if(!Ne)return;let e=n?await Ne.video.start():(Ne.video.stop(),{ok:!0});Rt.set(t=>({video:{...t.video,denied:!e.ok}}))}var Ix={solo:({name:n})=>{n&&kp({name:n}),LE()},create:({name:n})=>Dp(()=>_x({name:n,peerOptions:Rp}),n),join:({name:n,code:e})=>Dp(()=>xx({name:n,code:e,peerOptions:Rp}),n),leave:_h,retry:()=>Ne?.retry(),addBot(){Op().length>=to||Ne?.addBot({name:Rx()})},removeBot:({id:n})=>Ne?.removePlayer(n),settings({type:n,...e}){Object.assign(gi,e),Ne?.isHost&&Ne.setSettings(gi),Za()},roleNames({names:n}){let e=Tu(n);kp({roleNames:e}),Ix.settings({roleNames:e})},start:Lp,again:()=>{en&&(En?Lp():(en.end(),Ne.setLocked(!1)))},act:({action:n})=>Cp(n),mic:({on:n})=>NE(n),camera:({on:n})=>OE(n),flipCamera:()=>Ne?.video.flip(),chat:({text:n})=>Rt.get().view?Cp({type:"say",text:n}):Ne?.sendChat({text:n}),whisper:({to:n,text:e})=>Cp({type:"whisper",to:n,text:e}),async clipStart(){try{Ap.current=gh(),await Ap.current.start(),Rt.set({recording:!0})}catch{Rt.set(n=>({recording:!1,voice:{...n.voice,denied:!0}}))}},async clipStop({to:n}){if(!Rt.get().recording)return;Rt.set({recording:!1});let e=await Ap.current.stop();e&&(En?(Ip.set(e.clipId,e),en.act(En[0].id,{type:"clip",clipId:e.clipId,ms:e.ms,to:n})):await Ne.sendClip(e,{to:n}))},playClip({clipId:n}){let e=(Ne?.clips??Ip).get(n);e&&gh().play(e)},guide:()=>sd({mount:document.getElementById("guide"),onDone(){}})};function Up(n){let e=Ix[n.type];if(!e)throw new Error(`\u672A\u77E5\u4E8B\u4EF6\uFF1A${n.type}`);Promise.resolve(e(n)).catch(Np)}Qf(gi.roleNames);var UE=D_({root:document.getElementById("ui"),dispatch:Up});Rt.subscribe(n=>UE.render(n));Dp(()=>vx({peerOptions:Rp}));var Ex="eclipse-village:practiced";function FE(){try{if(localStorage.getItem(Ex))return;localStorage.setItem(Ex,"1")}catch{return}Up({type:"guide"})}Ya.has("debug")||FE();Ya.has("debug")&&(window.__game={store:Rt,dispatch:Up,get host(){return en}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
