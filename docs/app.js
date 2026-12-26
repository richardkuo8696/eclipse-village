var $x=Object.create;var Th=Object.defineProperty;var Xx=Object.getOwnPropertyDescriptor;var qx=Object.getOwnPropertyNames;var Yx=Object.getPrototypeOf,Zx=Object.prototype.hasOwnProperty;var jx=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},sc=(n,e)=>{for(var t in e)Th(n,t,{get:e[t],enumerable:!0})},Jx=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qx(e))!Zx.call(n,s)&&s!==t&&Th(n,s,{get:()=>e[s],enumerable:!(i=Xx(e,s))||i.enumerable});return n};var tm=(n,e,t)=>(t=n!=null?$x(Yx(n)):{},Jx(e||!n||!n.__esModule?Th(t,"default",{value:n,enumerable:!0}):t,n));var xp=jx((vI,_p)=>{"use strict";var he={};he.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};he.localCName=he.generateIdentifier();he.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};he.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};he.getDescription=function(n){let e=he.splitSections(n);return e&&e[0]};he.getMediaSections=function(n){let e=he.splitSections(n);return e.shift(),e};he.matchPrefix=function(n,e){return he.splitLines(n).filter(t=>t.indexOf(e)===0)};he.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};he.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};he.parseIceOptions=function(n){return n.substring(14).split(" ")};he.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};he.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};he.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};he.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};he.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};he.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};he.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};he.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};he.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};he.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};he.getMid=function(n){let e=he.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};he.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};he.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:he.matchPrefix(n+e,"a=fingerprint:").map(he.parseFingerprint)}};he.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};he.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};he.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?he.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};he.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};he.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};he.getCryptoParameters=function(n,e){return he.matchPrefix(n+e,"a=crypto:").map(he.parseCryptoLine)};he.getIceParameters=function(n,e){let t=he.matchPrefix(n+e,"a=ice-ufrag:")[0],i=he.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};he.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};he.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=he.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=he.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=he.parseRtpMap(a),l=he.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?he.parseFmtp(l[0]):{},c.rtcpFeedback=he.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(he.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}he.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(he.parseExtmap(r))});let s=he.matchPrefix(n,"a=rtcp-fb:* ").map(he.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};he.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=he.writeRtpMap(s),t+=he.writeFmtp(s),t+=he.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=he.writeExtmap(s)}),t};he.parseRtpEncodingParameters=function(n){let e=[],t=he.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=he.matchPrefix(n,"a=ssrc:").map(u=>he.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=he.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&a&&(h.rtx={ssrc:a}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&o&&e.push({ssrc:o});let l=he.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};he.parseRtcpParameters=function(n){let e={},t=he.matchPrefix(n,"a=ssrc:").map(r=>he.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=he.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=he.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};he.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};he.parseMsid=function(n){let e,t=he.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=he.matchPrefix(n,"a=ssrc:").map(s=>he.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};he.parseSctpDescription=function(n){let e=he.parseMLine(n),t=he.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=he.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=he.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};he.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};he.generateSessionId=function(){return Math.random().toString().substr(2,22)};he.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=he.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};he.getDirection=function(n,e){let t=he.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?he.getDirection(e):"sendrecv"};he.getKind=function(n){return he.splitLines(n)[0].split(" ")[0].substring(2)};he.isRejected=function(n){return n.split(" ",2)[1]==="0"};he.parseMLine=function(n){let t=he.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};he.parseOLine=function(n){let t=he.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};he.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=he.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof _p=="object"&&(_p.exports=he)});var xt,sm,Kx,os,Eh,lc,rm,oc,om,Ch,Ah,Qx,go=Symbol.for("pv"),uc={},hc=[],ev=/^m(i|n|o|s|text|space)$/,am=Array.isArray,Rh=hc.slice,Os=Object.assign;function Ns(n){n&&n.parentNode&&n.remove()}function cm(n,e,t){var i,s,r,o={},a=arguments.length;for(r in e)r=="key"?i=e[r]:r=="ref"&&typeof n!="function"?s=e[r]:o[r]=e[r];return a>2&&(o.children=a>3?Rh.call(arguments,2):t),mo(n,o,i,s,null)}function mo(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:go,__v:s||++sm,__i:-1,__u:0};return!s&&xt.vnode&&xt.vnode(r),r}function fc(n){return n.children}function ac(n,e){this.props=n,this.context=e,this.__g=0}function Us(n,e){if(e!=null){for(var t;e<n.__k.length;e++)if((t=n.__k[e])&&t.__e)return t.__e;if(typeof n.type!="function"||n.props.__P)return null}return n.__&&Us(n.__,n.__i+1)}function nm(n){(8&n.__g||(n.__g|=8,os.push(n),lc++))&&Eh==xt.debounceRendering||((Eh=xt.debounceRendering)||queueMicrotask)(lm)}function lm(){try{for(var n,e,t,i,s,r,o,a=1;os.length;)if(xt.__k&&xt.__k(),os.length>a&&os.sort(rm),n=os.shift(),a=os.length,n&&8&n.__g&&(s=n.__P)&&(i=(e=n.__v).__e,r=[],o=[],(t=Os({constructor:go},e)).__v=e.__v+1,xt.vnode&&xt.vnode(t),Ph(s,t,e,n.__n,s.namespaceURI,32&e.__u?[i]:null,r,i||Us(e),32&e.__u,o),t.__v=e.__v,t.__.__k[t.__i]=t,dm(r,t,o),e.__=e.__e=null,t.__e!=i))for(;(t=t.__)&&t.__c&&!t.props.__P;)t.__e=null,t.__k.some(function(c){return c&&(t.__e=c.__e)})}finally{(lc=os.length)&&(Eh||queueMicrotask)(lm)}}function um(n,e,t,i,s,r,o,a,c,l,u){var h,f,d,m,v,g,_,x=i.__k||hc;for(am(e)||(e=[e]),c=tv(t,e,x,c,g=e.length),h=0;h<g;h++)(d=t.__k[h])!=null&&(f=~d.__i&&x[d.__i]||uc,d.__i=h,_=Ph(n,d,f,s,r,o,a,c,l,u),m=d.__e,(f.ref!=d.ref||8&f.__u)&&(f.ref&&Ih(f.ref,null,d,f),d.ref&&u.push(d.ref,d.__c||m,d)),v=v||m,!(4&d.__u)||d.__v&&c&&c==f.__e&&typeof d.type=="function"?typeof d.type=="function"&&_!==void 0?c=_:m&&(c=m.nextSibling):c=hm(d,c,n,!f.__v),f.__&&(f.__=f.__e=null),d.__u&=-21);return t.__e=v,c}function tv(n,e,t,i,s){var r,o,a,c,l,u,h,f,d,m=t.length,v=m,g=0,_=0,x=n.__k=Array(s);for(r=0;r<s;r++)(o=e[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[r]=mo(null,o):am(o)?o=x[r]=mo(fc,{children:o}):o.constructor===go&&o.__b?o=x[r]=mo(o.type,o.props,o.key,o.ref,o.__v):x[r]=o,c=r+g,o.__=n,o.__b=n.__b+1,a=null,~(l=o.__i=nv(o,t,c,v))&&(v--,(a=t[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(s>m?g--:s<m&&g++),typeof o.type!="function"&&(o.__u|=4))):x[r]=null;if(_){for(u=[],h=[],r=0;r<s;r++)if((o=x[r])&&16&o.__u){for(g=0,f=u.length;g<f;)u[d=g+f>>1]<o.__i?g=d+1:f=d;u[g]=o.__i,h[r]=g+1}for(g=u.length;r--;)h[r]&&(h[r]==g?g--:x[r].__u|=4)}if(v)for(r=0;r<m;r++)!(a=t[r])||2&a.__u||(a.__e==i&&(i=Us(a)),kh(a,a));return i}function hm(n,e,t,i){var s,r,o,a,c;if(typeof n.type=="function"){if(n.props.__P)return e;if(s=n.__k)for(r=0;r<s.length;r++)(o=s[r])&&(o.__=n,e=hm(o,e,t,!1));return e}for(e&&!e.parentNode&&(e=Us(n))&&!e.parentNode&&(e=null),a=n.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(a!=c&&(!i&&t.moveBefore&&a.parentNode?t.moveBefore(a,e):t.insertBefore(a,e||null)),e=a;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function nv(n,e,t,i){var s,r=n.key,o=n.type,a=e[t],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return t;if(i>(c?1:0)){for(s=t-1;s>=0;s--)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=t+1;s<e.length;s++)if((a=e[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function im(n,e,t){t==null&&(t=""),e[0]=="-"?n.setProperty(e,t):n[e]=t}function rc(n,e,t,i,s){var r,o;if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||im(n.style,e);if(t)for(e in t)i&&t[e]===i[e]||im(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")typeof t!="function"&&(t=null),(n.__e||(n.__e={}))[e]=t,t&&typeof i=="function"||(o=Ah[e]||(Ah[e]=iv(e)),(n.__a||(n.__a={}))[e]=Ch,r=e!=(e=e.replace(om,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),t?n.addEventListener(e,o,r):n.removeEventListener(e,o,r));else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{return void(n[e]=t??"")}catch{}if(typeof t=="function")return;t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t)}}function iv(n){return function(e){var t=this.__e;if(t){if(t=t[n],e[oc]==null)e[oc]=Ch++;else if(e[oc]<this.__a[n])return;return t(xt.event?xt.event(e):e)}}}function Ph(n,e,t,i,s,r,o,a,c,l){var u,h,f,d,m,v,g,_,x,A,b,T,M,p,y,w,S,R,I=e.type;if(e.constructor!==go)return null;128&t.__u&&(c=32&t.__u,u=t.__c.__z)&&(e.__u|=c,h=r=[],u.nodeType==8?a=cc(u,r):r.push(u),a=r[0]||a),(u=xt.__b)&&u(e);e:if(typeof I=="function"){f=o.length;try{if(_=e.props,x=(u=I.prototype)&&u.render,A=(u=I.contextType)&&i[u.__c],b=u?A?A.props.value:u.__:i,(d=t.__c)?(e.__c=d,2&d.__g&&(d.__g|=1)):(x?e.__c=d=new I(_,b):(e.__c=d=new ac(_,b),d.constructor=I,d.render=rv),A&&A.sub(d),d.state||(d.state={}),d.__n=i,d.__g|=8,d.__h=[],d.__k=[]),x&&(d.__s||(d.__s=d.state),I.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Os({},d.__s)),Os(d.__s,I.getDerivedStateFromProps(_,d.__s)))),m=d.props,v=d.state,d.__v=e,t.__c){if(_!==m&&x&&!I.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(_,b),e.__v==t.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(_,d.__s,b)===!1){e.__v!=t.__v&&(d.props=_,d.state=d.__s,d.__g&=-9),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(k){k&&(k.__=e)}),hc.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Us(t);break e}d.componentWillUpdate&&d.componentWillUpdate(_,d.__s,b),x&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(m,v,g)})}else x&&!I.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),x&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=b,d.props=_,d.__P=n,d.__g&=-5,T=xt.__r,M=x?1:25;do d.__g&=-9,T&&T(e),u=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&--M);x&&(hc.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(i=Os({},i,d.getChildContext())),x&&t.__c&&d.getSnapshotBeforeUpdate&&(g=d.getSnapshotBeforeUpdate(m,v)),p=u&&u.type===fc&&u.key==null?u.props.children:u,_.__P&&(u=a,s=(n=_.__P).namespaceURI,c=r=null,t.props&&t.props.__P!=n&&(t.__k.some(function(k){k&&kh(k,k)}),t.__k=null),a=t.__k&&Us(t,0)),a=um(n,p,e,t,i,s,r,o,a,c,l),_.__P&&(e.__e=null,a=u),e.__u&=-161,h&&h.some(Ns),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(k){if(o.length=f,e.__v=null,c||r)if(k&&k.then){if(e.__u|=128|c,r){for(~(S=r.indexOf(a||void 0))||(S=r.length);(R=r[S-1])&&R.nodeType==8;)S--;for(;S<r.length;S++)if(R=r[S])if(r[S]=null,y){if(R==w)break}else{if(R.nodeType!=8)break;R.data.startsWith("$s")&&(w=cc(y=R))}}if(!y){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;y=a}(u=cc(y=e.__c.__z||(e.__c.__z=y)))?(e.__e=y,a=u):e.__e=a,a=a&&a.nextSibling}else r&&r.some(Ns);else e.__e=t.__e;e.__k||(e.__k=t.__k||[]),e.__k.some(function(L){L&&(L.__=e)}),k&&k.then||fm(e),(u=t.__c)&&u.__v!=e&&((e.__c=u).__v=e),xt.__e(k,e,t)}}else a=e.__e=sv(t.__e,e,t,i,s,r,o,c,l,n);return(u=xt.diffed)&&u(e),a}function cc(n,e){if(n&&n.nodeType==8&&n.data.startsWith("$s"))for(var t=1;n=n.nextSibling;){if(n.nodeType==8){if(n.data.startsWith("$s"))t++;else if(n.data.startsWith("/$s")&&!--t)return n}e&&e.push(n)}}function fm(n){n&&(n.__c&&(n.__c.__g|=4),n.__k&&n.__k.some(fm))}function dm(n,e,t){for(var i=0;i<t.length;)Ih(t[i++],t[i++],t[i++]);xt.__c&&xt.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(r){r.call(s)})}catch(r){xt.__e(r,s.__v)}})}function sv(n,e,t,i,s,r,o,a,c,l){var u,h,f,d,m,v,g,_,x=t.props||uc,A=e.props,b=e.type;if(b=="svg"?s="http://www.w3.org/2000/svg":b=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((m=r[u])&&(b?m.localName==b:m.nodeType==3)){n=m,r[u]=null;break}}if(!n){if(_=l.ownerDocument||document,!b)return _.createTextNode(A);n=_.createElementNS(s,b,A.is?A:l),a&&(xt.__m&&xt.__m(e,r),a=!1),r=null}if(b){if(l=b=="template"&&n.content||n,r=b=="textarea"&&A.defaultValue!=null?null:r&&Rh.call(l.childNodes),!a&&r)for(x={},u=0;u<n.attributes.length;u++)x[(m=n.attributes[u]).name]=m.value;for(u in x)m=x[u],u=="dangerouslySetInnerHTML"?f=m:u=="children"||u in A||u=="value"&&"defaultValue"in A||u=="checked"&&"defaultChecked"in A||rc(n,u,null,m,s);for(u in A)m=A[u],u=="children"?d=m:u=="dangerouslySetInnerHTML"?h=m:u=="value"?v=m:u=="checked"?g=m:a&&typeof m!="function"||x[u]===m||rc(n,u,m,x[u],s);h?(a||f&&(h.__html==f.__html||h.__html==n.innerHTML)||(n.innerHTML=h.__html),e.__k=[]):(f&&(n.textContent=""),(b=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&ev.test(b))&&(s="http://www.w3.org/1999/xhtml"),um(l,d,e,t,i,s,r,o,r?r[0]:t.__k&&Us(t,0),a,c),r&&r.some(Ns)),a&&b!="textarea"||(u="value",b=="progress"&&v==null?n.removeAttribute(u):v==null||v===n[u]&&(b!="progress"||v)||rc(n,u,v,x[u],s),u="checked",g!=null&&g!=n[u]&&rc(n,u,g,x[u],s))}else x===A||a&&n.data==A||(n.data=A);return n}function Ih(n,e,t,i){try{typeof n=="function"?e?e.__x=n(e)||1:i&&(i=i.__c||i.__e)&&(e=i.__x)&&(i.__x=null,typeof e=="function"?e():n(null)):n.current=e}catch(s){xt.__e(s,t)}}function kh(n,e,t){var i,s,r,o;if(xt.unmount&&xt.unmount(n),!(i=n.ref)||i.current&&i.current!=n.__e||Ih(i,null,e,n),i=n.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(a){xt.__e(a,e)}i.__P=i.__n=null}if(i=n.__k)for(o=0;o<i.length;o++)i[o]&&kh(i[o],e,typeof n.type!="function"||t&&!n.props.__P);t||((i=n.__c)&&(i=i.__z)&&(s=cc(i,r=[]))&&(i==n.__e&&r.some(Ns),Ns(s),Ns(i)),Ns(n.__e)),n.__e=n.__c=n.__=null}function rv(n,e,t){return this.constructor(n,t)}function Lh(n,e){var t,i,s,r;xt.__&&xt.__(n,e),e.nodeType==9&&(e=e.documentElement),i=(t=n&&32&n.__u)?null:e.__k,e.__k=mo(fc,{children:[n]}),s=[],r=[],Ph(e,e.__k,i||uc,uc,e.namespaceURI,i?null:e.firstChild?Rh.call(e.childNodes):null,s,i?i.__e:e.firstChild,t,r),dm(s,e.__k,r),e.__k.props.children=null}xt={__e:function(n,e,t,i){for(var s,r,o;e=e.__;)if((s=e.__c)&&(e=s.__v)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(n)),s.componentDidCatch&&(s.componentDidCatch(n,i||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){n=a}}throw lc=0,n}},sm=0,Kx=function(n){return n!=null&&n.constructor===go},ac.prototype.setState=function(n,e){var t=this.__s;t&&t!=this.state||(t=this.__s=Os({},this.state)),typeof n=="function"&&(n=n(Os({},t),this.props)),n&&(Os(t,n),this.__v&&(e&&this.__k.push(e),nm(this)))},ac.prototype.forceUpdate=function(n){this.__v&&(this.__g|=4,n&&this.__h.push(n),nm(this))},ac.prototype.render=fc,os=[],lc=0,rm=function(n,e){return n.__v.__b-e.__v.__b},oc=Symbol(),om=/(PointerCapture)$|Capture$/i,Ch=0,Ah={},Qx=0;var jm=0,gf=1,Jm=2;var Zs=1,Km=2,Wr=3,_s=0,Zt=1,ki=2,Zi=0,$r=1,xs=2,_f=3,xf=4,Qm=5;var js=100,e0=101,t0=102,n0=103,i0=104,s0=200,r0=201,o0=202,a0=203,vf=204,yf=205,c0=206,l0=207,u0=208,h0=209,f0=210,d0=211,p0=212,m0=213,g0=214,Gc=0,Wc=1,$c=2,Ir=3,Xc=4,qc=5,Yc=6,Zc=7,bf=0,_0=1,x0=2,Li=0,ta=1,na=2,ia=3,sa=4,ra=5,oa=6,Js=7;var Mf=300,ji=301,vs=302,aa=303,ca=304,jc=1e3,Ei=1001,Jc=1002,It=1003,Tl=1004;var Sf=1005;var ln=1006,v0=1007;var Ks=1008;var Nn=1009,wf=1010,Tf=1011,Xr=1012,El=1013,pi=1014,An=1015,jt=1016,Al=1017,Cl=1018,Qs=1020,Ef=35902,Af=35899,Cf=1021,Rf=1022,mi=1023,Ci=1026,Di=1027,Rl=1028,Pl=1029,ys=1030,Il=1031;var kl=1033,la=33776,ua=33777,ha=33778,fa=33779,Ll=35840,Dl=35841,Nl=35842,Ol=35843,Ul=36196,Fl=37492,Bl=37496,zl=37488,Hl=37489,da=37490,Vl=37491,Gl=37808,Wl=37809,$l=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,eu=37819,tu=37820,nu=37821,iu=36492,su=36494,ru=36495,ou=36283,au=36284,pa=36285,cu=36286;var Ao=2300,Kc=2301,Hc=2302,of=2303,af=2400,cf=2401,lf=2402;var y0=3200;var lu=0,b0=1,Ji="",Vn="srgb",Co="srgb-linear",Ro="linear",ct="srgb";var Vc=7680;var M0=519,S0=512,w0=513,T0=514,Pf=515,E0=516,A0=517,If=518,kf=519,C0=35044;var Lf="300 es",Kn=2e3,kr=2001;function ov(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var av={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(av.Float16Array=Float16Array);function cv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R0(){let n=Po("canvas");return n.style.display="block",n}var pm={},Lr=null;function Df(...n){let e="THREE."+n.shift();Lr?Lr("log",e,...n):console.log(e,...n)}function P0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=P0(n);let e="THREE."+n.shift();if(Lr)Lr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=P0(n);let e="THREE."+n.shift();if(Lr)Lr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ai(...n){let e=n.join(" ");e in pm||(pm[e]=!0,We(...n))}function I0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var k0={[Gc]:Gc,[$c]:Yc,[Xc]:Xc,[Ir]:qc,[Wc]:Wc,[Yc]:$c,[Zc]:Zc,[qc]:Ir},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,So=Math.PI/180,Dr=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Nf(n,e){return(n%e+e)%e}function lv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uv(n,e,t){return n!==e?(t-n)/(e-n):0}function wo(n,e,t){return(1-t)*n+t*e}function hv(n,e,t,i){return wo(n,e,1-Math.exp(-t*i))}function fv(n,e=1){return e-Math.abs(Nf(n,e*2)-e)}function dv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gv(n,e){return n+Math.random()*(e-n)}function _v(n){return n*(.5-Math.random())}function xv(n){n!==void 0&&(mm=n);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vv(n){return n*So}function yv(n){return n*Dr}function bv(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mv(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ma(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sv(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Of(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function D0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var On={DEG2RAD:So,RAD2DEG:Dr,generateUUID:qr,clamp:Je,euclideanModulo:Nf,mapLinear:lv,inverseLerp:uv,lerp:wo,damp:hv,pingpong:fv,smoothstep:dv,smootherstep:pv,randInt:mv,randFloat:gv,randFloatSpread:_v,seededRandom:xv,degToRad:vv,radToDeg:yv,isPowerOfTwo:bv,ceilPowerOfTwo:Mv,floorPowerOfTwo:ma,setQuaternionFromProperEuler:Sv,normalize:D0,denormalize:L0},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let _=1-a;if(g<.9995){let x=Math.acos(g),A=Math.sin(x);_=Math.sin(_*x)/A,a=Math.sin(a*x)/A,c=c*_+f*a,l=l*_+d*a,u=u*_+m*a,h=h*_+v*a}else{c=c*_+f*a,l=l*_+d*a,u=u*_+m*a,h=h*_+v*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new U,gm=new Qn,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],_=s[6],x=s[1],A=s[4],b=s[7],T=s[2],M=s[5],p=s[8];return r[0]=o*v+a*x+c*T,r[3]=o*g+a*A+c*M,r[6]=o*_+a*b+c*p,r[1]=l*v+u*x+h*T,r[4]=l*g+u*A+h*M,r[7]=l*_+u*b+h*p,r[2]=f*v+d*x+m*T,r[5]=f*g+d*A+m*M,r[8]=f*_+d*b+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new Ye,_m=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xm=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wv(){let n={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Co]:{primaries:e,whitePoint:i,transfer:Ro,toXYZ:_m,fromXYZ:xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:_m,fromXYZ:xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),n}var nt=wv();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,Qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gr===void 0&&(gr=Po("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tv=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var Ev=0,Uh=new U,Dn=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=ln,o=Ks,a=mi,c=Nn,l=n.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=qr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jc:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jc:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Mf;Dn.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],_=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,b=(d+1)/2,T=(_+1)/2,M=(u+f)/4,p=(h+v)/4,y=(m+g)/4;return A>b&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=M/i,r=p/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=y/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=y/r),this.set(i,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Io=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,v,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=c,_[2]=l,_[6]=u,_[10]=h,_[14]=f,_[3]=d,_[7]=m,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Av,e,Cv)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),as.crossVectors(i,zn),as.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),as.crossVectors(i,zn)),as.normalize(),dc.crossVectors(zn,as),s[0]=as.x,s[4]=dc.x,s[8]=zn.x,s[1]=as.y,s[5]=dc.y,s[9]=zn.y,s[2]=as.z,s[6]=dc.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],_=i[14],x=i[3],A=i[7],b=i[11],T=i[15],M=s[0],p=s[4],y=s[8],w=s[12],S=s[1],R=s[5],I=s[9],k=s[13],L=s[2],D=s[6],G=s[10],O=s[14],Z=s[3],V=s[7],J=s[11],Q=s[15];return r[0]=o*M+a*S+c*L+l*Z,r[4]=o*p+a*R+c*D+l*V,r[8]=o*y+a*I+c*G+l*J,r[12]=o*w+a*k+c*O+l*Q,r[1]=u*M+h*S+f*L+d*Z,r[5]=u*p+h*R+f*D+d*V,r[9]=u*y+h*I+f*G+d*J,r[13]=u*w+h*k+f*O+d*Q,r[2]=m*M+v*S+g*L+_*Z,r[6]=m*p+v*R+g*D+_*V,r[10]=m*y+v*I+g*G+_*J,r[14]=m*w+v*k+g*O+_*Q,r[3]=x*M+A*S+b*L+T*Z,r[7]=x*p+A*R+b*D+T*V,r[11]=x*y+A*I+b*G+T*J,r[15]=x*w+A*k+b*O+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],_=e[15],x=c*d-l*f,A=a*d-l*h,b=a*f-c*h,T=o*d-l*u,M=o*f-c*u,p=o*h-a*u;return t*(v*x-g*A+_*b)-i*(m*x-g*T+_*M)+s*(m*A-v*T+_*p)-r*(m*b-v*M+g*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],_=e[15],x=t*a-i*o,A=t*c-s*o,b=t*l-r*o,T=i*c-s*a,M=i*l-r*a,p=s*l-r*c,y=u*v-h*m,w=u*g-f*m,S=u*_-d*m,R=h*g-f*v,I=h*_-d*v,k=f*_-d*g,L=x*k-A*I+b*R+T*S-M*w+p*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(a*k-c*I+l*R)*D,e[1]=(s*I-i*k-r*R)*D,e[2]=(v*p-g*M+_*T)*D,e[3]=(f*M-h*p-d*T)*D,e[4]=(c*S-o*k-l*w)*D,e[5]=(t*k-s*S+r*w)*D,e[6]=(g*b-m*p-_*A)*D,e[7]=(u*p-f*b+d*A)*D,e[8]=(o*I-a*S+l*y)*D,e[9]=(i*S-t*I-r*y)*D,e[10]=(m*M-v*b+_*x)*D,e[11]=(h*b-u*M-d*x)*D,e[12]=(a*w-o*R-c*y)*D,e[13]=(t*R-i*w+s*y)*D,e[14]=(v*A-m*T-g*x)*D,e[15]=(u*T-h*A+f*x)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,_=a*h,x=c*l,A=c*u,b=c*h,T=i.x,M=i.y,p=i.z;return s[0]=(1-(v+_))*T,s[1]=(d+b)*T,s[2]=(m-A)*T,s[3]=0,s[4]=(d-b)*M,s[5]=(1-(f+_))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+A)*p,s[9]=(g-x)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),c=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let l=1/o,u=1/a,h=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Kn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Kn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Kn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Kn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_r=new U,ci=new lt,Av=new U(0,0,0),Cv=new U(1,1,1),as=new U,dc=new U,zn=new U,vm=new lt,ym=new Qn,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ym.setFromEuler(this),this.setFromQuaternion(ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rv=0,bm=new U,xr=new Qn,zi=new lt,pc=new U,_o=new U,Pv=new U,Iv=new Qn,Mm=new U(1,0,0),Sm=new U(0,1,0),wm=new U(0,0,1),Tm={type:"added"},kv={type:"removed"},vr={type:"childadded",child:null},Fh={type:"childremoved",child:null},Bh=!0,zh=!0,un=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Pi,i=new Qn,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ye}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Mm,e)}rotateY(e){return this.rotateOnAxis(Sm,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,t){return bm.copy(e).applyQuaternion(this.quaternion),this.position.add(bm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mm,e)}translateY(e){return this.translateOnAxis(Sm,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(_o,pc,this.up):zi.lookAt(pc,_o,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(zi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),vr.child=e,this.dispatchEvent(vr),vr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,Pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh=e}};un.DEFAULT_UP=new U(0,1,0);var Gt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lv={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),_=this._getHandJoint(l,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=Nf(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Hh(o,r,e+1/3),this.g=Hh(o,r,e),this.b=Hh(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=N0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return nt.workingToColorSpace(_n.copy(this),e),Math.round(Je(_n.r*255,0,255))*65536+Math.round(Je(_n.g*255,0,255))*256+Math.round(Je(_n.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vn){nt.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Fs),li.s===0&&(li.h=Fs.h),Fs.s===0&&(Fs.h=li.h);let i=wo(li.h,Fs.h,t),s=wo(li.s,Fs.s,t),r=wo(li.l,Fs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Me;Me.NAMES=N0;var ko=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Lo=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new U,Hi=new U,Vh=new U,Vi=new U,yr=new U,br=new U,Em=new U,Gh=new U,Wh=new U,$h=new U,Xh=new Mt,qh=new Mt,Yh=new Mt,Do=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ui.subVectors(s,t),Hi.subVectors(i,t),Vh.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Hi),c=ui.dot(Vh),l=Hi.dot(Hi),u=Hi.dot(Vh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector(qh,r.y),o.addScaledVector(Yh,r.z),o}static isFrontFacing(e,t,i,s){return ui.subVectors(i,t),Hi.subVectors(e,t),ui.cross(Hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ui.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,i),br.subVectors(r,i),Gh.subVectors(e,i);let c=yr.dot(Gh),l=br.dot(Gh);if(c<=0&&l<=0)return t.copy(i);Wh.subVectors(e,s);let u=yr.dot(Wh),h=br.dot(Wh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(yr,o);$h.subVectors(e,r);let d=yr.dot($h),m=br.dot($h);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(br,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Em.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Em,a);let _=1/(g+v+f);return o=v*_,a=f*_,t.copy(i).addScaledVector(yr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xo),gc.subVectors(this.max,xo),Mr.subVectors(e.a,xo),Sr.subVectors(e.b,xo),wr.subVectors(e.c,xo),!Zh(Dv,Mr,Sr,wr,gc)))return!1;cs.subVectors(Sr,Mr),ls.subVectors(wr,Sr),Bs.subVectors(Mr,wr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Bs.y,Bs.x,0];return Zh(t,Mr,Sr,wr,gc)?(_c.crossVectors(cs,ls),t=[_c.x,_c.y,_c.z],Zh(t,Mr,Sr,wr,gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new U,new U,new U,new U,new U,new U,new U,new U],hi=new U,mc=new Ii,Mr=new U,Sr=new U,wr=new U,cs=new U,ls=new U,Bs=new U,xo=new U,gc=new U,_c=new U,zs=new U,Dv=[1,0,0,0,1,0,0,0,1];function Zh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=i.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Vt=new U,xc=new Te,Nv=0,Wt=class extends Ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=C0,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Of(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):L0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):D0(e,this.array)}};var Gs=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ws=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ov=new Ii,vo=new U,jh=new U,di=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ov.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(vo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(jh)),this.expandByPoint(vo.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uv=0,Jn=new lt,Jh=new un,Tr=new U,Hn=new Ii,yo=new Ii,wi=new U,vc=new U,yc=new U,kt=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ov(e)?Ws:Gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Jh.lookAt(e),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,Hn.min),yc.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(vc.addVectors(Hn.min,yo.min),yc.addVectors(Hn.max,yo.max),Hn.expandByPoint(vc),Hn.expandByPoint(yc)):(Hn.expandByPoint(yo.min),Hn.expandByPoint(yo.max))}Hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wi.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(e,l),wi.add(Tr)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let w=0;w<i.count;w++)a[w]=new U,c[w]=new U;let u=new U,h=new U,f=new U,d=new Te,m=new Te,v=new Te,g=new U,_=new U;function x(w,S,R){l[w]=l[S]=l[R]=1,u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),v.fromBufferAttribute(r,R),h.sub(u),f.sub(u),m.sub(d),v.sub(d);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(I),_.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(I),a[w].add(g),a[S].add(g),a[R].add(g),c[w].add(_),c[S].add(_),c[R].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let w=0,S=A.length;w<S;++w){let R=A[w],I=R.start,k=R.count;for(let L=I,D=Math.min(e.count,I+k);L<D;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let b=new U,T=new U,M=new U,p=new U;function y(w){M.fromBufferAttribute(s,w),p.copy(M);let S=a[w];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,S);let I=T.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,I)}for(let w=0,S=i.count;w<S;++w)l[w]&&y(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let _=0;_<u;_++)f[m++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kh=new U,Fv=new U,Bv=new Ye,fi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Kh.subVectors(i,t).cross(Fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Bv.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zv=0,Xi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=$r,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=yf,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new U,Qh=new U,bc=new U,Mc=new U,Fr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qh.copy(e).add(t).multiplyScalar(.5),bc.copy(t).sub(e).normalize(),Mc.copy(this.origin).sub(Qh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bc),a=Mc.dot(this.direction),c=-Mc.dot(bc),l=Mc.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qh).addScaledVector(bc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,g=t.z-o.z,_=i.x-o.x,x=i.y-o.y,A=i.z-o.z,b=Math.abs(c),T=Math.abs(l),M=Math.abs(u),p,y,w,S,R,I,k,L,D,G,O,Z;if(b>=T&&b>=M?(w=c,I=h,D=m,Z=_,c>=0?(p=l,y=u,S=f,R=d,k=v,L=g,G=x,O=A):(p=u,y=l,S=d,R=f,k=g,L=v,G=A,O=x)):T>=M?(w=l,I=f,D=v,Z=x,l>=0?(p=u,y=c,S=d,R=h,k=g,L=m,G=A,O=_):(p=c,y=u,S=h,R=d,k=m,L=g,G=_,O=A)):(w=u,I=d,D=g,Z=A,u>=0?(p=c,y=l,S=h,R=f,k=m,L=v,G=_,O=x):(p=l,y=c,S=f,R=h,k=v,L=m,G=x,O=_)),w===0)return null;let V=p/w,J=y/w,Q=1/w,ie=S-V*I,Ee=R-J*I,X=k-V*D,ae=L-J*D,fe=G-V*Z,me=O-J*Z,ge=fe*ae-me*X,Ue=ie*me-Ee*fe,mt=X*Ee-ae*ie;if(s){if(ge<0||Ue<0||mt<0)return null}else if((ge<0||Ue<0||mt<0)&&(ge>0||Ue>0||mt>0))return null;let De=ge+Ue+mt;if(De===0)return null;let st=Q*(ge*I+Ue*D+mt*Z);return(De>0?st<0:st>0)?null:this.at(st/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Am=new lt,Hs=new Fr,Sc=new di,Cm=new U,wc=new U,Tc=new U,Ec=new U,Rm=new U,Pm=new U,Im=new U,Ac=new Te,Cc=new Te,Rc=new Te,ef=new Mt,Pc=new Mt,km=new U,Ic=new U,gt=class extends un{constructor(e=new kt,t=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Pc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(ef.fromBufferAttribute(o[l],t),a?Pc.addScaledVector(ef,h):Pc.addScaledVector(ef.sub(i),h))}i.add(Pc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(Sc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Sc,Cm)===null||Hs.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(Am.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Am),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],_=o[g.materialIndex],x=Math.max(g.start,d.start),A=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,T=A;b<T;b+=3){let M=a.getX(b),p=a.getX(b+1),y=a.getX(b+2);s=kc(this,_,e,i,l,u,h,M,p,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,_=v;g<_;g+=3){let x=a.getX(g),A=a.getX(g+1),b=a.getX(g+2);s=kc(this,o,e,i,l,u,h,x,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],_=o[g.materialIndex],x=Math.max(g.start,d.start),A=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,T=A;b<T;b+=3){let M=b,p=b+1,y=b+2;s=kc(this,_,e,i,l,u,h,M,p,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,_=v;g<_;g+=3){let x=g,A=g+1,b=g+2;s=kc(this,o,e,i,l,u,h,x,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Hv(n,e,t,i,s,r,o,a){let c;if(e.side===Zt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===_s,a),c===null)return null;Ic.copy(a),Ic.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ic);return l<t.near||l>t.far?null:{distance:l,point:Ic.clone(),object:n}}function kc(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,wc),n.getVertexAttribute("position",c,Tc),n.getVertexAttribute("position",l,Ec);let u=Hv(n,e,t,i,wc,Tc,Ec,km);if(u){let h=new U;Do.getBarycoord(km,wc,Tc,Ec,h),s&&(n.getVertexAttribute("uv",a,Ac),n.getVertexAttribute("uv",c,Cc),n.getVertexAttribute("uv",l,Rc),u.uv=new Te().addScaledVector(Ac,h.x).addScaledVector(Cc,h.y).addScaledVector(Rc,h.z)),r&&(n.getVertexAttribute("uv1",a,Ac),n.getVertexAttribute("uv1",c,Cc),n.getVertexAttribute("uv1",l,Rc),u.uv1=new Te().addScaledVector(Ac,h.x).addScaledVector(Cc,h.y).addScaledVector(Rc,h.z)),o&&(n.getVertexAttribute("normal",a,Rm),n.getVertexAttribute("normal",c,Pm),n.getVertexAttribute("normal",l,Im),u.normal=new U().addScaledVector(Rm,h.x).addScaledVector(Pm,h.y).addScaledVector(Im,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Do.getNormal(wc,Tc,Ec,f.normal),u.face=f,u.barycoord=h}return u}var $s=class extends Dn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=It,u=It,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new lt,Lm=new lt,Lc=[],Dm=new Ii,Vv=new lt,bo=new gt,Mo=new di,Xs=class extends gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Dm.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Mo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Lm.multiplyMatrices(i,Er),bo.matrixWorld=Lm,bo.raycast(e,Lc);for(let o=0,a=Lc.length;o<a;o++){let c=Lc[o];c.instanceId=r,c.object=this,t.push(c)}Lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,Rl,An));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new di,Gv=new Te(.5,.5),Dc=new U,fs=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],_=r[11],x=r[12],A=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,_-m,T-x).normalize(),s[1].setComponents(l+o,d+u,_+m,T+x).normalize(),s[2].setComponents(l+a,d+h,_+v,T+A).normalize(),s[3].setComponents(l-a,d-h,_-v,T-A).normalize(),i)s[4].setComponents(c,f,g,b).normalize(),s[5].setComponents(l-c,d-f,_-g,T-b).normalize();else if(s[4].setComponents(l-c,d-f,_-g,T-b).normalize(),t===Kn)s[5].setComponents(l+c,d+f,_+g,T+b).normalize();else if(t===kr)s[5].setComponents(c,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Gv.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dc.x=s.normal.x>0?e.max.x:e.min.x,Dc.y=s.normal.y>0?e.max.y:e.min.y,Dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nm=new lt,nl=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(Nm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var il=class extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Om=new lt,uf=new Fr,Nc=new di,Oc=new U,zr=class extends un{constructor(e=new kt,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;Om.copy(s).invert(),uf.copy(e.ray).applyMatrix4(Om);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Oc.fromBufferAttribute(h,g),Um(Oc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Oc.fromBufferAttribute(h,m),Um(Oc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Um(n,e,t,i,s,r,o){let a=uf.distanceSqToPoint(n);if(a<t){let c=new U;uf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var No=class extends Dn{constructor(e=[],t=ji,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var qi=class extends Dn{constructor(e,t,i=pi,s,r,o,a=It,c=It,l,u=Ci,h=1){if(u!==Ci&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends qi{constructor(e,t=pi,i=ji,s,r,o=It,a=It,c,l=Ci){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ds=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function m(v,g,_,x,A,b,T,M,p,y,w){let S=b/p,R=T/y,I=b/2,k=T/2,L=M/2,D=p+1,G=y+1,O=0,Z=0,V=new U;for(let J=0;J<G;J++){let Q=J*R-k;for(let ie=0;ie<D;ie++){let Ee=ie*S-I;V[v]=Ee*x,V[g]=Q*A,V[_]=L,l.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[_]=M>0?1:-1,u.push(V.x,V.y,V.z),h.push(ie/p),h.push(1-J/y),O+=1}}for(let J=0;J<y;J++)for(let Q=0;Q<p;Q++){let ie=f+Q+D*J,Ee=f+Q+D*(J+1),X=f+(Q+1)+D*(J+1),ae=f+(Q+1)+D*J;c.push(ie,Ee,ae),c.push(Ee,X,ae),Z+=6}a.addGroup(d,Z,w),d+=Z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fo=class n extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,u=new Te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var sl=class n extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let A=new U,b=new U,T=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],A),d(t[M+1],b),d(t[M+2],T),c(A,b,T,x)}function c(x,A,b,T){let M=T+1,p=[];for(let y=0;y<=M;y++){p[y]=[];let w=x.clone().lerp(b,y/M),S=A.clone().lerp(b,y/M),R=M-y;for(let I=0;I<=R;I++)I===0&&y===M?p[y][I]=w:p[y][I]=w.clone().lerp(S,I/R)}for(let y=0;y<M;y++)for(let w=0;w<2*(M-y)-1;w++){let S=Math.floor(w/2);w%2===0?(f(p[y][S+1]),f(p[y+1][S]),f(p[y][S])):(f(p[y][S+1]),f(p[y+1][S+1]),f(p[y+1][S]))}}function l(x){let A=new U;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(x),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){let x=new U;for(let A=0;A<r.length;A+=3){x.x=r[A+0],x.y=r[A+1],x.z=r[A+2];let b=g(x)/2/Math.PI+.5,T=_(x)/Math.PI+.5;o.push(b,1-T)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let A=o[x+0],b=o[x+2],T=o[x+4],M=Math.max(A,b,T),p=Math.min(A,b,T);M>.9&&p<.1&&(A<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,A){let b=x*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function m(){let x=new U,A=new U,b=new U,T=new U,M=new Te,p=new Te,y=new Te;for(let w=0,S=0;w<r.length;w+=9,S+=6){x.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(o[S+0],o[S+1]),p.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),T.copy(x).add(A).add(b).divideScalar(3);let R=g(T);v(M,S+0,x,R),v(p,S+2,A,R),v(y,S+4,b,R)}}function v(x,A,b,T){T<0&&x.x===1&&(o[A]=x.x-1),b.x===0&&b.z===0&&(o[A]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Te:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,s=[],r=[],o=[],a=new U,c=new lt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bo=class extends ei{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends Bo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Fm=new U,Bm=new U,tf=new Uf,nf=new Uf,sf=new Uf,Yi=class extends ei{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Bm.subVectors(s[0],s[1]).add(s[0]),l=Bm);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),tf.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),nf.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),sf.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),nf.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),sf.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(tf.calc(c),nf.calc(c),sf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Wv(n,e){let t=1-n;return t*t*e}function $v(n,e){return 2*(1-n)*n*e}function Xv(n,e){return n*n*e}function To(n,e,t,i){return Wv(n,e)+$v(n,t)+Xv(n,i)}function qv(n,e){let t=1-n;return t*t*t*e}function Yv(n,e){let t=1-n;return 3*t*t*n*e}function Zv(n,e){return 3*(1-n)*n*n*e}function jv(n,e){return n*n*n*e}function Eo(n,e,t,i,s){return qv(n,e)+Yv(n,t)+Zv(n,i)+jv(n,s)}var ol=class extends ei{constructor(e=new Te,t=new Te,i=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends ei{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y),Eo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends ei{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends ei{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ei{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ei{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(To(e,s.x,r.x,o.x),To(e,s.y,r.y,o.y),To(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(zm(a,c.x,l.x,u.x,h.x),zm(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Jv=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:Yi,CubicBezierCurve:ol,CubicBezierCurve3:al,EllipseCurve:Bo,LineCurve:cl,LineCurve3:ll,QuadraticBezierCurve:ul,QuadraticBezierCurve3:zo,SplineCurve:hl});var Ho=class n extends sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vo=class n extends kt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new U,f=new Te,d=new U,m=new U,v=new U,g=0,_=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,d.x=_*1,d.y=-g,d.z=_*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,_=e[x+1].y-e[x].y,d.x=_*1,d.y=-g,d.z=_*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let A=i+x*u*s,b=Math.sin(A),T=Math.cos(A);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*b,h.y=e[M].y,h.z=e[M].x*T,o.push(h.x,h.y,h.z),f.x=x/t,f.y=M/(e.length-1),a.push(f.x,f.y);let p=c[3*M+0]*b,y=c[3*M+1],w=c[3*M+0]*T;l.push(p,y,w)}}for(let x=0;x<t;x++)for(let A=0;A<e.length-1;A++){let b=A+x*e.length,T=b,M=b+e.length,p=b+e.length+1,y=b+1;r.push(T,M,y),r.push(p,y,M)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qs=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let _=0;_<u;_++){let x=_*f-o;for(let A=0;A<l;A++){let b=A*h-r;m.push(b,-x,0),v.push(0,0,1),g.push(A/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let x=0;x<a;x++){let A=x+l*_,b=x+l*(_+1),T=x+1+l*(_+1),M=x+1+l*_;d.push(A,b,M),d.push(b,T,M)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Go=class n extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new U,f=new U,d=[],m=[],v=[],g=[];for(let _=0;_<=i;_++){let x=[],A=_/i,b=o+A*a,T=e*Math.cos(b),M=Math.sqrt(e*e-T*T),p=0;_===0&&o===0?p=.5/t:_===i&&c===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let w=y/t,S=s+w*r;h.x=-M*Math.cos(S),h.y=T,h.z=M*Math.sin(S),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(w+p,1-A),x.push(l++)}u.push(x)}for(let _=0;_<i;_++)for(let x=0;x<t;x++){let A=u[_][x+1],b=u[_][x],T=u[_+1][x],M=u[_+1][x+1];(_!==0||o>0)&&d.push(A,b,M),(_!==i-1||c<Math.PI)&&d.push(b,T,M)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wo=class n extends kt{constructor(e=new zo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Te,u=new U,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function v(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),x(),_()}function g(A){u=e.getPointAt(A/t,u);let b=o.normals[A],T=o.binormals[A];for(let M=0;M<=s;M++){let p=M/s*Math.PI*2,y=Math.sin(p),w=-Math.cos(p);c.x=w*b.x+y*T.x,c.y=w*b.y+y*T.y,c.z=w*b.z+y*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function _(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let T=(s+1)*(A-1)+(b-1),M=(s+1)*A+(b-1),p=(s+1)*A+b,y=(s+1)*(A-1)+b;m.push(T,M,y),m.push(M,p,y)}}function x(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)l.x=A/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Jv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hm(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function xn(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let s in i)e[s]=i[s]}return e}function Hm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ff(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Ki={clone:er,merge:xn},Qv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qv,this.fragmentShader=ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Kv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hr=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $o=class extends Xi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fl=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cf:r=e,a=2*t-i;break;case lf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,c=2*i-t;break;case lf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,_=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,A=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let T=0;T!==a;++T)r[T]=_*o[u+T]+x*o[l+T]+A*o[c+T]+b*o[h+T];return r}},ml=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},gl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(s-t),v=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*v+o[c+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[l+m],g=o[c+m],_=d*f+m*2,x=h[_],A=h[_+1],b=e*f+m*2,T=u[b],M=u[b+1],p=ny(i,t,x,T,s);r[m]=O0(p,v,A,M,g)}return r}};function O0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ty(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ny(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=O0(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=ty(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Uc(e.settings)&&(i.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Kc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Uc(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Uc(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ge("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&cv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Kc;var ms=class extends Gn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ao;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="color";var vl=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="number";var yl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Gn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ao;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Vr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rf=new lt,Wm=new U,$m=new U,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wm),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fc=new U,Bc=new Qn,Ti=new U,Zo=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fc,Bc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Bc,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Fc,Bc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Bc,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new U,Xm=new Te,qm=new Te,cn=class extends Zo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Xm,qm),t.subVectors(qm,Xm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hf=class extends Yo{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},jo=class extends Vr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ys=class extends Zo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends Yo{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new ff}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Rr=1,Gr=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let r=new cn(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let o=new cn(Cr,Rr,e,t);o.layers=this.layers,this.add(o);let a=new cn(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let c=new cn(Cr,Rr,e,t);c.layers=this.layers,this.add(c);let l=new cn(Cr,Rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},wl=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ko=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=iy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function iy(){this._document.hidden===!1&&this.reset()}var Bf="\\[\\]\\.:\\/",sy=new RegExp("["+Bf+"]","g"),zf="[^"+Bf+"]",ry="[^"+Bf.replace("\\.","")+"]",oy=/((?:WC+[\/:])*)/.source.replace("WC",zf),ay=/(WCOD+)?/.source.replace("WCOD",ry),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zf),ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zf),uy=new RegExp("^"+oy+ay+cy+ly+"$"),hy=["material","materials","bones","map"],zc=["__proto__","constructor","prototype"],df=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(e){let t=uy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(zc.includes(i)||zc.includes(t.objectIndex)||zc.includes(s)||zc.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=df;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a2=new Float32Array(1);var Ym=new lt,Qo=class{constructor(e,t,i=0,s=1/0){this.ray=new Fr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ge("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ym.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(e,t=!0,i=[]){return pf(e,this,i,t),i.sort(Zm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)pf(e[s],this,i,t);return i.sort(Zm),i}};function Zm(n,e){return n.distance-e.distance}function pf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)pf(r[o],e,t,!0)}}var ea=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Hf(n,e,t,i){let s=fy(i);switch(t){case Cf:return n*e;case Rl:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case Il:return n*e*2/s.components*s.byteLength;case Rf:return n*e*3/s.components*s.byteLength;case mi:return n*e*4/s.components*s.byteLength;case kl:return n*e*4/s.components*s.byteLength;case la:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ol:return Math.max(n,16)*Math.max(e,8)/4;case Ll:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Ul:case Fl:case zl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:case da:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case iu:case su:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pa:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fy(n){switch(n){case Nn:case wf:return{byteLength:1,components:1};case Xr:case Tf:case jt:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case pi:case El:case An:return{byteLength:4,components:1};case Ef:case Af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vy(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,My=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ey=`#ifdef USE_AOMAP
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
#endif`,Ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cy=`#ifdef USE_BATCHING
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
#endif`,Ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Py=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ly=`#ifdef USE_IRIDESCENCE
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
#endif`,Dy=`#ifdef USE_BUMPMAP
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
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gy=`#define PI 3.141592653589793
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
} // validated`,Wy=`vec3 transformedNormal = objectNormal;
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
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",jy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,x1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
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
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sb=`float getShadowMask() {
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
}`,rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ob=`#ifdef USE_SKINNING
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
#endif`,ab=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ub=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,db=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#ifdef USE_TRANSMISSION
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yb=`uniform sampler2D t2D;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mb=`uniform float backgroundBlurriness;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`#include <common>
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
}`,Eb=`#if DEPTH_PACKING == 3200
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
}`,Ab=`#define DISTANCE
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
}`,Cb=`#define DISTANCE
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`uniform float scale;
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
}`,kb=`uniform vec3 diffuse;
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
}`,Lb=`#include <common>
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
}`,Db=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,Ub=`#define MATCAP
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
}`,Fb=`#define MATCAP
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
}`,Bb=`#define NORMAL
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
}`,zb=`#define NORMAL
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
}`,Hb=`#define PHONG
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
}`,Vb=`#define PHONG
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
}`,Gb=`#define STANDARD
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
}`,Wb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Xb=`#define TOON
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
}`,qb=`uniform float size;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,Zb=`#include <common>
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
}`,jb=`uniform vec3 color;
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
}`,Jb=`uniform float rotation;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:yy,alphahash_pars_fragment:by,alphamap_fragment:My,alphamap_pars_fragment:Sy,alphatest_fragment:wy,alphatest_pars_fragment:Ty,aomap_fragment:Ey,aomap_pars_fragment:Ay,batching_pars_vertex:Cy,batching_vertex:Ry,begin_vertex:Py,beginnormal_vertex:Iy,bsdfs:ky,iridescence_fragment:Ly,bumpmap_pars_fragment:Dy,clipping_planes_fragment:Ny,clipping_planes_pars_fragment:Oy,clipping_planes_pars_vertex:Uy,clipping_planes_vertex:Fy,color_fragment:By,color_pars_fragment:zy,color_pars_vertex:Hy,color_vertex:Vy,common:Gy,defaultnormal_vertex:Wy,displacementmap_pars_vertex:$y,displacementmap_vertex:Xy,emissivemap_fragment:qy,emissivemap_pars_fragment:Yy,colorspace_fragment:Zy,colorspace_pars_fragment:jy,envmap_fragment:Jy,envmap_common_pars_fragment:Ky,envmap_pars_fragment:Qy,envmap_pars_vertex:e1,envmap_physical_pars_fragment:h1,envmap_vertex:t1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:r1,gradientmap_pars_fragment:o1,lightmap_pars_fragment:a1,lights_lambert_fragment:c1,lights_lambert_pars_fragment:l1,lights_pars_begin:u1,lights_toon_fragment:f1,lights_toon_pars_fragment:d1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:_1,lights_fragment_begin:x1,lights_fragment_maps:v1,lights_fragment_end:y1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:T1,map_fragment:E1,map_pars_fragment:A1,map_particle_fragment:C1,map_particle_pars_fragment:R1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:k1,morphcolor_vertex:L1,morphnormal_vertex:D1,morphtarget_pars_vertex:N1,morphtarget_vertex:O1,normal_fragment_begin:U1,normal_fragment_maps:F1,normal_pars_fragment:B1,normal_pars_vertex:z1,normal_vertex:H1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:Z1,project_vertex:j1,dithering_fragment:J1,dithering_pars_fragment:K1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:eb,shadowmap_pars_fragment:tb,shadowmap_pars_vertex:nb,shadowmap_vertex:ib,shadowmask_pars_fragment:sb,skinbase_vertex:rb,skinning_pars_vertex:ob,skinning_vertex:ab,skinnormal_vertex:cb,specularmap_fragment:lb,specularmap_pars_fragment:ub,tonemapping_fragment:hb,tonemapping_pars_fragment:fb,transmission_fragment:db,transmission_pars_fragment:pb,uv_pars_fragment:mb,uv_pars_vertex:gb,uv_vertex:_b,worldpos_vertex:xb,background_vert:vb,background_frag:yb,backgroundCube_vert:bb,backgroundCube_frag:Mb,cube_vert:Sb,cube_frag:wb,depth_vert:Tb,depth_frag:Eb,distance_vert:Ab,distance_frag:Cb,equirect_vert:Rb,equirect_frag:Pb,linedashed_vert:Ib,linedashed_frag:kb,meshbasic_vert:Lb,meshbasic_frag:Db,meshlambert_vert:Nb,meshlambert_frag:Ob,meshmatcap_vert:Ub,meshmatcap_frag:Fb,meshnormal_vert:Bb,meshnormal_frag:zb,meshphong_vert:Hb,meshphong_frag:Vb,meshphysical_vert:Gb,meshphysical_frag:Wb,meshtoon_vert:$b,meshtoon_frag:Xb,points_vert:qb,points_frag:Yb,shadow_vert:Zb,shadow_frag:jb,sprite_vert:Jb,sprite_frag:Kb},xa=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new No(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:Zi});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===Ks&&(t.minFilter=ln),new Gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},fu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new gt(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ji||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function du(n,e,t){return new xa(n,{minFilter:Ks,generateMipmaps:e,type:jt,colorSpace:Co,depthBuffer:t})}function Zr(n,e,t){return new Pt({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Zt,blending:Zi,depthTest:!1,depthWrite:!1})}function F0(n){return Zr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(n){return Zr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qb=256,z0=256,eM=512,Wf=class{constructor(e){this._cubeMapGenerator=new fu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ma(6/r),16),Qb),a=Math.min(2*o,z0),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=du(o,!1,!1),i.texture.minFilter=ln);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tM());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ji||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ma(s),z0),eM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=du(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tM(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Oi={basic:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:xn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:xn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:xn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:xn([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:xn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:xn([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:xn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:xn([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:xn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:xn([Ae.lights,Ae.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Oi.physical={uniforms:xn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var uu={r:0,b:0,g:0},nM=new lt,og=new Ye;og.set(-1,0,0,0,1,0,0,0,1);function iM(n,e,t,i,s,r){let o=new Me(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,m=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let p=M.mapping;(p===ji||p===vs||p===aa||p===ca)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=e.get(M)}return M}function g(T){let M=T.background,p=d.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(T,p));let y=T.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==y){let w=M.image;if(!(w&&(M.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new Wf(n)),p.renderTarget=m.fromTexture(M,y,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function _(T){let M=!1,p=v(T);p===null?A(o,a):p&&p.isColor&&(A(p,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,M){let p=v(M);p&&p.isCubeTexture?(l===void 0&&(l=new gt(new ds(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:er(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nM.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(og),l.material.toneMapped=nt.getTransfer(p.colorSpace)!==ct,(u!==p||h!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new gt(new qs(2,2),new Pt({name:"BackgroundMaterial",uniforms:er(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nt.getTransfer(p.colorSpace)!==ct,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function A(T,M){T.getRGB(uu,Ff(n)),t.buffers.color.setClear(uu.r,uu.g,uu.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,A(o,a)},render:_,addToRenderList:x,dispose:b}}function sM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,I,k,L,D){let G=!1,O=h(R,L,k,I);r!==O&&(r=O,l(r.object)),G=d(R,L,k,D),G&&m(R,L,k,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(R,I,k,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function h(R,I,k,L){let D=L.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let O=R.isInstancedMesh===!0?R.id:0,Z=G[O];Z===void 0&&(Z={},G[O]=Z);let V=Z[k.id];V===void 0&&(V={},Z[k.id]=V);let J=V[D];return J===void 0&&(J=f(c()),V[D]=J),J}function f(R){let I=[],k=[],L=[];for(let D=0;D<t;D++)I[D]=0,k[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,I,k,L){let D=r.attributes,G=I.attributes,O=0,Z=k.getAttributes();for(let V in Z)if(Z[V].location>=0){let Q=D[V],ie=G[V];if(ie===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),Q===void 0||Q.attribute!==ie||ie&&Q.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(R,I,k,L){let D={},G=I.attributes,O=0,Z=k.getAttributes();for(let V in Z)if(Z[V].location>=0){let Q=G[V];Q===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let ie={};ie.attribute=Q,Q&&Q.data&&(ie.data=Q.data),D[V]=ie,O++}r.attributes=D,r.attributesNum=O,r.index=L}function v(){let R=r.newAttributes;for(let I=0,k=R.length;I<k;I++)R[I]=0}function g(R){_(R,0)}function _(R,I){let k=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;k[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),D[R]!==I&&(n.vertexAttribDivisor(R,I),D[R]=I)}function x(){let R=r.newAttributes,I=r.enabledAttributes;for(let k=0,L=I.length;k<L;k++)I[k]!==R[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function A(R,I,k,L,D,G,O){O===!0?n.vertexAttribIPointer(R,I,k,D,G):n.vertexAttribPointer(R,I,k,L,D,G)}function b(R,I,k,L){v();let D=L.attributes,G=k.getAttributes(),O=I.defaultAttributeValues;for(let Z in G){let V=G[Z];if(V.location>=0){let J=D[Z];if(J===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let Q=J.normalized,ie=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let X=Ee.buffer,ae=Ee.type,fe=Ee.bytesPerElement,me=ae===n.INT||ae===n.UNSIGNED_INT||J.gpuType===El;if(J.isInterleavedBufferAttribute){let ge=J.data,Ue=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,mt=J.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let De=0;De<V.locationSize;De++)_(V.location+De,ge.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let De=0;De<V.locationSize;De++)g(V.location+De);n.bindBuffer(n.ARRAY_BUFFER,X);for(let De=0;De<V.locationSize;De++)A(V.location+De,ie/V.locationSize,ae,Q,Ue*fe,(mt+ie/V.locationSize*De)*fe,me)}else{if(J.isInstancedBufferAttribute){for(let ge=0;ge<V.locationSize;ge++)_(V.location+ge,J.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<V.locationSize;ge++)g(V.location+ge);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ge=0;ge<V.locationSize;ge++)A(V.location+ge,ie/V.locationSize,ae,Q,ie*fe,ie/V.locationSize*ge*fe,me)}}else if(O!==void 0){let Q=O[Z];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(V.location,Q);break;case 3:n.vertexAttrib3fv(V.location,Q);break;case 4:n.vertexAttrib4fv(V.location,Q);break;default:n.vertexAttrib1fv(V.location,Q)}}}}x()}function T(){w();for(let R in i){let I=i[R];for(let k in I){let L=I[k];for(let D in L){let G=L[D];for(let O in G)u(G[O].object),delete G[O];delete L[D]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;let I=i[R.id];for(let k in I){let L=I[k];for(let D in L){let G=L[D];for(let O in G)u(G[O].object),delete G[O];delete L[D]}}delete i[R.id]}function p(R){for(let I in i){let k=i[I];for(let L in k){let D=k[L];if(D[R.id]===void 0)continue;let G=D[R.id];for(let O in G)u(G[O].object),delete G[O];delete D[R.id]}}}function y(R){for(let I in i){let k=i[I],L=R.isInstancedMesh===!0?R.id:0,D=k[L];if(D!==void 0){for(let G in D){let O=D[G];for(let Z in O)u(O[Z].object),delete O[Z];delete D[G]}delete k[L],Object.keys(k).length===0&&delete i[I]}}}function w(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function rM(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==mi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Nn&&p!==An&&!y&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:b,maxSamples:T,samples:M}}function aM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fi,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,_=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let x=r?0:i,A=x*4,b=_.clippingState||null;c.value=b,b=u(m,f,A,d);for(let T=0;T!==A;++T)b[T]=t[T];_.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let _=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,b=d;A!==v;++A,b+=4)o.copy(h[A]).applyMatrix4(x,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var H0=256,cM=3,lM=20,ag=256,cg=16,uM=3,hM=new U,fM=new Me,pu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=hM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(fM));let g=new Gr(i,s,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,ma(e))}_fromTexture(e,t){e.mapping===ji||e.mapping===vs?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=du(e,!1,!1),i=Math.log2(e)-cM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=du(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dM(),this._integrationMaterial=pM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cg);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-uM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(ag*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function dM(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ag}u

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
	`)}function pM(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function mM(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lM}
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
	`)}function gM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===aa||d===ca)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new xa(m.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===aa||d===ca,v=d===ji||d===vs;if(m||v){let g=t.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new pu(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new pu(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===aa?f.mapping=ji:d===ca&&(f.mapping=vs),f}function c(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function _M(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ai("WebGLRenderer: "+i+" extension not supported."),s}}}function xM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,A=g.count>=65535?Ws:Gs,b=new A(Math.ceil(x/3)*6,1),T=b.array;if(v!==null){let p=v.array;_=v.version;for(let y=0,w=0;y<x;y+=3){let S=p[y+0],R=p[y+1],I=p[y+2];T[w++]=S,T[w++]=R,T[w++]=R,T[w++]=I,T[w++]=I,T[w++]=S}}else{_=g.version;for(let p=0,y=0;p<x;p+=3){let w=p+0,S=p+1,R=p+2;T[y++]=w,T[y++]=S,T[y++]=S,T[y++]=R,T[y++]=R,T[y++]=w}}b.version=_;let M=r.get(m);M&&e.remove(M),r.set(m,b)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function vM(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function yM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function bM(n,e,t){let i=new WeakMap,s=new Mt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let b=a.attributes.position.count*A,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*T*4*h),p=new Io(M,b,T,h);p.type=An,p.needsUpdate=!0;let y=A*4;for(let S=0;S<h;S++){let R=g[S],I=_[S],k=x[S],L=b*T*4*S;for(let D=0;D<R.count;D++){let G=D*y;d===!0&&(s.fromBufferAttribute(R,D),M[L+G+0]=s.x,M[L+G+1]=s.y,M[L+G+2]=s.z,M[L+G+3]=0),m===!0&&(s.fromBufferAttribute(I,D),M[L+G+4]=s.x,M[L+G+5]=s.y,M[L+G+6]=s.z,M[L+G+7]=0),v===!0&&(s.fromBufferAttribute(k,D),M[L+G+8]=s.x,M[L+G+9]=s.y,M[L+G+10]=s.z,M[L+G+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new Te(b,T)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function MM(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var SM={[ta]:"LINEAR_TONE_MAPPING",[na]:"REINHARD_TONE_MAPPING",[ia]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[oa]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[ra]:"CUSTOM_TONE_MAPPING"};function wM(n,e,t,i,s,r){let o=new zt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new kt;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let h=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gt(u,h),d=new Ys(-1,1,1,-1,0,1),m=null,v=null,g=!1,_,x=null,A=[],b=!1,T=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),c!==null&&c.setSize(M,p);for(let y=0;y<A.length;y++){let w=A[y];w.setSize&&w.setSize(M,p)}},this.setEffects=function(M){A=M,b=A.length>0&&A[0].isRenderPass===!0;let p=o.width,y=o.height;A.length>0&&a===null&&(a=new zt(p,y,{type:jt,depthBuffer:!1,stencilBuffer:!1}),c=new zt(p,y,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&A.some(S=>S.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new qi(p,y),r===!0&&(l.format=Di,l.type=Qs)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let S=0;S<A.length;S++){let R=A[S];R.setSize&&R.setSize(p,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,p){if(g||M.toneMapping===Li&&A.length===0)return!1;if(x=p,p!==null){let y=p.width,w=p.height;(o.width!==y||o.height!==w)&&this.setSize(y,w)}return b===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Li,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=_,g=!0;let p=performance.now(),y=(p-T)/1e3;T=p;let w=o,S=a;for(let R=0;R<A.length;R++){let I=A[R];I.enabled!==!1&&(I.render(M,S,w,y),I.needsSwap!==!1&&(w=S,S=S===a?c:a))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,h.defines={},nt.getTransfer(m)===ct&&(h.defines.SRGB_TRANSFER="");let R=SM[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(x),M.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var lg=new Dn,ug=new qi(1,1),hg=new Oo(1),fg=new Io,dg=new tl,pg=new No,V0=[],G0=[],W0=new Float32Array(16),$0=new Float32Array(9),X0=new Float32Array(4);function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gu(n,e){let t=G0[e];t===void 0&&(t=new Int32Array(e),G0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function TM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function EM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function AM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function CM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function RM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;X0.set(i),n.uniformMatrix2fv(this.addr,!1,X0),Kt(t,i)}}function PM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;$0.set(i),n.uniformMatrix3fv(this.addr,!1,$0),Kt(t,i)}}function IM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;W0.set(i),n.uniformMatrix4fv(this.addr,!1,W0),Kt(t,i)}}function kM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function LM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function OM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function BM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function _u(n){return n.version===0&&(n.compareFunction=kf,n.needsUpdate=!0),n}function zM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_u(ug):r=lg,t.setTexture2D(e||r,s)}function HM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dg,s)}function VM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_u(hg):r=pg,t.setTextureCube(e||r,s)}function GM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fg,s)}function WM(n){switch(n){case 5126:return TM;case 35664:return EM;case 35665:return AM;case 35666:return CM;case 35674:return RM;case 35675:return PM;case 35676:return IM;case 5124:case 35670:return kM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return OM;case 36294:return UM;case 36295:return FM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}function $M(n,e){n.uniform1fv(this.addr,e)}function XM(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function qM(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function YM(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function ZM(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jM(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JM(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KM(n,e){n.uniform1iv(this.addr,e)}function QM(n,e){n.uniform2iv(this.addr,e)}function eS(n,e){n.uniform3iv(this.addr,e)}function tS(n,e){n.uniform4iv(this.addr,e)}function nS(n,e){n.uniform1uiv(this.addr,e)}function iS(n,e){n.uniform2uiv(this.addr,e)}function sS(n,e){n.uniform3uiv(this.addr,e)}function rS(n,e){n.uniform4uiv(this.addr,e)}function oS(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=_u(ug):o=lg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function aS(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dg,r[o])}function cS(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_u(hg):o=pg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function lS(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fg,r[o])}function uS(n){switch(n){case 5126:return $M;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return ZM;case 35675:return jM;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return QM;case 35668:case 35672:return eS;case 35669:case 35673:return tS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return oS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return cS;case 36289:case 36303:case 36311:case 36292:return lS}}var $f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=WM(t.type)}},Xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uS(t.type)}},qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function q0(n,e){n.seq.push(e),n.map[e.id]=e}function hS(n,e,t){let i=n.name,s=i.length;for(Vf.lastIndex=0;;){let r=Vf.exec(i),o=Vf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){q0(t,l===void 0?new $f(a,n,e):new Xf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new qf(a),q0(t,h)),t=h}}}var Yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);hS(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Y0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fS=37297,dS=0;function pS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Z0=new Ye;function mS(n){nt._getMatrix(Z0,nt.workingColorSpace,n);let e=`mat3( ${Z0.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Ro:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function j0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pS(n.getShaderSource(e),a)}else return r}function gS(n,e){let t=mS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _S={[ta]:"Linear",[na]:"Reinhard",[ia]:"Cineon",[sa]:"ACESFilmic",[oa]:"AgX",[Js]:"Neutral",[ra]:"Custom"};function xS(n,e){let t=_S[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hu=new U;function vS(){nt.getLuminanceCoefficients(hu);let n=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function bS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function MS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _a(n){return n!==""}function J0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function K0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(n){return n.replace(SS,wS)}function wS(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yf(t)}var TS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(n){return n.replace(TS,ES)}function ES(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var AS={[Zs]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function CS(n){return AS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RS={[vs]:"ENVMAP_MODE_REFRACTION"};function PS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":RS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IS={[bf]:"ENVMAP_BLENDING_MULTIPLY",[_0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function kS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":IS[n.combine]||"ENVMAP_BLENDING_NONE"}function LS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=CS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=PS(t),h=kS(t),f=yS(t),d=bS(r),m=s.createProgram(),v,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(_a).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(v=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?et.tonemapping_pars_fragment:"",t.toneMapping!==Li?xS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,gS("linearToOutputTexel",t.outputColorSpace),vS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Yf(o),o=J0(o,t),o=K0(o,t),a=Yf(a),a=J0(a,t),a=K0(a,t),o=Q0(o),a=Q0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+v+o,A=_+g+a,b=Y0(s,s.VERTEX_SHADER,x),T=Y0(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(S){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(T)||"",L=R.trim(),D=I.trim(),G=k.trim(),O=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,T);else{let V=j0(s,b,"vertex"),J=j0(s,T,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+V+`
`+J)}else L!==""?We("WebGLProgram: Program Info Log:",L):(D===""||G==="")&&(Z=!1);Z&&(S.diagnostics={runnable:O,programLog:L,vertexShader:{log:D,prefix:v},fragmentShader:{log:G,prefix:g}})}s.deleteShader(b),s.deleteShader(T),p=new Yr(s,m),y=MS(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,fS)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dS++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var DS=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jf(e),t.set(e,i)),i}},jf=class{constructor(e){this.id=DS++,this.code=e,this.usedTimes=0}};function NS(n){return n===ys||n===da||n===pa}function OS(n,e,t,i,s,r){let o=new Or,a=new Zf,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,y,w,S,R,I){let k=S.fog,L=R.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=e.get(p.envMap||D,G),Z=f[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&We("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=J!==void 0?J.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let Ee,X,ae,fe;if(Z){let se=Oi[Z];Ee=se.vertexShader,X=se.fragmentShader}else{Ee=p.vertexShader,X=p.fragmentShader;let se=a.getVertexShaderStage(p),Ce=a.getFragmentShaderStage(p);a.update(p,se,Ce),ae=se.id,fe=Ce.id}let me=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ue=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,De=!!p.map,st=!!p.matcap,pt=!!O,je=pt&&O.isPMREMTexture===!0,Bt=!!p.aoMap,Rt=!!p.lightMap,fn=!!p.bumpMap&&p.wireframe===!1,St=!!p.normalMap,In=!!p.displacementMap,qt=!!p.emissiveMap,on=!!p.metalnessMap,dn=!!p.roughnessMap,an=p.anisotropy>0,H=p.clearcoat>0,kn=p.diffuseRoughness>0,vt=p.dispersion>0,yt=p.retroreflectivity>0,ve=p.iridescence>0,Dt=p.sheen>0,He=p.transmission>0,Ve=an&&!!p.anisotropyMap,P=H&&!!p.clearcoatMap,E=H&&!!p.clearcoatNormalMap,W=H&&!!p.clearcoatRoughnessMap,ce=kn&&!!p.diffuseRoughnessMap,ne=ve&&!!p.iridescenceMap,_e=ve&&!!p.iridescenceThicknessMap,ye=Dt&&!!p.sheenColorMap,ee=Dt&&!!p.sheenRoughnessMap,te=!!p.specularMap,de=!!p.specularColorMap,Pe=!!p.specularIntensityMap,N=He&&!!p.transmissionMap,K=He&&!!p.thicknessMap,le=!!p.gradientMap,pe=!!p.alphaMap,be=p.alphaTest>0,F=!!p.alphaHash,Y=!!p.extensions,z=Li;p.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(z=n.toneMapping);let xe=je?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,oe={shaderID:Z,shaderType:p.type,shaderName:p.name,vertexShader:Ee,fragmentShader:X,defines:p.defines,customVertexShaderID:ae,customFragmentShaderID:fe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&R.instanceColor!==null,instancingMorph:Ue&&R.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:De,matcap:st,envMap:pt,envMapMode:pt&&O.mapping,envMapPMREM:je,envMapMaxLod:je?xe.length-1:null,envMapSize:je?xe[0].width:null,aoMap:Bt,lightMap:Rt,bumpMap:fn,normalMap:St,displacementMap:In,emissiveMap:qt,normalMapObjectSpace:St&&p.normalMapType===b0,normalMapTangentSpace:St&&p.normalMapType===lu,packedNormalMap:St&&p.normalMapType===lu&&NS(p.normalMap.format),metalnessMap:on,roughnessMap:dn,anisotropy:an,anisotropyMap:Ve,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:kn,diffuseRoughnessMap:ce,dispersion:vt,retroreflection:yt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:_e,sheen:Dt,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:te,specularColorMap:de,specularIntensityMap:Pe,transmission:He,transmissionMap:N,thicknessMap:K,gradientMap:le,opaque:p.transparent===!1&&p.blending===$r&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:be,alphaHash:F,combine:p.combine,mapUv:De&&d(p.map.channel),aoMapUv:Bt&&d(p.aoMap.channel),lightMapUv:Rt&&d(p.lightMap.channel),bumpMapUv:fn&&d(p.bumpMap.channel),normalMapUv:St&&d(p.normalMap.channel),displacementMapUv:In&&d(p.displacementMap.channel),emissiveMapUv:qt&&d(p.emissiveMap.channel),metalnessMapUv:on&&d(p.metalnessMap.channel),roughnessMapUv:dn&&d(p.roughnessMap.channel),anisotropyMapUv:Ve&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(p.sheenRoughnessMap.channel),specularMapUv:te&&d(p.specularMap.channel),specularColorMapUv:de&&d(p.specularColorMap.channel),specularIntensityMapUv:Pe&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:K&&d(p.thicknessMap.channel),alphaMapUv:pe&&d(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(St||an),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(De||pe),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&St===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ie,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(se=>se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:z,decodeVideoTexture:De&&p.map.isVideoTexture===!0&&nt.getTransfer(p.map.colorSpace)===ct,decodeVideoTextureEmissive:qt&&p.emissiveMap.isVideoTexture===!0&&nt.getTransfer(p.emissiveMap.colorSpace)===ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ki,flipSided:p.side===Zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Y&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&p.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)y.push(w),y.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(g(y,p),_(y,p)),y.push(p.customProgramCacheKey),y.join()}function g(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function _(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let y=f[p.type],w;if(y){let S=Oi[y];w=Ki.clone(S.uniforms)}else w=p.uniforms;return w}function A(p,y){let w=u.get(y);return w!==void 0?++w.usedTimes:(w=new LS(n,y,p,s),l.push(w),u.set(y,w)),w}function b(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:M}}function US(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function FS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function tg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ng(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,g,_){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:_},n[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=_),e++,x}function c(f,d,m,v,g,_,x){x.reversedDepth===!0&&(g=-g);let A=a(f,d,m,v,g,_);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):t.push(A)}function l(f,d,m,v,g,_){let x=a(f,d,m,v,g,_);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||FS),i.length>1&&i.sort(d||tg),s.length>1&&s.sort(d||tg)}function h(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function BS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ng,n.set(i,[o])):s>=r.length?(o=new ng,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Me};break;case"SpotLight":t={position:new U,direction:new U,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function HS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var VS=0;function GS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function WS(n){let e=new zS,t=HS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new lt,o=new lt;function a(l){let u=0,h=0,f=0,d=0,m=0,v=0,g=0,_=0,x=0,A=0,b=0,T=0,M=0,p=0,y=0,w=0;l.sort(GS);for(let R=0,I=l.length;R<I;R++){let k=l[R],L=k.color,D=k.intensity,G=k.distance,O=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ys?O=k.shadow.map.texture:O=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=L.r*D,h+=L.g*D,f+=L.b*D;else if(k.isSunLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,J=t.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=O;let Q=V.getViewportCount();for(let ie=0;ie<Q;ie++)i.sunShadowMatrix[v+ie]=V.getMatrix(ie),i.sunShadowCascade[v+ie]=V._cascadeData[ie];v+=Q,m++}i.sun[d]=Z,d++}else if(k.isDirectionalLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,J=t.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=k.shadow.matrix,T++}i.directional[g]=Z,g++}else if(k.isSpotLight){let Z=e.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(L).multiplyScalar(D),Z.distance=G,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,i.spot[x]=Z;let V=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,V.updateMatrices(k),k.castShadow&&w++),i.spotLightMatrix[x]=V.matrix,k.castShadow){let J=t.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=O,p++}x++}else if(k.isRectAreaLight){let Z=e.get(k);Z.color.copy(L).multiplyScalar(D),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),i.rectArea[A]=Z,A++}else if(k.isPointLight){let Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let V=k.shadow,J=t.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[_]=J,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=k.shadow.matrix,M++}i.point[_]=Z,_++}else if(k.isHemisphereLight){let Z=e.get(k);Z.skyColor.copy(k.color).multiplyScalar(D),Z.groundColor.copy(k.groundColor).multiplyScalar(D),i.hemi[b]=Z,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let S=i.hash;(S.sunLength!==d||S.directionalLength!==g||S.pointLength!==_||S.spotLength!==x||S.rectAreaLength!==A||S.hemiLength!==b||S.numSunShadows!==m||S.numDirectionalShadows!==T||S.numPointShadows!==M||S.numSpotShadows!==p||S.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=g,i.spot.length=x,i.rectArea.length=A,i.point.length=_,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+y-w,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=w,S.sunLength=d,S.directionalLength=g,S.pointLength=_,S.spotLength=x,S.rectAreaLength=A,S.hemiLength=b,S.numSunShadows=m,S.numDirectionalShadows=T,S.numPointShadows=M,S.numSpotShadows=p,S.numSpotMaps=y,i.version=VS++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=0,_=u.matrixWorldInverse;for(let x=0,A=l.length;x<A;x++){let b=l[x];if(b.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),h++}else if(b.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),f++}else if(b.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(b.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),d++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),g++}}}return{setup:a,setupView:c,state:i}}function ig(n){let e=new WS(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $S(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ig(n),e.set(s,[a])):r>=o.length?(a=new ig(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var XS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qS=`uniform sampler2D shadow_pass;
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
}`,YS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ZS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],sg=new lt,ga=new U,Gf=new U;function jS(n,e,t){let i=new fs,s=new Te,r=new Te,o=new Mt,a=new fl,c=new dl,l={},u=t.maxTextureSize,h={[_s]:Zt,[Zt]:_s,[ki]:ki},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:XS,fragmentShader:qS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let _=this.type;this.render=function(M,p,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Km&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let w=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Zi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=_!==this.type;k&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=M.length;L<D;L++){let G=M[L],O=G.shadow;if(O===void 0){We("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Wr){if(G.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zt(s.x,s.y,{format:ys,type:jt,minFilter:ln,magFilter:ln,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new qi(s.x,s.y,An),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=Ci,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=It,O.map.depthTexture.magFilter=It}else G.isPointLight?(O.map=new xa(s.x),O.map.depthTexture=new Oo(s.x,pi)):(O.map=new zt(s.x,s.y),O.map.depthTexture=new qi(s.x,s.y,pi)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=Ci,this.type===Zs?(O.map.depthTexture.compareFunction=V?If:Pf,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=It,O.map.depthTexture.magFilter=It);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,y);let Q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let ie=0;ie<J;ie++){let Ee=O.getCamera(ie);if(G.isPointLight){let X=O.camera,ae=O.matrix,fe=G.distance||X.far;fe!==X.far&&(X.far=fe,X.updateProjectionMatrix()),ga.setFromMatrixPosition(G.matrixWorld),X.position.copy(ga),Gf.copy(X.position),Gf.add(YS[ie]),X.up.copy(ZS[ie]),X.lookAt(Gf),X.updateMatrixWorld(),ae.makeTranslation(-ga.x,-ga.y,-ga.z),sg.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sg,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(O.map),n.clear());let X=O.getViewport(ie);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(o)}i=O.getFrustum(ie),b(p,y,Ee,G,Q,this.type)}O.isPointLightShadow!==!0&&this.type===Wr&&x(O,y),O.needsUpdate=!1}_=this.type,g.needsUpdate=!1,n.setRenderTarget(w,S,R)};function x(M,p){let y=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new zt(s.x,s.y,{format:ys,type:jt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,y,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,y,d,v,null)}function A(M,p,y,w){let S=null,R=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=y.isPointLight===!0?c:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=S.uuid,k=p.uuid,L=l[I];L===void 0&&(L={},l[I]=L);let D=L[k];D===void 0&&(D=S.clone(),L[k]=D,p.addEventListener("dispose",T)),S=D}if(S.visible=p.visible,S.wireframe=p.wireframe,w===Wr?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:h[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=n.properties.get(S);I.light=y}return S}function b(M,p,y,w,S,R){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Wr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let L=e.update(M),D=M.material;if(Array.isArray(D)){let G=L.groups;for(let O=0,Z=G.length;O<Z;O++){let V=G[O],J=D[V.materialIndex];if(J&&J.visible){let Q=A(M,J,w,R);M.onBeforeShadow(n,M,p,y,L,Q,V),n.renderBufferDirect(y,null,L,Q,M,V),M.onAfterShadow(n,M,p,y,L,Q,V)}}}else if(D.visible){let G=A(M,D,w,R);M.onBeforeShadow(n,M,p,y,L,G,null),n.renderBufferDirect(y,null,L,G,M,null),M.onAfterShadow(n,M,p,y,L,G,null)}}let k=M.children;for(let L=0,D=k.length;L<D;L++)b(k[L],p,y,w,S,R)}function T(M){M.target.removeEventListener("dispose",T);for(let y in l){let w=l[y],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function JS(n,e){function t(){let N=!1,K=new Mt,le=null,pe=new Mt(0,0,0,0);return{setMask:function(be){le!==be&&!N&&(n.colorMask(be,be,be,be),le=be)},setLocked:function(be){N=be},setClear:function(be,F,Y,z,xe){xe===!0&&(be*=z,F*=z,Y*=z),K.set(be,F,Y,z),pe.equals(K)===!1&&(n.clearColor(be,F,Y,z),pe.copy(K))},reset:function(){N=!1,le=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,le=null,pe=null,be=null;return{setReversed:function(F){if(K!==F){let Y=e.get("EXT_clip_control");F?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),K=F;let z=be;be=null,this.setClear(z)}},getReversed:function(){return K},setTest:function(F){F?ge(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(F){le!==F&&!N&&(n.depthMask(F),le=F)},setFunc:function(F){if(K&&(F=k0[F]),pe!==F){switch(F){case Gc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=F}},setLocked:function(F){N=F},setClear:function(F){be!==F&&(be=F,K&&(F=1-F),n.clearDepth(F))},reset:function(){N=!1,le=null,pe=null,be=null,K=!1}}}function s(){let N=!1,K=null,le=null,pe=null,be=null,F=null,Y=null,z=null,xe=null;return{setTest:function(oe){N||(oe?ge(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(oe){K!==oe&&!N&&(n.stencilMask(oe),K=oe)},setFunc:function(oe,se,Ce){(le!==oe||pe!==se||be!==Ce)&&(n.stencilFunc(oe,se,Ce),le=oe,pe=se,be=Ce)},setOp:function(oe,se,Ce){(F!==oe||Y!==se||z!==Ce)&&(n.stencilOp(oe,se,Ce),F=oe,Y=se,z=Ce)},setLocked:function(oe){N=oe},setClear:function(oe){xe!==oe&&(n.clearStencil(oe),xe=oe)},reset:function(){N=!1,K=null,le=null,pe=null,be=null,F=null,Y=null,z=null,xe=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],v=null,g=!1,_=null,x=null,A=null,b=null,T=null,M=null,p=null,y=new Me(0,0,0),w=0,S=!1,R=null,I=null,k=null,L=null,D=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=Z>=2);let J=null,Q={},ie=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),X=new Mt().fromArray(ie),ae=new Mt().fromArray(Ee);function fe(N,K,le,pe){let be=new Uint8Array(4),F=n.createTexture();n.bindTexture(N,F),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Y=0;Y<le;Y++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(K+Y,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return F}let me={};me[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Ir),St(!1),In(gf),ge(n.CULL_FACE),Rt(Zi);function ge(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Ue(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function mt(N,K){return N===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(n.bindFramebuffer(N,K),f[N]=K,!0)}function De(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),f[N]||null}function st(N,K){let le=m,pe=!1;if(N){le=d.get(K),le===void 0&&(le=[],d.set(K,le));let be=N.textures;if(le.length!==be.length||le[0]!==n.COLOR_ATTACHMENT0){for(let F=0,Y=be.length;F<Y;F++)le[F]=n.COLOR_ATTACHMENT0+F;le.length=be.length,pe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,pe=!0);pe&&n.drawBuffers(le)}function pt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let je={[js]:n.FUNC_ADD,[e0]:n.FUNC_SUBTRACT,[t0]:n.FUNC_REVERSE_SUBTRACT};je[n0]=n.MIN,je[i0]=n.MAX;let Bt={[s0]:n.ZERO,[r0]:n.ONE,[o0]:n.SRC_COLOR,[vf]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[u0]:n.DST_COLOR,[c0]:n.DST_ALPHA,[a0]:n.ONE_MINUS_SRC_COLOR,[yf]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[d0]:n.CONSTANT_COLOR,[p0]:n.ONE_MINUS_CONSTANT_COLOR,[m0]:n.CONSTANT_ALPHA,[g0]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,K,le,pe,be,F,Y,z,xe,oe){if(N===Zi){g===!0&&(Ue(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),N!==Qm){if(N!==_||oe!==S){if((x!==js||T!==js)&&(n.blendEquation(n.FUNC_ADD),x=js,T=js),oe)switch(N){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",N);break}else switch(N){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _f:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",N);break}A=null,b=null,M=null,p=null,y.set(0,0,0),w=0,_=N,S=oe}return}be=be||K,F=F||le,Y=Y||pe,(K!==x||be!==T)&&(n.blendEquationSeparate(je[K],je[be]),x=K,T=be),(le!==A||pe!==b||F!==M||Y!==p)&&(n.blendFuncSeparate(Bt[le],Bt[pe],Bt[F],Bt[Y]),A=le,b=pe,M=F,p=Y),(z.equals(y)===!1||xe!==w)&&(n.blendColor(z.r,z.g,z.b,xe),y.copy(z),w=xe),_=N,S=!1}function fn(N,K){N.side===ki?Ue(n.CULL_FACE):ge(n.CULL_FACE);let le=N.side===Zt;K&&(le=!le),St(le),N.blending===$r&&N.transparent===!1?Rt(Zi):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;a.setTest(pe),pe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),on(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function In(N){N!==jm?(ge(n.CULL_FACE),N!==I&&(N===gf?n.cullFace(n.BACK):N===Jm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),I=N}function qt(N){N!==k&&(O&&n.lineWidth(N),k=N)}function on(N,K,le){N?(ge(n.POLYGON_OFFSET_FILL),(L!==K||D!==le)&&(L=K,D=le,o.getReversed()&&(K=-K,le=-le),n.polygonOffset(K,le))):Ue(n.POLYGON_OFFSET_FILL)}function dn(N){N?ge(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function an(N){N===void 0&&(N=n.TEXTURE0+G-1),J!==N&&(n.activeTexture(N),J=N)}function H(N,K,le){le===void 0&&(J===null?le=n.TEXTURE0+G-1:le=J);let pe=Q[le];pe===void 0&&(pe={type:void 0,texture:void 0},Q[le]=pe),(pe.type!==N||pe.texture!==K)&&(J!==le&&(n.activeTexture(le),J=le),n.bindTexture(N,K||me[N]),pe.type=N,pe.texture=K)}function kn(){let N=Q[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ve(){try{n.texSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Dt(){try{n.texSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ce(){try{n.texImage3D(...arguments)}catch(N){Ge("WebGLState:",N)}}function ne(N){return h[N]!==void 0?h[N]:n.getParameter(N)}function _e(N,K){h[N]!==K&&(n.pixelStorei(N,K),h[N]=K)}function ye(N){X.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function ee(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function te(N,K){let le=l.get(K);le===void 0&&(le=new WeakMap,l.set(K,le));let pe=le.get(N);pe===void 0&&(pe=n.getUniformBlockIndex(K,N.name),n.uniformBlockBinding(K,pe,pe),le.set(N,pe))}function de(N,K,le){let be=l.get(K).get(N);c[be]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,le),c[be]=le)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,Q={},f={},c={},d=new WeakMap,m=[],v=null,g=!1,_=null,x=null,A=null,b=null,T=null,M=null,p=null,y=new Me(0,0,0),w=0,S=!1,R=null,I=null,k=null,L=null,D=null,X.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ue,bindFramebuffer:mt,getBoundFramebuffer:De,drawBuffers:st,useProgram:pt,setBlending:Rt,setMaterial:fn,setFlipSided:St,setCullFace:In,setLineWidth:qt,setPolygonOffset:on,setScissorTest:dn,activeTexture:an,bindTexture:H,unbindTexture:kn,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:W,texImage3D:ce,pixelStorei:_e,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:de,texStorage2D:P,texStorage3D:E,texSubImage2D:ve,texSubImage3D:Dt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ve,scissor:ye,viewport:ee,reset:Pe}}function KS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return g?new OffscreenCanvas(P,E):Po("canvas")}function x(P,E,W){let ce=1,ne=Ve(P);if((ne.width>W||ne.height>W)&&(ce=W/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ce*ne.width),ye=Math.floor(ce*ne.height);f===void 0&&(f=_(_e,ye));let ee=E?_(_e,ye):f;return ee.width=_e,ee.height=ye,ee.getContext("2d").drawImage(P,0,0,_e,ye),We("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+_e+"x"+ye+")."),ee}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function A(P){return P.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,E,W,ce,ne,_e=!1){if(P!==null){if(n[P]!==void 0)return n[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),W===n.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),W===n.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),W===n.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){let te=_e?Ro:nt.getTransfer(ne);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=te===ct?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),W===n.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(P,E){let W;return P?E===null||E===pi||E===Qs?W=n.DEPTH24_STENCIL8:E===An?W=n.DEPTH32F_STENCIL8:E===Xr&&(W=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Qs?W=n.DEPTH_COMPONENT24:E===An?W=n.DEPTH_COMPONENT32F:E===Xr&&(W=n.DEPTH_COMPONENT16),W}function y(P,E){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==It&&P.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){let E=new WeakRef(P);i.get(P).__ref=E,m.add(E),v.register(P,E,E)}function S(P){let E=i.get(P).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function R(P){k(P.target)}function I(P){L(P.target)}function k(P){P.removeEventListener("dispose",R),S(P),G(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",I),S(P),Z(P)}function D(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):k(E))}m.clear(),h.clear()}function G(P){let E=i.get(P);if(E.__webglInit===void 0)return;let W=P.source,ce=d.get(W);if(ce){let ne=ce[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(P),Object.keys(ce).length===0&&d.delete(W)}i.remove(P)}function O(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let W=P.source,ce=d.get(W);delete ce[E.__cacheKey],o.memory.textures--}function Z(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&k(W),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let _e=0;_e<E.__webglFramebuffer[ne].length;_e++)n.deleteFramebuffer(E.__webglFramebuffer[ne][_e]);else n.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)n.deleteFramebuffer(E.__webglFramebuffer[ne]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ce=P.textures;for(let ne=0,_e=ce.length;ne<_e;ne++){let ye=i.get(ce[ne]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(ce[ne])}i.remove(P)}let V=0;function J(){V=0}function Q(){return V}function ie(P){V=P}function Ee(){let P=V;return P>=s.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function X(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ae(P,E){let W=i.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ce=P.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function fe(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Rt(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function me(P,E){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Rt(W,P,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ge(P,E){let W=i.get(P);if(P.version>0&&W.__version!==P.version){fn(W,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Ue={[jc]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},mt={[It]:n.NEAREST,[Tl]:n.NEAREST_MIPMAP_NEAREST,[Sf]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[v0]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},De={[S0]:n.NEVER,[kf]:n.ALWAYS,[w0]:n.LESS,[Pf]:n.LEQUAL,[T0]:n.EQUAL,[If]:n.GEQUAL,[E0]:n.GREATER,[A0]:n.NOTEQUAL};function st(P,E){let W=E.magFilter,ce=E.minFilter;if(E.type===An&&E.format!==Ci&&E.format!==Di&&e.has("OES_texture_float_linear")===!1&&((W!==It||ce!==It&&ce!==Tl)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=It,ce=ce!==It&&ce!==ln&&E.mipmaps.length>0?Tl:It),n.texParameteri(P,n.TEXTURE_WRAP_S,Ue[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Ue[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Ue[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,mt[W]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,mt[ce]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,De[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===It||E.minFilter!==Sf&&E.minFilter!==Ks||E.type===An&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),w(E));let ce=E.source,ne=d.get(ce);ne===void 0&&(ne={},d.set(ce,ne));let _e=X(E);if(_e!==P.__cacheKey){ne[_e]===void 0&&(ne[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ne[_e].usedTimes++;let ye=ne[P.__cacheKey];ye!==void 0&&(ne[P.__cacheKey].usedTimes--,ye.usedTimes===0&&O(E)),P.__cacheKey=_e,P.__webglTexture=ne[_e].texture}return W}function je(P,E,W){return Math.floor(Math.floor(P/W)/E)}function Bt(P,E,W,ce){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,ce,E.data);else{_e.sort((Pe,N)=>Pe.start-N.start);let ye=0;for(let Pe=1;Pe<_e.length;Pe++){let N=_e[ye],K=_e[Pe],le=N.start+N.count,pe=je(K.start,E.width,4),be=je(N.start,E.width,4);K.start<=le+1&&pe===be&&je(K.start+K.count-1,E.width,4)===pe?N.count=Math.max(N.count,K.start+K.count-N.start):(++ye,_e[ye]=K)}_e.length=ye+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Pe=0,N=_e.length;Pe<N;Pe++){let K=_e[Pe],le=Math.floor(K.start/4),pe=Math.ceil(K.count/4),be=le%E.width,F=Math.floor(le/E.width),Y=pe,z=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,be,F,Y,z,W,ce,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Rt(P,E,W){let ce=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=n.TEXTURE_3D);let ne=pt(P,E),_e=E.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+W);let ye=i.get(_e);if(_e.version!==ye.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let z=nt.getPrimaries(nt.workingColorSpace),xe=E.colorSpace===Ji?null:nt.getPrimaries(E.colorSpace),oe=E.colorSpace===Ji||z===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let te=x(E.image,!1,s.maxTextureSize);te=He(E,te);let de=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),N=M(E.internalFormat,de,Pe,E.normalized,E.colorSpace,E.isVideoTexture);st(ce,E);let K,le=E.mipmaps,pe=E.isVideoTexture!==!0,be=ye.__version===void 0||ne===!0,F=_e.dataReady,Y=y(E,te);if(E.isDepthTexture)N=p(E.format===Di,E.type),be&&(pe?t.texStorage2D(n.TEXTURE_2D,1,N,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,de,Pe,null));else if(E.isDataTexture)if(le.length>0){pe&&be&&t.texStorage2D(n.TEXTURE_2D,Y,N,le[0].width,le[0].height);for(let z=0,xe=le.length;z<xe;z++)K=le[z],pe?F&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,K.width,K.height,de,Pe,K.data):t.texImage2D(n.TEXTURE_2D,z,N,K.width,K.height,0,de,Pe,K.data);E.generateMipmaps=!1}else pe?(be&&t.texStorage2D(n.TEXTURE_2D,Y,N,te.width,te.height),F&&Bt(E,te,de,Pe)):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,de,Pe,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,N,le[0].width,le[0].height,te.depth);for(let z=0,xe=le.length;z<xe;z++)if(K=le[z],E.format!==mi)if(de!==null)if(pe){if(F)if(E.layerUpdates.size>0){let oe=Hf(K.width,K.height,E.format,E.type);for(let se of E.layerUpdates){let Ce=K.data.subarray(se*oe/K.data.BYTES_PER_ELEMENT,(se+1)*oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,se,K.width,K.height,1,de,Ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,K.width,K.height,te.depth,de,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,N,K.width,K.height,te.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,K.width,K.height,te.depth,de,Pe,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,z,N,K.width,K.height,te.depth,0,de,Pe,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&be&&t.texStorage2D(n.TEXTURE_2D,Y,N,le[0].width,le[0].height);for(let z=0,xe=le.length;z<xe;z++)K=le[z],E.format!==mi?de!==null?pe?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(n.TEXTURE_2D,z,N,K.width,K.height,0,K.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?F&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,K.width,K.height,de,Pe,K.data):t.texImage2D(n.TEXTURE_2D,z,N,K.width,K.height,0,de,Pe,K.data)}else if(E.isDataArrayTexture)if(pe){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Y,N,te.width,te.height,te.depth),F)if(E.layerUpdates.size>0){let z=Hf(te.width,te.height,E.format,E.type);for(let xe of E.layerUpdates){let oe=te.data.subarray(xe*z/te.data.BYTES_PER_ELEMENT,(xe+1)*z/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,te.width,te.height,1,de,Pe,oe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Pe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,te.width,te.height,te.depth,0,de,Pe,te.data);else if(E.isData3DTexture)pe?(be&&t.texStorage3D(n.TEXTURE_3D,Y,N,te.width,te.height,te.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Pe,te.data)):t.texImage3D(n.TEXTURE_3D,0,N,te.width,te.height,te.depth,0,de,Pe,te.data);else if(E.isFramebufferTexture){if(be)if(pe)t.texStorage2D(n.TEXTURE_2D,Y,N,te.width,te.height);else{let z=te.width,xe=te.height;for(let oe=0;oe<Y;oe++)t.texImage2D(n.TEXTURE_2D,oe,N,z,xe,0,de,Pe,null),z>>=1,xe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let z=n.canvas;if(z.getAttribute("content")!=="drawable"&&z.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==z){z.appendChild(te),h.add(E),z.onpaint=Ce=>{let Fe=Ce.changedElements;for(let Be of h)Fe.includes(Be.image)&&(Be.needsUpdate=!0)},z.requestPaint();return}let xe;try{xe=z.getElementImageDefaultSize(te)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;z.requestPaint();return}let oe=Math.ceil(xe.width),se=Math.ceil(xe.height);if(oe===0||se===0)return;(be||P.__width!==oe||P.__height!==se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,oe,se,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=oe,P.__height=se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:oe,height:se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&be){let z=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,Y,N,z.width,z.height)}for(let z=0,xe=le.length;z<xe;z++)K=le[z],pe?F&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,de,Pe,K):t.texImage2D(n.TEXTURE_2D,z,N,de,Pe,K);E.generateMipmaps=!1}else if(pe){if(be){let z=Ve(te);t.texStorage2D(n.TEXTURE_2D,Y,N,z.width,z.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Pe,te)}else t.texImage2D(n.TEXTURE_2D,0,N,de,Pe,te);A(E)&&E.mipmapsAutoUpdate===!0&&b(ce),ye.__version=_e.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function fn(P,E,W){if(E.image.length!==6)return;let ce=pt(P,E),ne=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let _e=i.get(ne);if(ne.version!==_e.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);let ye=nt.getPrimaries(nt.workingColorSpace),ee=E.colorSpace===Ji?null:nt.getPrimaries(E.colorSpace),te=E.colorSpace===Ji||ye===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let de=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,N=[];for(let se=0;se<6;se++)!de&&!Pe?N[se]=x(E.image[se],!0,s.maxCubemapSize):N[se]=Pe?E.image[se].image:E.image[se],N[se]=He(E,N[se]);let K=N[0],le=r.convert(E.format,E.colorSpace),pe=r.convert(E.type),be=M(E.internalFormat,le,pe,E.normalized,E.colorSpace),F=E.isVideoTexture!==!0,Y=_e.__version===void 0||ce===!0,z=ne.dataReady,xe=y(E,K);st(n.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if(be=p(E.format===Di,E.type),Y)if(F)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,K.width,K.height);else for(let se=0;se<6;se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,be,K.width,K.height,0,le,pe,null)}else if(de){F&&Y&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,be,K.width,K.height);for(let se=0;se<6;se++){oe=N[se].mipmaps;for(let Ce=0;Ce<oe.length;Ce++){let Fe=oe[Ce];E.format!==mi?le!==null?F?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,Fe.width,Fe.height,le,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,be,Fe.width,Fe.height,0,Fe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,Fe.width,Fe.height,le,pe,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,be,Fe.width,Fe.height,0,le,pe,Fe.data)}}}else{if(oe=E.mipmaps,F&&Y){oe.length>0&&xe++;let se=Ve(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,be,se.width,se.height)}for(let se=0;se<6;se++)if(Pe){F?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,N[se].width,N[se].height,le,pe,N[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,be,N[se].width,N[se].height,0,le,pe,N[se].data);for(let Ce=0;Ce<oe.length;Ce++){let Be=oe[Ce].image[se].image;F?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,Be.width,Be.height,le,pe,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,be,Be.width,Be.height,0,le,pe,Be.data)}}else{F?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,le,pe,N[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,be,le,pe,N[se]);for(let Ce=0;Ce<oe.length;Ce++){let Fe=oe[Ce];F?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,le,pe,Fe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,be,le,pe,Fe.image[se])}}}A(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),_e.__version=ne.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,W,ce,ne,_e){let ye=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=M(W.internalFormat,ye,ee,W.normalized,W.colorSpace),de=i.get(E),Pe=i.get(W);if(Pe.__renderTarget=E,!de.__hasExternalTextures){let N=Math.max(1,E.width>>_e),K=Math.max(1,E.height>>_e);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,_e,te,N,K,E.depth,0,ye,ee,null):t.texImage2D(ne,_e,te,N,K,0,ye,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ne,Pe.__webglTexture,0,yt(E)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ne,Pe.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function In(P,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let ce=E.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,_e=p(E.stencilBuffer,ne),ye=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),_e,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),_e,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_e,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,P)}else{let ce=E.textures;for(let ne=0;ne<ce.length;ne++){let _e=ce[ne],ye=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),te=M(_e.internalFormat,ye,ee,_e.normalized,_e.colorSpace);ve(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(E),te,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(E),te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,te,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(P,E,W){let ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(E.depthTexture);ne.__renderTarget=E;let _e=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),ce?ge(E.depthTexture,0):ae(E.depthTexture,0);let ye=ne.__webglTexture,ee=yt(E),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,de=E.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ci)ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,ye,0);else if(E.depthTexture.format===Di)ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,te,ye,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,de,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(P){let E=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=ce}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)qt(E.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],P,0):qt(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=n.createRenderbuffer(),In(E.__webglDepthbuffer[ce],P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),In(E.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function dn(P,E,W){let ce=i.get(P);E!==void 0&&St(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&on(P)}function an(P){let E=P.texture,W=i.get(P),ce=i.get(E);P.addEventListener("dispose",I),w(P);let ne=P.textures,_e=P.isWebGLCubeRenderTarget===!0,ye=ne.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=E.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ee=0,te=ne.length;ee<te;ee++){let de=i.get(ne[ee]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let te=ne[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let de=r.convert(te.format,te.colorSpace),Pe=r.convert(te.type),N=M(te.internalFormat,de,Pe,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),K=yt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),In(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),st(n.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)St(W.__webglFramebuffer[ee][te],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else St(W.__webglFramebuffer[ee],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,te=ne.length;ee<te;ee++){let de=ne[ee],Pe=i.get(de),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Pe.__webglTexture),st(N,de),St(W.__webglFramebuffer,P,de,n.COLOR_ATTACHMENT0+ee,N,0),A(de)&&b(N)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),st(ee,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)St(W.__webglFramebuffer[te],P,E,n.COLOR_ATTACHMENT0,ee,te);else St(W.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ee,0);A(E)?b(ee):E.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&on(P)}function H(P){let E=P.textures;for(let W=0,ce=E.length;W<ce;W++){let ne=E[W];if(A(ne)&&ne.mipmapsAutoUpdate===!0){let _e=T(P),ye=i.get(ne).__webglTexture;t.bindTexture(_e,ye),b(_e),t.unbindTexture()}}}let kn=[];function vt(P){if(P.samples>0){if(ve(P)===!1){let E=P.textures,W=P.width,ce=P.height,ne=n.COLOR_BUFFER_BIT,_e=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(P),ee=E.length>1;if(ee)for(let de=0;de<E.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let de=0;de<E.length;de++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);let Pe=i.get(E[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,ne,n.NEAREST),c===!0&&(kn.length=0,kn.push(n.COLOR_ATTACHMENT0+de),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&kn.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let de=0;de<E.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);let Pe=i.get(E[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function He(P,E){let W=P.colorSpace,ce=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Co&&W!==Ji&&(nt.getTransfer(W)===ct?(ce!==mi||ne!==Nn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",W)),E}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=J,this.getTextureUnits=Q,this.setTextureUnits=ie,this.setTexture2D=ae,this.setTexture2DArray=fe,this.setTexture3D=me,this.setTextureCube=ge,this.rebindTextures=dn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ve,this.dispose=D}function QS(n,e){function t(i,s=Ji){let r,o=nt.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===jt)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Rf)return n.RGB;if(i===mi)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===la||i===ua||i===ha||i===fa)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Nl||i===Ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Fl||i===Bl||i===zl||i===Hl||i===da||i===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Fl)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return r.COMPRESSED_R11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Wl||i===$l||i===Xl||i===ql||i===Yl||i===Zl||i===jl||i===Jl||i===Kl||i===Ql||i===eu||i===tu||i===nu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===su||i===ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===iu)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===au||i===pa||i===cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ou)return r.COMPRESSED_RED_RGTC1_EXT;if(i===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Pt({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kf=class extends Ri{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Jf,_={},x=t.getContextAttributes(),A=null,b=null,T=[],M=[],p=new Te,y=null,w=null,S=new cn;S.viewport=new Mt;let R=new cn;R.viewport=new Mt;let I=[S,R],k=new wl,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=T[X];return ae===void 0&&(ae=new Ur,T[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=T[X];return ae===void 0&&(ae=new Ur,T[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=T[X];return ae===void 0&&(ae=new Ur,T[X]=ae),ae.getHandSpace()};function G(X){let ae=M.indexOf(X.inputSource);if(ae===-1)return;let fe=T[ae];fe!==void 0&&(fe.update(X.inputSource,X.frame,l||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<T.length;X++){let ae=M[X];ae!==null&&(M[X]=null,T[X].disconnect(ae))}L=null,D=null,g.reset();for(let X in _)delete _[X];if(e.setRenderTarget(A),d=null,f=null,h=null,s=null,b=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),w!==null){let X=w.camera;X.fov=w.fov,X.zoom=w.zoom,X.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,me=null,ge=null;x.depth&&(ge=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=x.stencil?Di:Ci,me=x.stencil?Qs:pi);let Ue={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new zt(f.textureWidth,f.textureHeight,{format:mi,type:Nn,depthTexture:new qi(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zt(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(X){for(let ae=0;ae<X.removed.length;ae++){let fe=X.removed[ae],me=M.indexOf(fe);me>=0&&(M[me]=null,T[me].disconnect(fe))}for(let ae=0;ae<X.added.length;ae++){let fe=X.added[ae],me=M.indexOf(fe);if(me===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=M.length){M.push(fe),me=Ue;break}else if(M[Ue]===null){M[Ue]=fe,me=Ue;break}if(me===-1)break}let ge=T[me];ge&&ge.connect(fe)}}function V(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ae=X.near,fe=X.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),k.near=R.near=S.near=ae,k.far=R.far=S.far=fe,(L!==k.near||D!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,D=k.far),k.layers.mask=X.layers.mask|6,S.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let me=X.parent,ge=k.cameras;V(k,me);for(let Ue=0;Ue<ge.length;Ue++)V(ge[Ue],me);k.projectionMatrix.copy(S.projectionMatrix),k.projectionMatrixInverse.copy(S.projectionMatrixInverse),w===null&&X.isPerspectiveCamera&&(w={camera:X,fov:X.fov,zoom:X.zoom}),J(X,k,me)};function J(X,ae,fe){fe===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Dr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(X){return _[X]};let Q=null;function ie(X,ae){if(u=ae.getViewerPose(l||o),m=ae,u!==null){let fe=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let me=!1;fe.length!==k.cameras.length&&(k.cameras.length=0,me=!0);for(let De=0;De<fe.length;De++){let st=fe[De],pt=null;if(d!==null)pt=d.getViewport(st);else{let Bt=h.getViewSubImage(f,st);pt=Bt.viewport,De===0&&(e.setRenderTargetTextures(b,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(b))}let je=I[De];je===void 0&&(je=new cn,je.layers.enable(De),je.viewport=new Mt,I[De]=je),je.matrix.fromArray(st.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(st.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(pt.x,pt.y,pt.width,pt.height),De===0&&(k.matrix.copy(je.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),me===!0&&k.cameras.push(je)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let De=h.getDepthInformation(fe[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let De=0;De<fe.length;De++){let st=fe[De].camera;if(st){let pt=_[st];pt||(pt=new Uo,_[st]=pt);let je=h.getCameraImage(st);pt.sourceTexture=je}}}}for(let fe=0;fe<T.length;fe++){let me=M[fe],ge=T[fe];me!==null&&ge!==void 0&&ge.update(me,ae,l||o)}Q&&Q(X,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let Ee=new rg;Ee.setAnimationLoop(ie),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},nw=new lt,mg=new Ye;mg.set(-1,0,0,0,1,0,0,0,1);function iw(n,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Ff(n)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,x,A,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),h(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),f(g,_),_.isMeshPhysicalMaterial&&d(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),v(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?c(g,_,x,A):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Zt&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Zt&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let x=e.get(_),A=x.envMap,b=x.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mg),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,x,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*x,g.scale.value=A*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,x){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Zt&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let x=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sw(n,e,t,i){let s={},r={};function o(x,A){let b=A.program;i.uniformBlockBinding(x,b,s[x.id])}function a(x,A){let b=s[x.id];b===void 0&&(m(x),b=c(x),s[x.id]=b,x.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(x,T);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let A=n.createBuffer(),b=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(x){let A=s[x.id],b=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,p=b.length;M<p;M++){let y=b[M];if(Array.isArray(y))for(let w=0,S=y.length;w<S;w++)u(y[w],M,w,T);else u(y,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,A,b,T){if(f(x,A,b,T)===!0){let M=x.__offset,p=x.value;if(Array.isArray(p)){let y=0;for(let w=0;w<p.length;w++){let S=p[w],R=v(S,!0);h(S,x.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,x.__data)}}function h(x,A,b){typeof x=="number"||typeof x=="boolean"?A[b]=x:x.isMatrix3?(A[b]=x.elements[0],A[b+1]=x.elements[1],A[b+2]=x.elements[2],A[b+3]=0,A[b+4]=x.elements[3],A[b+5]=x.elements[4],A[b+6]=x.elements[5],A[b+7]=0,A[b+8]=x.elements[6],A[b+9]=x.elements[7],A[b+10]=x.elements[8],A[b+11]=0):ArrayBuffer.isView(x)?A.set(x.subarray(0,A.length-b),b):x.toArray(A,b)}function f(x,A,b,T){let M=x.value,p=A+"_"+b;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let y=T[p],w=!1;for(let S=0;S<M.length;S++)d(M[S],y,S)===!0&&(w=!0);return w}return d(M,T,p)}function d(x,A,b){if(A[b]===void 0)return typeof x=="number"||typeof x=="boolean"?A[b]=x:ArrayBuffer.isView(x)?A[b]=x.slice():A[b]=x.clone(),!0;{let T=A[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return A[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function m(x){let A=x.uniforms,b=0,T=16;for(let p=0,y=A.length;p<y;p++){let w=Array.isArray(A[p])?A[p]:[A[p]];for(let S=0,R=w.length;S<R;S++){let I=w[S],k=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(A[p])||Array.isArray(I.value),D=b;for(let O=0,Z=k.length;O<Z;O++){let V=k[O],J=v(V,L),Q=b%T,ie=Q%J.boundary,Ee=Q+ie;b+=ie,Ee!==0&&T-Ee<J.storage&&(b+=T-Ee),O===0&&(D=b),b+=J.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((b-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let M=b%T;return M>0&&(b+=T-M),x.__size=b,x.__cache={},this}function v(x,A){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(x){let A=x.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:_}}var rw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function ow(){return Ni===null&&(Ni=new $s(rw,16,16,ys,jt),Ni.name="DFG_LUT",Ni.minFilter=ln,Ni.magFilter=ln,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var mu=class{constructor(e={}){let{canvas:t=R0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=d,g=new Set([kl,Il,Pl]),_=new Set([Nn,pi,Xr,Qs,Al,Cl]),x=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,p=[],y=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,I=null,k=null,L=null,D=null;this._outputColorSpace=Vn;let G=0,O=0,Z=null,V=-1,J=null,Q=new Mt,ie=new Mt,Ee=null,X=new Me(0),ae=0,fe=t.width,me=t.height,ge=1,Ue=null,mt=null,De=new Mt(0,0,fe,me),st=new Mt(0,0,fe,me),pt=!1,je=new fs,Bt=new nl,Rt=!1,fn=!1,St=new lt,In=new U,qt=new Mt,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function an(){return Z===null?ge:1}let H=i;function kn(C,B){return t.getContext(C,B)}let vt,yt,ve,Dt,He,Ve,P,E,W,ce,ne,_e,ye,ee,te,de,Pe,N,K,le,pe,be,F;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",se,!1),H===null){let B="webgl2";if(H=kn(B,C),H===null)throw kn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(C){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ge("WebGLRenderer: "+C.message),C}function Y(){vt=new _M(H),vt.init(),pe=new QS(H,vt),yt=new oM(H,vt,e,pe),ve=new JS(H,vt),yt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),k=H.createFramebuffer(),L=H.createFramebuffer(),D=H.createFramebuffer(),Dt=new yM(H),He=new US,Ve=new KS(H,vt,ve,He,yt,pe,Dt),P=new gM(S),E=new vy(H),be=new sM(H,E),W=new xM(H,E,Dt,be),ce=new MM(H,W,E,be,Dt),N=new bM(H,yt,Ve),te=new aM(He),ne=new OS(S,P,vt,yt,be,te),_e=new iw(S,He),ye=new BS,ee=new $S(vt),Pe=new iM(S,P,ve,ce,m,c),de=new jS(S,ce,yt),F=new sw(H,Dt,yt,ve),K=new rM(H,vt,Dt),le=new vM(H,vt,Dt),Dt.programs=ne.programs,S.capabilities=yt,S.extensions=vt,S.properties=He,S.renderLists=ye,S.shadowMap=de,S.state=ve,S.info=Dt}v!==Nn&&(w=new wM(v,t.width,t.height,a,s,r));let z=new Kf(S,H);this.xr=z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C===void 0||C===ge||(ge=C,this.setSize(fe,me,!1))},this.getSize=function(C){return C.set(fe,me)},this.setSize=function(C,B,j=!0){if(z.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=C,me=B,t.width=Math.floor(C*ge),t.height=Math.floor(B*ge),j===!0&&(t.style.width=C+"px",t.style.height=B+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(fe*ge,me*ge).floor()},this.setDrawingBufferSize=function(C,B,j){fe=C,me=B,ge=j,t.width=Math.floor(C*j),t.height=Math.floor(B*j),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(v===Nn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(De)},this.setViewport=function(C,B,j,$){C.isVector4?De.set(C.x,C.y,C.z,C.w):De.set(C,B,j,$),ve.viewport(Q.copy(De).multiplyScalar(an()).round())},this.getScissor=function(C){return C.copy(st)},this.setScissor=function(C,B,j,$){C.isVector4?st.set(C.x,C.y,C.z,C.w):st.set(C,B,j,$),ve.scissor(ie.copy(st).multiplyScalar(an()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(C){ve.setScissorTest(pt=C)},this.setOpaqueSort=function(C){Ue=C},this.setTransparentSort=function(C){mt=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,j=!0){let $=0;if(C){let q=!1;if(Z!==null){let Se=Z.texture.format;q=g.has(Se)}if(q){let Se=Z.texture.type,Ie=_.has(Se),we=Pe.getClearColor(),Re=Pe.getClearAlpha(),ze=we.r,$e=we.g,it=we.b;Ie?(x[0]=ze,x[1]=$e,x[2]=it,x[3]=Re,H.clearBufferuiv(H.COLOR,0,x)):(A[0]=ze,A[1]=$e,A[2]=it,A[3]=Re,H.clearBufferiv(H.COLOR,0,A))}else $|=H.COLOR_BUFFER_BIT}B&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),w!==null&&w.dispose(),Pe.dispose(),ye.dispose(),ee.dispose(),Ve.dispose(),He.dispose(),P.dispose(),ce.dispose(),W.dispose(),be.dispose(),F.dispose(),ne.dispose(),z.dispose(),z.removeEventListener("sessionstart",Ln),z.removeEventListener("sessionend",Mi),Tn.stop()};function xe(C){C.preventDefault(),Df("WebGLRenderer: Context Lost."),R=!0}function oe(){Df("WebGLRenderer: Context Restored."),R=!1;let C=Dt.autoReset,B=de.enabled,j=de.autoUpdate,$=de.needsUpdate,q=de.type;Y(),Dt.autoReset=C,de.enabled=B,de.autoUpdate=j,de.needsUpdate=$,de.type=q}function se(C){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ce(C){let B=C.target;B.removeEventListener("dispose",Ce),Fe(B)}function Fe(C){Be(C),He.remove(C)}function Be(C){let B=He.get(C).programs;B!==void 0&&(B.forEach(function(j){ne.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,j,$,q,Se){B===null&&(B=on);let Ie=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=Vx(C,B,j,$,q);ve.setMaterial($,Ie);let Re=j.index,ze=1;if($.wireframe===!0){if(Re=W.getWireframeAttribute(j),Re===void 0)return;ze=2}let $e=j.drawRange,it=j.attributes.position,Ne=$e.start*ze,tt=($e.start+$e.count)*ze;Se!==null&&(Ne=Math.max(Ne,Se.start*ze),tt=Math.min(tt,(Se.start+Se.count)*ze)),Re!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,Re.count)):it!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,it.count));let Nt=tt-Ne;if(Nt<0||Nt===1/0)return;be.setup(q,$,we,j,Re);let wt,bt=K;if(Re!==null&&(wt=E.get(Re),bt=le,bt.setIndex(wt)),q.isMesh)$.wireframe===!0?(ve.setLineWidth($.wireframeLinewidth*an()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(q.isLine){let pn=$.linewidth;pn===void 0&&(pn=1),ve.setLineWidth(pn*an()),q.isLineSegments?bt.setMode(H.LINES):q.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else q.isPoints?bt.setMode(H.POINTS):q.isSprite&&bt.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let pn=q._multiDrawStarts,ke=q._multiDrawCounts,En=q._multiDrawCount,ht=Re?E.get(Re).bytesPerElement:1,Ls=He.get($).currentProgram.getUniforms();for(let mn=0;mn<En;mn++)Ls.setValue(H,"_gl_DrawID",mn),bt.render(pn[mn]/ht,ke[mn])}else if(q.isInstancedMesh)bt.renderInstances(Ne,Nt,q.count);else if(j.isInstancedBufferGeometry){let pn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,pn);bt.renderInstances(Ne,Nt,ke)}else bt.render(Ne,Nt)};function Sn(C,B,j,$){I!==null&&C.isNodeMaterial&&I.setObject($,C),Rt===!0&&te.setState(C,j,!1),C.transparent===!0&&C.side===ki&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,po(C,B,$),C.side=_s,C.needsUpdate=!0,po(C,B,$),C.side=ki):po(C,B,$)}this.compile=function(C,B,j=null){j===null&&(j=C),I!==null&&I.renderStart(C,B,j),M=ee.get(j),M.init(B),y.push(M),j.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),C!==j&&C.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),fn=this.localClippingEnabled,Rt=te.init(this.clippingPlanes,fn),Rt===!0&&te.setGlobalState(this.clippingPlanes,B),I!==null&&de.render(M.state.shadowsArray,j,B);let $=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Se=q.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let we=Se[Ie];Sn(we,j,B,q),$.add(we)}else Sn(Se,j,B,q),$.add(Se)}),M=y.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(C,B,j=null){let $=this.compile(C,B,j);return new Promise(q=>{function Se(){if($.forEach(function(Ie){let Re=He.get(Ie).currentProgram;(Re===void 0||Re.isReady())&&$.delete(Ie)}),$.size===0){q(C);return}setTimeout(Se,10)}vt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let wn=null;function oi(C){wn&&wn(C)}function Ln(){Tn.stop()}function Mi(){Tn.start()}let Tn=new rg;Tn.setAnimationLoop(oi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(C){wn=C,z.setAnimationLoop(C),C===null?Tn.stop():Tn.start()},z.addEventListener("sessionstart",Ln),z.addEventListener("sessionend",Mi),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(C,B);let j=z.enabled===!0&&z.isPresenting===!0,$=w!==null&&(Z===null||j)&&w.begin(S,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(z.cameraAutoUpdate===!0&&z.updateCamera(B),B=z.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,B,Z),M=ee.get(C,y.length),M.init(B),M.state.textureUnits=Ve.getTextureUnits(),y.push(M),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Bt.setFromArrayCamera(B):je.setFromProjectionMatrix(St,Kn,B.reversedDepth),fn=this.localClippingEnabled,Rt=te.init(this.clippingPlanes,fn),T=ye.get(C,p.length),T.init(),p.push(T),this.info.render.frame++,z.enabled===!0&&z.isPresenting===!0){let Ie=S.xr.getDepthSensingMesh();Ie!==null&&Bi(Ie,B,-1/0,S.sortObjects)}Bi(C,B,0,S.sortObjects),T.finish(),I!==null&&I.updateLights(M.state.lightsArray),S.sortObjects===!0&&T.sort(Ue,mt),dn=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,dn&&Pe.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&te.beginShadows();let q=M.state.shadowsArray;if(de.render(q,C,B),Rt===!0&&te.endShadows(),($&&w.hasRenderPass())===!1){let Ie=T.opaque,we=T.transmissive;if(M.setupLights(),B.isArrayCamera){let Re=B.cameras;if(we.length>0)for(let ze=0,$e=Re.length;ze<$e;ze++){let it=Re[ze];Yp(Ie,we,C,it)}dn&&Pe.render(C);for(let ze=0,$e=Re.length;ze<$e;ze++){let it=Re[ze];mr(T,C,it,it.viewport)}}else we.length>0&&Yp(Ie,we,C,B),dn&&Pe.render(C),mr(T,C,B)}Z!==null&&O===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),$&&w.end(S),C.isScene===!0&&C.onAfterRender(S,C,B),be.resetDefaultState(),V=-1,J=null,y.pop(),y.length>0?(M=y[y.length-1],Ve.setTextureUnits(M.state.textureUnits),Rt===!0&&te.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,I!==null&&I.renderEnd()};function Bi(C,B,j,$){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let Ie=B.isArrayCamera?Bt:je;if(!C.frustumCulled||C.intersectsFrustum(Ie)){$&&qt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(St);let we=ce.update(C),Re=C.material;Re.visible&&T.push(C,we,Re,j,qt.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let Ie=B.isArrayCamera?Bt:je;if(!C.frustumCulled||C.intersectsFrustum(Ie)){let we=ce.update(C),Re=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),qt.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),qt.copy(we.boundingSphere.center)),qt.applyMatrix4(C.matrixWorld).applyMatrix4(St)),Array.isArray(Re)){let ze=we.groups;for(let $e=0,it=ze.length;$e<it;$e++){let Ne=ze[$e],tt=Re[Ne.materialIndex];tt&&tt.visible&&T.push(C,we,tt,j,qt.z,Ne,B)}}else Re.visible&&T.push(C,we,Re,j,qt.z,null,B)}}}let Se=C.children;for(let Ie=0,we=Se.length;Ie<we;Ie++)Bi(Se[Ie],B,j,$)}function mr(C,B,j,$){let{opaque:q,transmissive:Se,transparent:Ie}=C;M.setupLightsView(j),Rt===!0&&te.setGlobalState(S.clippingPlanes,j),$&&ve.viewport(Q.copy($)),q.length>0&&nc(q,B,j),Se.length>0&&nc(Se,B,j),Ie.length>0&&nc(Ie,B,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Yp(C,B,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Ne=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new zt(1,1,{generateMipmaps:!0,type:Ne?jt:Nn,minFilter:Ks,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Se=M.state.transmissionRenderTarget[$.id],Ie=$.viewport||Q;Se.setSize(Ie.z*S.transmissionResolutionScale,Ie.w*S.transmissionResolutionScale);let we=S.getRenderTarget(),Re=S.getActiveCubeFace(),ze=S.getActiveMipmapLevel();S.setRenderTarget(Se),S.getClearColor(X),ae=S.getClearAlpha(),ae<1&&S.setClearColor(16777215,.5),S.clear(),dn&&Pe.render(j);let $e=S.toneMapping;S.toneMapping=Li;let it=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),Rt===!0&&te.setGlobalState(S.clippingPlanes,$),nc(C,j,$),Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let tt=0,Nt=B.length;tt<Nt;tt++){let wt=B[tt],{object:bt,geometry:pn,material:ke,group:En}=wt;if(ke.side===ki&&bt.layers.test($.layers)){let ht=ke.side;ke.side=Zt,ke.needsUpdate=!0,Zp(bt,j,$,pn,ke,En),ke.side=ht,ke.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se))}S.setRenderTarget(we,Re,ze),S.setClearColor(X,ae),it!==void 0&&($.viewport=it),S.toneMapping=$e}function nc(C,B,j){let $=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Se=C.length;q<Se;q++){let Ie=C[q],{object:we,geometry:Re,group:ze}=Ie,$e=Ie.material;$e.allowOverride===!0&&$!==null&&($e=$),we.layers.test(j.layers)&&Zp(we,B,j,Re,$e,ze)}}function Zp(C,B,j,$,q,Se){I!==null&&q.isNodeMaterial&&I.setObject(C,q),C.onBeforeRender(S,B,j,$,q,Se),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(S,B,j,$,C,Se),q.transparent===!0&&q.side===ki&&q.forceSinglePass===!1?(q.side=Zt,q.needsUpdate=!0,S.renderBufferDirect(j,B,$,q,C,Se),q.side=_s,q.needsUpdate=!0,S.renderBufferDirect(j,B,$,q,C,Se),q.side=ki):S.renderBufferDirect(j,B,$,q,C,Se),C.onAfterRender(S,B,j,$,q,Se)}function jp(C){let B=0;for(let j of C)j.texture!==null&&B++;return B}function po(C,B,j){B.isScene!==!0&&(B=on);let $=He.get(C),q=M.state.lights,Se=M.state.shadowsArray,Ie=q.state.version,we=ne.getParameters(C,q.state,Se,B,j,M.state.lightProbeGridArray),Re=ne.getProgramCacheKey(we),ze=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,$.fog=B.fog;let $e=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=P.get(C.envMap||$.environment,$e),$.envMapRotation=$.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,ze===void 0&&(C.addEventListener("dispose",Ce),ze=new Map,$.programs=ze,$.programVariants=new Map);let it=ze.get(Re);if(it!==void 0){if($.currentProgram===it&&$.lightsStateVersion===Ie)return Kp(C,we),it}else we.uniforms=ne.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,j,we),C.onBeforeCompile(we,S),it=ne.acquireProgram(we,Re),ze.set(Re,it),$.uniforms=we.uniforms;let Ne=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ne.clippingPlanes=te.uniform),Kp(C,we),$.needsLights=Wx(C),$.lightsStateVersion=Ie,$.needsLights&&(Ne.ambientLightColor.value=q.state.ambient,Ne.sunLights.value=q.state.sun,Ne.sunLightShadows.value=q.state.sunShadow,Ne.directionalLights.value=q.state.directional,Ne.directionalLightShadows.value=q.state.directionalShadow,Ne.spotLights.value=q.state.spot,Ne.spotLightShadows.value=q.state.spotShadow,Ne.rectAreaLights.value=q.state.rectArea,Ne.ltc_1.value=q.state.rectAreaLTC1,Ne.ltc_2.value=q.state.rectAreaLTC2,Ne.pointLights.value=q.state.point,Ne.pointLightShadows.value=q.state.pointShadow,Ne.hemisphereLights.value=q.state.hemi,Ne.sunShadowMatrix.value=q.state.sunShadowMatrix,Ne.sunShadowCascade.value=q.state.sunShadowCascade,Ne.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ne.spotLightMatrix.value=q.state.spotLightMatrix,Ne.spotLightMap.value=q.state.spotLightMap,Ne.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=jp(M.state.lightProbeGridArray),$.currentProgram=it,$.uniformsList=null,it}function Hx(C,B,j,$,q){let Se=He.get(C),Ie=Se.currentProgram.id+","+$+","+q,we=Se.programVariants.get(Ie);return we===void 0?(we=po(C,B,j),Se.programVariants.set(Ie,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=$,Se.toneMapping=q),we}function Jp(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Kp(C,B){let j=He.get(C);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Vx(C,B,j,$,q){B.isScene!==!0&&(B=on),Ve.resetTextureUnits();let Se=B.fog,Ie=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?B.environment:null,we=Z===null?S.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:nt.workingColorSpace,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ze=P.get($.envMap||Ie,Re),$e=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,Nt=!!j.morphAttributes.color,wt=Li;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(wt=S.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pn=bt!==void 0?bt.length:0,ke=He.get($),En=M.state.lights;if(Rt===!0&&(fn===!0||C!==J)){let Et=C===J&&$.id===V;te.setState($,C,Et)}let ht=!1,Ls=!1;$.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==En.state.version||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==ze||$.fog===!0&&ke.fog!==Se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==it||ke.morphTargets!==Ne||ke.morphNormals!==tt||ke.morphColors!==Nt||ke.morphTargetsCount!==pn||ke.numLightProbeGrids!==jp(M.state.lightProbeGridArray)?ht=!0:(ke.outputColorSpace!==we||ke.toneMapping!==wt)&&(Ls=!0):(ht=!0,ke.__version=$.version);let mn=ke.currentProgram;(ht===!0||Ls===!0)&&(mn=Ls===!0?Hx($,B,q,we,wt):po($,B,q),I&&$.isNodeMaterial&&I.onUpdateProgram($,mn,ke));let ic=!1,rs=!1,Ds=!1,ot=mn.getUniforms(),nn=ke.uniforms;if(ve.useProgram(mn.program)&&(ic=!0,rs=!0,Ds=!0),$.id!==V&&(V=$.id,rs=!0),ic||J!==C){ve.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ot.setValue(H,"projectionMatrix",C.projectionMatrix),ot.setValue(H,"viewMatrix",C.matrixWorldInverse);let Yt=ot.map.cameraPosition;Yt!==void 0&&Yt.setValue(H,In.setFromMatrixPosition(C.matrixWorld)),yt.logarithmicDepthBuffer&&ot.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ot.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,rs=!0,Ds=!0)}if(ke.needsLights&&(En.state.sunShadowMap.length>0&&ot.setValue(H,"sunShadowMap",En.state.sunShadowMap,Ve),En.state.directionalShadowMap.length>0&&ot.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,Ve),En.state.spotShadowMap.length>0&&ot.setValue(H,"spotShadowMap",En.state.spotShadowMap,Ve),En.state.pointShadowMap.length>0&&ot.setValue(H,"pointShadowMap",En.state.pointShadowMap,Ve)),q.isSkinnedMesh){ot.setOptional(H,q,"bindMatrix"),ot.setOptional(H,q,"bindMatrixInverse");let Et=q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ot.setValue(H,"boneTexture",Et.boneTexture,Ve))}q.isBatchedMesh&&(ot.setOptional(H,q,"batchingTexture"),ot.setValue(H,"batchingTexture",q._matricesTexture,Ve),ot.setOptional(H,q,"batchingIdTexture"),ot.setValue(H,"batchingIdTexture",q._indirectTexture,Ve),ot.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(H,"batchingColorTexture",q._colorsTexture,Ve));let ai=j.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&N.update(q,j,mn),(rs||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,ot.setValue(H,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=ow()),rs){if(ot.setValue(H,"toneMappingExposure",S.toneMappingExposure),ke.needsLights&&Gx(nn,Ds),Se&&$.fog===!0&&_e.refreshFogUniforms(nn,Se),_e.refreshMaterialUniforms(nn,$,ge,me,M.state.transmissionRenderTarget[C.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Et=b,Yt=0;for(let Si of M.state.lightProbeGridArray)Si.texture!==null&&(Et.textures[Yt]=Si.texture,Et.min[Yt]=Si.boundingBox.min,Et.max[Yt]=Si.boundingBox.max,Et.resolution[Yt]=Si.resolution,Et.intensity[Yt]=Si.intensity,Yt++);for(let Si in Et)Et[Si].length=Yt;nn.probesSH.value=Et.textures,nn.probesMin.value=Et.min,nn.probesMax.value=Et.max,nn.probesResolution.value=Et.resolution,nn.probesIntensity.value=Et.intensity}Yr.upload(H,Jp(ke),nn,Ve)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Yr.upload(H,Jp(ke),nn,Ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ot.setValue(H,"center",q.center),ot.setValue(H,"modelViewMatrix",q.modelViewMatrix),ot.setValue(H,"normalMatrix",q.normalMatrix),ot.setValue(H,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){let Et=$.uniformsGroups;for(let Yt=0,Si=Et.length;Yt<Si;Yt++){let em=Et[Yt];F.update(em,mn),F.bind(em,mn)}}return mn}function Gx(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Wx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,B,j){let $=He.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),He.get(C.texture).__webglTexture=B,He.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let j=He.get(C);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,j=0){Z=C,G=B,O=j;let $=null,q=!1,Se=!1;if(C){let we=He.get(C);if(we.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),Q.copy(C.viewport),ie.copy(C.scissor),Ee=C.scissorTest,ve.viewport(Q),ve.scissor(ie),ve.setScissorTest(Ee),V=-1;return}else if(we.__webglFramebuffer===void 0)Ve.setupRenderTarget(C);else if(we.__hasExternalTextures)Ve.rebindTextures(C,He.get(C.texture).__webglTexture,He.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let $e=C.depthTexture;if(we.__boundDepthTexture!==$e){if($e!==null&&He.has($e)&&(C.width!==$e.image.width||C.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(C)}}let Re=C.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let ze=He.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?$=ze[B][j]:$=ze[B],q=!0):C.samples>0&&Ve.useMultisampledRTT(C)===!1?$=He.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?$=ze[j]:$=ze,Q.copy(C.viewport),ie.copy(C.scissor),Ee=C.scissorTest}else Q.copy(De).multiplyScalar(ge).round(),ie.copy(st).multiplyScalar(ge).round(),Ee=pt;if(j!==0&&($=k),ve.bindFramebuffer(H.FRAMEBUFFER,$)&&ve.drawBuffers(C,$),ve.viewport(Q),ve.scissor(ie),ve.setScissorTest(Ee),q){let we=He.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,j)}else if(Se){let we=B;for(let Re=0;Re<C.textures.length;Re++){let ze=He.get(C.textures[Re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Re,ze.__webglTexture,j,we)}}else if(C!==null&&j!==0){let we=He.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,j)}V=-1};function Qp(C){let B=He.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=yt.textureFormatReadable(C.format),B.__typeReadable=yt.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,j,$,q,Se,Ie,we=0){if(!(C&&C.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Re=Re[Ie]),Array.isArray(Re)&&(Re=Re[0]),Re){let ze=ve.getBoundFramebuffer(H.READ_FRAMEBUFFER);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Re);try{let $e=C.textures[we],it=$e.format,Ne=$e.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let tt=Qp($e);if(tt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-$&&j>=0&&j<=C.height-q&&H.readPixels(B,j,$,q,pe.convert(it),pe.convert(Ne),Se)}finally{ve.bindFramebuffer(H.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(C,B,j,$,q,Se,Ie,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Re=Re[Ie]),Array.isArray(Re)&&(Re=Re[0]),Re)if(B>=0&&B<=C.width-$&&j>=0&&j<=C.height-q){let ze=ve.getBoundFramebuffer(H.READ_FRAMEBUFFER);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Re);let $e=C.textures[we],it=$e.format,Ne=$e.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let tt=Qp($e);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,Se.byteLength,H.STREAM_READ),H.readPixels(B,j,$,q,pe.convert(it),pe.convert(Ne),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(H.READ_FRAMEBUFFER,ze);let wt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await I0(H,wt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Se),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Nt),H.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,j=0){let $=Math.pow(2,-j),q=Math.floor(C.image.width*$),Se=Math.floor(C.image.height*$),Ie=B!==null?B.x:0,we=B!==null?B.y:0;Ve.setTexture2D(C,0),ve.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ie,we,q,Se),ve.unbindTexture()},this.copyTextureToTexture=function(C,B,j=null,$=null,q=0,Se=0){let Ie,we,Re,ze,$e,it,Ne,tt,Nt,wt=C.isCompressedTexture?C.mipmaps[Se]:C.image;if(j!==null)Ie=j.max.x-j.min.x,we=j.max.y-j.min.y,Re=j.isBox3?j.max.z-j.min.z:1,ze=j.min.x,$e=j.min.y,it=j.isBox3?j.min.z:0;else{let ot=Math.pow(2,-q);Ie=Math.floor(C.width*ot),we=Math.floor(C.height*ot),C.isDataArrayTexture?Re=wt.depth:C.isData3DTexture?Re=Math.floor(wt.depth*ot):Re=1,ze=0,$e=0,it=0}$!==null?(Ne=$.x,tt=$.y,Nt=$.z):(Ne=0,tt=0,Nt=0);let bt=pe.convert(B.format),pn=pe.convert(B.type),ke;B.isData3DTexture?(Ve.setTexture3D(B,0),ke=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),ke=H.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),ke=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let En=ve.getParameter(H.UNPACK_ROW_LENGTH),ht=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),Ls=ve.getParameter(H.UNPACK_SKIP_PIXELS),mn=ve.getParameter(H.UNPACK_SKIP_ROWS),ic=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,ze),ve.pixelStorei(H.UNPACK_SKIP_ROWS,$e),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,it);let rs=C.isDataArrayTexture||C.isData3DTexture,Ds=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let ot=He.get(C),nn=He.get(B),ai=He.get(ot.__renderTarget),Et=He.get(nn.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,ai.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Yt=0;Yt<Re;Yt++)rs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(C).__webglTexture,q,it+Yt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,He.get(B).__webglTexture,Se,Nt+Yt)),H.blitFramebuffer(ze,$e,ze+Ie,$e+we,Ne,tt,Ne+Ie,tt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||He.has(C)){let ot=He.get(C),nn=He.get(B);ve.bindFramebuffer(H.READ_FRAMEBUFFER,L),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let ai=0;ai<Re;ai++)rs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.__webglTexture,q,it+ai):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ot.__webglTexture,q),Ds?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,nn.__webglTexture,Se,Nt+ai):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,nn.__webglTexture,Se),q!==0?H.blitFramebuffer(ze,$e,ze+Ie,$e+we,Ne,tt,Ne+Ie,tt+we,H.COLOR_BUFFER_BIT,H.NEAREST):Ds?H.copyTexSubImage3D(ke,Se,Ne,tt,Nt+ai,ze,$e,Ie,we):H.copyTexSubImage2D(ke,Se,Ne,tt,ze,$e,Ie,we);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ds?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(ke,Se,Ne,tt,Nt,Ie,we,Re,bt,pn,wt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,Se,Ne,tt,Nt,wt.width,wt.height,Re,bt,wt.data):H.texSubImage3D(ke,Se,Ne,tt,Nt,Ie,we,Re,bt,pn,wt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Se,Ne,tt,Ie,we,bt,pn,wt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Se,Ne,tt,wt.width,wt.height,bt,wt.data):H.texSubImage2D(H.TEXTURE_2D,Se,Ne,tt,Ie,we,bt,pn,wt);ve.pixelStorei(H.UNPACK_ROW_LENGTH,En),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Ls),ve.pixelStorei(H.UNPACK_SKIP_ROWS,mn),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,ic),Se===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(C){He.get(C).__webglFramebuffer===void 0&&Ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){G=0,O=0,Z=null,ve.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aw=new Ys(-1,1,1,-1,0,1),Qf=class extends kt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},cw=new Qf,bs=class{constructor(e){this._mesh=new gt(cw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xu=class extends Wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ki.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var va=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vu=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Te);this._width=i.width,this._height=i.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xu(Kr),this.copyPass.material.blending=Zi,this.timer=new Ko}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}va!==void 0&&(o instanceof va?i=!0:o instanceof vu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bu=class extends Wn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Me}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var gg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qr=class n extends Wn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,o,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new zt(r,o,{type:jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new zt(r,o,{type:jt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=gg;this.highPassUniforms=Ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ki.clone(Kr.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,premultipliedAlpha:!0,blending:xs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new hs,this._fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qr.BlurDirectionX=new Te(1,0);Qr.BlurDirectionY=new Te(0,1);var ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Mu=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ki.clone(ya.uniforms),this.material=new Hr({name:ya.name,uniforms:this.uniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===na?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ra&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lw={id:"anime",accent:"#ffb63d",material:{cuts:[[0,.3],[.5,.66],[.62,1]],soft:.012,rim:.5,mottle:.035,outline:.0021,ink:"#2a1838"},post:{bloom:.34,bloomThreshold:.92,bloomRadius:.7,exposure:1},phases:{dusk:{top:"#3b3a86",horizon:"#ff9d7a",fog:"#c9808f",fogNear:20,fogFar:74,sun:"#ffd0a0",sunPower:2.1,sunDir:[-.55,.5,.35],sky:"#b3a6f0",ground:"#8a6a6a",ambient:1.55,stars:.35,moon:"#fff0cf",eclipse:0,glow:1,fire:.8,fireCool:0},night:{top:"#0d1036",horizon:"#3d4a97",fog:"#2c3777",fogNear:14,fogFar:62,sun:"#9db8ff",sunPower:1.5,sunDir:[.45,.75,.3],sky:"#5a6ce0",ground:"#3a2a66",ambient:1.15,stars:1,moon:"#fff4d6",eclipse:.62,glow:1.25,fire:.62,fireCool:1},dawn:{top:"#6f9fe6",horizon:"#ffd3a1",fog:"#ffcfae",fogNear:22,fogFar:82,sun:"#ffd9a0",sunPower:2.6,sunDir:[-.7,.42,.3],sky:"#b9ccff",ground:"#a8806a",ambient:1.45,stars:0,moon:"#fff7e2",eclipse:0,glow:.35,fire:.8,fireCool:0},day:{top:"#4fa3ee",horizon:"#d5f0ff",fog:"#cfeaf6",fogNear:28,fogFar:96,sun:"#fff0cc",sunPower:2.35,sunDir:[-.45,.85,.4],sky:"#cfe4ff",ground:"#9aa06a",ambient:1.5,stars:0,moon:"#ffffff",eclipse:0,glow:.1,fire:.85,fireCool:0},vote:{top:"#4a3478",horizon:"#ff9a72",fog:"#a5648a",fogNear:18,fogFar:70,sun:"#ffc79a",sunPower:2,sunDir:[-.6,.42,.45],sky:"#a793ea",ground:"#7a5a78",ambient:1.5,stars:.35,moon:"#ffd7a8",eclipse:.3,glow:1,fire:.8,fireCool:0}},colors:{grass:["#5f9a4c","#86bd58","#a6cf6a"],path:["#c79a68","#e2bd87"],cobble:["#b5a596","#cdbdaa","#9f93a0"],hill:["#5c8f63","#4c7a70"],plaster:["#fff0d2","#ffe0bd","#f6e6e0","#e9efd9"],wood:["#8a5636","#a66b42","#6f432e"],roof:["#d8604a","#4f86a8","#8a66b0","#d9913f","#5f9a7c"],stone:["#a79fae","#c0b7c0"],leaf:["#4f9455","#77b556","#e0993f","#d8733f"],pine:["#2f7a63","#4fa076"],glass:"#ffd27a",flower:["#ff8fa3","#ffd45e","#ffffff","#a98bff"],pumpkin:"#f08a35",cream:"#fff6e4"},fire:{outer:"#ff6a24",mid:"#ffab2e",core:"#fff2b0",coolOuter:"#4a63ff",coolMid:"#7fc0ff",coolCore:"#f0fbff",light:"#ffb070",coolLight:"#86aaff"},players:["#e8604c","#3f8fd6","#f2b33d","#57ab66","#9a6bd0","#ef8a3c","#35aba6","#e678a8","#7b8f3a","#6a7fe0","#b86a4a","#8d93a5"],skin:["#ffd9b8","#f3bd93","#d99a6c","#a86f4b","#ffe3cb","#c9865a"],buildRole:null,roleImage:n=>`./assets/roles/${n}.webp`,roleFace:n=>`./assets/roles/${n}-face.webp`,roleIcon:n=>`./assets/icons/${n}.svg`};var ba=lw;var Qi={uTime:{value:0},uGlow:{value:1},uRim:{value:.4},uRimColor:{value:new Me("#ffffff")},uMottle:{value:.1},uFlat:{value:1}};function uw({cuts:n,soft:e}){let i=new Uint8Array(1024);for(let r=0;r<256;r++){let o=r/255,a=n[0][1];for(let c=1;c<n.length;c++)a+=(n[c][1]-n[c-1][1])*On.smoothstep(o,n[c][0]-e,n[c][0]+e);i.fill(Math.round(255*a),r*4,r*4+4)}let s=new $s(i,256,1);return s.minFilter=s.magFilter=ln,s.needsUpdate=!0,s}var _g=`float ev_s = aux.z * sin(uTime * 1.4 + ev_w.x * 0.7 + ev_w.z * 0.9);
        transformed.x += ev_s * 0.09; transformed.z += ev_s * 0.05;`,xg=`vec4 ev_w = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          ev_w = instanceMatrix * ev_w;
        #endif
        ev_w = modelMatrix * ev_w;`;function vg(n,e=1){let t=new hs({color:n.material.ink,side:Zt});return t.onBeforeCompile=i=>{i.uniforms.uTime=Qi.uTime,i.uniforms.uInk={value:n.material.outline*e},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aux; uniform float uTime, uInk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        ${xg}
        float ev_d = distance(ev_w.xyz, cameraPosition);
        ${_g}
        transformed += normalize(normal) * uInk * clamp(ev_d, 2., 26.) * (1. - step(3.5, aux.x) * step(aux.x, 4.5));`)},t.customProgramCacheKey=()=>"ev-ink"+e,t}function Su(n,{instancedTint:e=!1}={}){Qi.uRim.value=n.material.rim,Qi.uMottle.value=n.material.mottle;let t=new $o({vertexColors:!0,gradientMap:uw(n.material)});return t.userData.uPop={value:0},t.userData.uPopColor={value:new Me(n.accent)},t.onBeforeCompile=i=>{Object.assign(i.uniforms,Qi,{uPop:t.userData.uPop,uPopColor:t.userData.uPopColor}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aux; varying vec3 vAux; varying vec3 vWp; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vAux = aux;
        ${xg}
        vWp = ev_w.xyz;
        ${_g}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vAux; varying vec3 vWp;
        uniform float uGlow, uRim, uMottle, uPop, uFlat; uniform vec3 uRimColor, uPopColor;
        float ev_h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float ev_n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
          return mix(mix(mix(ev_h(i),ev_h(i+vec3(1,0,0)),f.x),mix(ev_h(i+vec3(0,1,0)),ev_h(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(ev_h(i+vec3(0,0,1)),ev_h(i+vec3(1,0,1)),f.x),mix(ev_h(i+vec3(0,1,1)),ev_h(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 ev_p = vAux.x > .5 && vAux.x < 1.5 ? vWp * vec3(9., 1.3, 9.) : vWp * (vAux.x > 1.5 ? 3.6 : 2.0);
        float ev_m = ev_n(ev_p) * .65 + ev_n(ev_p * 2.7) * .35 - .5;
        diffuseColor.rgb *= 1. + ev_m * uMottle * (vAux.x > 3.5 ? 0. : vAux.x > .5 ? 2.2 : 1.);`).replace("#include <opaque_fragment>",`
        float ev_f = smoothstep(.62, .68, 1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.));
        if (vAux.x > 4.5 && vAux.x < 5.5) {
          float ev_z = sin(vWp.x * 34. + vWp.z * 27.) * .035;
          float ev_r = smoothstep(.50, .53, normal.y + ev_z) * (1. - smoothstep(.66, .69, normal.y - ev_z));
          outgoingLight += diffuseColor.rgb * ev_r * .55 + uRimColor * ev_r * .1;
        }
        outgoingLight += uRimColor * ev_f * uRim * (.45 + .55 * normal.y) * (diffuseColor.rgb * .7 + .3);
        outgoingLight += uPopColor * uPop * (.12 + ev_f * .7);
        // \u76AE\u819A\u53EA\u7559\u6DE1\u6DE1\u7684\u6696\u8272\u9670\u5F71\uFF0C\u81C9\u624D\u4E7E\u6DE8
        if (vAux.x > 5.5) outgoingLight = mix(outgoingLight, diffuseColor.rgb * vec3(1.0, .95, .94) * uFlat * 1.04, .68);
        if (vAux.x > 3.5 && vAux.x < 4.5) outgoingLight = diffuseColor.rgb * uFlat;
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * (.35 + 1.25 * uGlow), vAux.y);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"ev-clay",t}function Sg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new kt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=yg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=yg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function yg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?An:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var wg=new Float64Array(1),bg=new Int32Array(wg.buffer);function ed(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let M of i)s+=M.itemSize;let r=i.length>0?i[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),h=0;for(let M of i){let p=M.itemSize;for(let y=0;y<r;y++)for(let w=0;w<p;w++){let S=Math.trunc(M.getComponent(y,w)*c+l)+0;u[y*s+h+w]=S===S?S:.5}h+=p}let f=1;for(;f<r*2;)f<<=1;let d=f-1,m=new Uint32Array(f).fill(4294967295),v=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),_=new Uint32Array(o),x=0;for(let M=0;M<o;M++){let p=t?t.getX(M):M,y=v[p];if(y===4294967295){let w=p*s,S=-2128831035;for(let I=0;I<s;I++)wg[0]=u[w+I],S^=bg[0]^bg[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let R=S&d;for(;;){let I=m[R];if(I===4294967295){g[x]=p,y=x++,m[R]=p;break}let k=I*s,L=!0;for(let D=0;D<s;D++)if(u[k+D]!==u[w+D]){L=!1;break}if(L){y=v[I];break}R=R+1&d}v[p]=y}_[M]=y}let A=g.subarray(0,x),b=new Map,T=n.clone();for(let M in n.attributes)T.setAttribute(M,Mg(n.attributes[M],A,b));for(let M in n.morphAttributes)T.morphAttributes[M]=n.morphAttributes[M].map(p=>Mg(p,A,b));return T.setIndex(x>65535?new Ws(_.buffer,1):new Gs(_,1)),T}function Mg(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=i?new s.constructor(c,r,s.meshPerAttribute):new n.constructor(c,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Ma=new U;function ti(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ma.copy(e),Ma[i]=0,Ma.normalize();let l=.5*o/(o+a),u=1-Ma.angleTo(n)/c;return Math.sign(Ma[t])===1?u*l:a/(o+a)+l+l*(1-u)}var wu=class n extends ds{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new U,l=new U,u=new U(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new U,g=.5/o;for(let _=0,x=0;_<h.length;_+=3,x+=2)switch(c.fromArray(h,_),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[_+0]=u.x*Math.sign(c.x)+l.x*r,h[_+1]=u.y*Math.sign(c.y)+l.y*r,h[_+2]=u.z*Math.sign(c.z)+l.z*r,f[_+0]=l.x,f[_+1]=l.y,f[_+2]=l.z,Math.floor(_/m)){case 0:v.set(1,0,0),d[x+0]=ti(v,l,"z","y",r,i),d[x+1]=1-ti(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-ti(v,l,"z","y",r,i),d[x+1]=1-ti(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-ti(v,l,"x","z",r,e),d[x+1]=ti(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-ti(v,l,"x","z",r,e),d[x+1]=1-ti(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-ti(v,l,"x","y",r,e),d[x+1]=1-ti(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=ti(v,l,"x","y",r,e),d[x+1]=1-ti(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Ms(n=1){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,s)=>i+(s-i)*t(),t.pick=i=>i[Math.floor(t()*i.length)],t}var Eg=(n,e,t)=>Math.sin(n*2.3+e*1.7)*.5+Math.sin(e*2.9-t*2.1+1.3)*.3+Math.sin(t*3.1+n*1.1+4.2)*.2;function es(n,e){let t=n.attributes.position,i=new U;for(let s=0;s<t.count;s++)i.fromBufferAttribute(t,s),e(i),t.setXYZ(s,i.x,i.y,i.z);return n.computeVertexNormals(),n}function Tu(n){n.deleteAttribute("uv"),n.deleteAttribute("normal");let e=ed(n,1e-4);return e.computeVertexNormals(),e}function ni(n,e,t,{r:i=.3,seg:s=2,taper:r=0,wobble:o=.03,bend:a=0}={}){let c=Math.min(n,e,t)*.5*Math.min(1,i*2),l=Tu(new wu(n,e,t,s,c));return es(l,u=>{let h=u.y/e+.5,f=1+r*(h-.5);u.x*=f,u.z*=f,u.x+=a*h*h;let d=Eg(u.x,u.y,u.z)*o;u.x+=d,u.z+=d*.8,u.y+=e/2})}function Xe(n,{sx:e=1,sy:t=1,sz:i=1,detail:s=2,lump:r=0,seed:o=0}={}){let a=Tu(new Ho(n,s));return es(a,c=>{r&&c.multiplyScalar(1+r*Eg(c.x/n*1.6+o,c.y/n*1.6,c.z/n*1.6-o)),c.set(c.x*e,c.y*t,c.z*i)})}function Ke(n,{seg:e=16,rings:t=11,bend:i=0,lobes:s=0,lobeAmp:r=0}={}){let a=new Yi(n.map(([u,h])=>new U(u,h,0)),!1,"centripetal").getPoints(t).map(u=>new Te(Math.max(u.x,1e-4),u.y)),c=Tu(new Vo(a,e)),l=n[n.length-1][1]||1;return es(c,u=>{if(s){let f=Math.atan2(u.z,u.x),d=1+Math.cos(f*s)*r*Math.max(0,1-u.y/l);u.x*=d,u.z*=d}let h=u.y/l;u.x+=i*h*h})}function Qe(n,e,t=e,{seg:i=10,rad:s=7}={}){let r=new Yi(n.map(u=>new U(...u))),o=new Wo(r,i,1,s,!1),a=o.attributes.position,c=new U,l=new U;for(let u=0;u<=i;u++){let h=u/i;r.getPointAt(h,c);let f=Math.sqrt(Math.max(4e-4,1-Math.pow(Math.abs(h*2-1),10))),d=(e+(t-e)*h)*f;for(let m=0;m<=s;m++){let v=u*(s+1)+m;l.fromBufferAttribute(a,v).sub(c).multiplyScalar(d).add(c),a.setXYZ(v,l.x,l.y,l.z)}}return Tu(o)}var Tg=new lt,hw=new Qn,fw=new Pi;function Qt(n,[e=0,t=0,i=0]=[],[s=0,r=0,o=0]=[],a=1){let c=Array.isArray(a)?new U(...a):new U(a,a,a);return Tg.compose(new U(e,t,i),hw.setFromEuler(fw.set(s,r,o)),c),n.applyMatrix4(Tg)}function ue(n,e,{top:t=null,dark:i=.72,grain:s=0,glow:r=0,sway:o=0,jitter:a=0,rnd:c=Math.random}={}){n.computeBoundingBox();let{min:l,max:u}=n.boundingBox,h=n.attributes.position.count,f=new Float32Array(h*3),d=new Float32Array(h*3),m=new Me(e);a&&m.offsetHSL((c()-.5)*a*.3,0,(c()-.5)*a);let v=t?new Me(t):m.clone(),g=new Me,_=Math.max(1e-4,u.y-l.y);for(let x=0;x<h;x++){let A=(n.attributes.position.getY(x)-l.y)/_;g.lerpColors(m,v,A);let b=r?1:i+(1-i)*Math.min(1,A*1.6);f.set([g.r*b,g.g*b,g.b*b],x*3),d.set([s,r,o*A],x*3)}return n.setAttribute("color",new Wt(f,3)),n.setAttribute("aux",new Wt(d,3)),n}function Lt(n){let e=Sg(n.map(t=>t.index?t:ed(t)),!1);return e.computeBoundingSphere(),e}var en=Math.PI*2,_i=n=>Math.sin(n*.16)*1.9*On.smoothstep(n,6,15);function gi(n,e){let t=Math.hypot(n,e),i=On.smoothstep(t,13,40),s=1-On.smoothstep(Math.abs(n-_i(e)),1.2,4.5)*1;return(Math.sin(n*.21+1)*Math.cos(e*.17)*1.5+Math.sin(n*.09-e*.12)*1.8+1.1)*i*(e>0?1-s*.9:1)}function dw(n,e){let t=n.colors;new Fo(1,96,0,en).dispose();let s=62,r=120,o=[],a=[];for(let m=0;m<=s;m++){let v=70*Math.pow(m/s,1.7);for(let g=0;g<r;g++){let _=g/r*en,x=Math.cos(_)*v,A=Math.sin(_)*v;if(o.push(x,gi(x,A),A),m<s){let b=m*r+g,T=m*r+(g+1)%r;a.push(b,T,b+r,T,T+r,b+r)}}}let c=new kt;c.setAttribute("position",new at(o,3)),c.setIndex(a),c.computeVertexNormals(),ue(c,"#fff",{dark:1});let l=c.attributes.color,u=t.grass.map(m=>new Me(m)),h=t.path.map(m=>new Me(m)),f=new Me,d=new Me;for(let m=0;m<l.count;m++){let v=o[m*3],g=o[m*3+2],_=Math.hypot(v,g),x=Math.sin(v*.8+Math.sin(g*.6)*1.5)*.5+.5;f.lerpColors(u[0],u[1],x).lerp(u[2],Math.max(0,Math.sin(v*.33-g*.41))*.6);let A=Math.sin(Math.atan2(g,v)*9)*.25+Math.sin(v*2+g*3)*.12,b=1-On.smoothstep(_+A,6.1,7.6),T=g>3?1-On.smoothstep(Math.abs(v-_i(g))+A*.6,1.1,2):0,M=Math.max(b,T);d.lerpColors(h[0],h[1],Math.min(1,x*.7+(_<6?.3:0))),f.lerp(d,M),l.setXYZ(m,f.r,f.g,f.b)}return c}function pw(n,e){let t=[];for(let i=1.75;i<6.7;i+=.62){let s=Math.floor(en*i/.78),r=e()*6;for(let o=0;o<s;o++){if(i>2.4&&e()<.18+(i>5.6?.35:0))continue;let a=r+o/s*en+e.range(-.03,.03),c=e.range(.27,.36),l=Xe(1,{detail:1,lump:.1,seed:e()*9});Qt(l,[Math.cos(a)*i,.005,Math.sin(a)*i],[0,-a+e.range(-.2,.2),0],[c*.86,.075,c*1.12]),t.push(ue(l,e.pick(n.colors.cobble),{dark:.8,grain:3,jitter:.06,rnd:e}))}}return t}var Ot={grain:1,dark:.66};function mw(n,e,t,i,s,r,{bend:o=.12}={}){let a=[];for(let h of[-1,1]){let f=[];for(let m=0;m<7;m++){let v=(m+.35)/7,g=h*(n/2+.45)*(1-v),_=i+t*Math.pow(v,1.25)-.1,x=Math.atan2(t*1.25*Math.pow(Math.max(v,.05),.25),n/2+.45),A=Math.round((e+.45*2)/.52);for(let b=0;b<=A;b++){let T=-e/2-.45+(b+m%2*.5)/A*(e+.9);if(T>e/2+.45+.05)continue;let M=-Math.cos(T/(e/2+.45)*1.4)*o+o,p=Xe(1,{detail:1});Qt(p,[g,_+M+r.range(-.015,.015),T],[0,0,-h*x+r.range(-.05,.05)],[.44,.1,.31]),a.push(ue(p,s,{dark:.7,jitter:.09,grain:3,rnd:r}))}}let d=ni(Math.hypot(n/2+.45,t)*.98,.14,e+.45*1.7,{r:.4,wobble:0});Qt(d,[h*(n/4+.45/2),i+t*.44-.2,0],[0,0,-h*Math.atan2(t,n/2+.45)]),f.push(ue(d,new Me(s).multiplyScalar(.55),{dark:.8})),a.push(...f)}let u=Qe([[0,i+t+.1,-e/2-.45-.12],[0,i+t-.02,0],[0,i+t+.1,e/2+.45+.12]],.17,.17);return a.push(ue(u,new Me(s).multiplyScalar(.82),{grain:3,dark:.8})),a}function Rg(n,e,t,i,s,r){let o=[];for(let l=0;l<9;l++){let u=l/9,h=n*(Math.pow(1-u,1.25)+.03)+.05,f=Math.max(5,Math.round(en*h/.5));for(let d=0;d<f;d++){let m=(d+l%2*.5)/f*en,v=Xe(1,{detail:1}),g=.75+u*.55;Qt(v,[0,0,0],[0,0,-g],[.4*(1-u*.35),.1,.33*(1-u*.25)]),Qt(v,[h,0,0]),Qt(v,[i*u*u,t+e*u,0],[0,m,0]),o.push(ue(v,s,{dark:.7,jitter:.09,grain:3,rnd:r}))}}let c=Ke([[n*.97,-.12],[n*.72,e*.22],[n*.4,e*.52],[n*.14,e*.85],[.02,e*1.06]],{bend:i*1.05});return o.push(ue(Qt(c,[0,t,0]),new Me(s).multiplyScalar(.6),{dark:.8})),o.push(ue(Xe(.16).translate(i*1.1,t+e*1.06,0),"#ffd27a",{dark:.9})),o}function eo(n,[e,t,i],s,r=1,o){let a=n.colors,c=[],l=(h,f,d)=>c.push(ue(h,f,d));l(Xe(1,{detail:2}).scale(.34,.42,.06),a.glass,{glow:1});let u=[];for(let h=0;h<=12;h++){let f=h/12*en;u.push([Math.cos(f)*.36,Math.sin(f)*.44,.04])}l(Qe(u,.07,.07,{seg:28,rad:6}),a.wood[0],Ot),l(Qe([[0,-.4,.07],[0,.4,.07]],.03,.03,{seg:4,rad:5}),a.wood[0],Ot),l(Qe([[-.33,0,.07],[.33,0,.07]],.03,.03,{seg:4,rad:5}),a.wood[0],Ot),l(ni(.86,.16,.26,{r:.4}).translate(0,-.62,.1),a.wood[1],Ot);for(let h=0;h<5;h++)l(Xe(.09,{detail:1}).translate(-.32+h*.16,-.42+h%2*.05,.16),o.pick(a.flower),{dark:.85});for(let h of c)Qt(Qt(h,[0,0,0],[0,0,0],r),[e,t,i],[0,s,0]);return c}function Pg(n,[e,t,i],s,r,o){let a=n.colors,c=[],l=Ke([[.001,0],[.5,.02],[.53,.5],[.52,1],[.34,1.34],[.001,1.46]],{seg:18}).scale(1,1,.16);c.push(ue(l,o,{grain:1,dark:.75})),c.push(ue(Qe([[-.56,0,.02],[-.6,.6,.02],[-.5,1.2,.02],[0,1.56,.02],[.5,1.2,.02],[.6,.6,.02],[.56,0,.02]],.1,.1,{seg:24}),a.wood[2],Ot)),c.push(ue(Xe(.06,{detail:1}).translate(.3,.7,.12),"#ffd27a",{dark:.9})),c.push(ue(Xe(.12,{detail:1}).scale(1,1,.5).translate(0,1.02,.07),a.glass,{glow:1})),c.push(ue(ni(1.4,.16,.6,{r:.45}).translate(0,-.04,.3),a.stone[1],{grain:3}));for(let u of c)Qt(Qt(u,[],[],r),[e,t,i],[0,s,0]);return c}function gw(n,[e,t,i]){let s=n.colors;return[ue(Qe([[e,t,i],[e+.06,t+.6,i],[e-.04,t+1.25,i]],.27,.22,{seg:10,rad:10}),s.stone[0],{grain:3}),ue(Xe(.3,{detail:2}).scale(1,.35,1).translate(e-.04,t+1.2,i),s.stone[1],{grain:3})]}function td(n,e){let t=Ms(e),i=n.colors,s=t.range(3,3.5),r=t.range(2.8,3.2),o=t.range(1.9,2.2),a=i.roof[e%i.roof.length],c=[];c.push(ue(ni(s+.25,.55,r+.25,{r:.35,wobble:.05}).translate(0,-.1,0),i.stone[0],{grain:3})),c.push(ue(ni(s,o+.3,r,{r:.22,seg:5,taper:.12,wobble:.05}).translate(0,.1,0),i.plaster[e%i.plaster.length],{grain:2,dark:.74}));for(let l of[-1,1]){let u=Ke([[.001,0],[s*.5,.02],[s*.4,.45],[s*.2,1.05],[.001,1.5]],{seg:18}).scale(1,1.05,.22);c.push(ue(u.translate(0,o+.1,l*(r/2-.14)),i.plaster[e%i.plaster.length],{grain:2,dark:.92}))}for(let l of[-1,1])for(let u of[-1,1])c.push(ue(Qe([[l*s*.47,.1,u*r*.47],[l*s*.49,o*.5,u*r*.49],[l*s*.52,o+.25,u*r*.52]],.13,.15,{seg:6}),i.wood[0],Ot));for(let l of[-1,1])c.push(ue(Qe([[-s*.53,o+.12,l*r*.525],[0,o+.06,l*r*.545],[s*.53,o+.12,l*r*.525]],.13,.13,{seg:8}),i.wood[1],Ot));return c.push(...mw(s+.3,r+.2,1.75,o+.2,a,t)),c.push(...Pg(n,[t.range(-.5,-.35),.12,r/2+.05],0,1.05,t.pick(["#4f86a8","#d8604a","#5f9a7c","#a66b42"]))),c.push(...eo(n,[.88,1.32,r/2+.1],0,.92,t)),c.push(...eo(n,[0,o+.85,r/2+.1],0,.62,t)),c.push(...eo(n,[s/2+.12,1.3,0],Math.PI/2,.9,t)),c.push(...eo(n,[-s/2-.12,1.3,0],-Math.PI/2,.9,t)),c.push(...gw(n,[s*.24,o+1.1,-r*.22])),Lt(c)}function Ag(n,e,t=1){let i=Ms(e),s=n.colors,r=[],o=2.3*t,a=1.65,c=s.plaster[(e+1)%s.plaster.length];r.push(ue(Ke([[.01,0],[a*1.1,0],[a*1.14,.25],[a*1.02,.5],[a*.9,.55]],{seg:24}),s.stone[0],{grain:3})),r.push(ue(Ke([[a*.98,.1],[a*1.02,o*.35],[a*.92,o*.7],[a*1.02,o],[a*.6,o+.3]],{seg:28}),c,{grain:2,dark:.74})),r.push(...Rg(a*1.45,3,o,i.range(.55,.95)*(i()<.5?-1:1),s.roof[e%s.roof.length],i)),r.push(...Pg(n,[0,.12,a*1],0,1.05,i.pick(["#8a66b0","#a66b42","#4f86a8"])));for(let l of[.95,-.95,2.4])r.push(...eo(n,[Math.sin(l)*a*1,1.35,Math.cos(l)*a*1],l,.85,i));return t>1.2&&r.push(...eo(n,[0,o-.65,a*.96],0,.8,i)),Lt(r)}function nd(n,e,t){let i=Ms(e),s=n.colors,r=[],o=i.range(-.35,.35);r.push(ue(Qe([[0,-.2,0],[o*.3,.7,0],[o,1.7,.05],[o*1.3,2.5,0]],.3,.15,{seg:12,rad:9}),s.wood[0],Ot)),r.push(ue(Qe([[o*.8,1.5,0],[o+.5,2,.1],[o+.85,2.3,.1]],.12,.07,{seg:7}),s.wood[0],Ot));let a=s.leaf[e%s.leaf.length],c=new Me(a).lerp(new Me("#fff2a8"),.32),l=[[0,3.1,0,1.15],[.85,2.65,.2,.78],[-.85,2.7,-.1,.82],[.2,2.55,.8,.75],[-.1,2.6,-.85,.75],[.35,3.85,.1,.72]];for(let[u,h,f,d]of l){let m=i.range(.9,1.12);r.push(ue(Xe(d*m,{detail:t?2:3,lump:.09,seed:i()*9,sy:.88}).translate(o*1.2+u,h,f),a,{top:c,dark:.62,sway:.8,jitter:.05,rnd:i}))}for(let u=0;u<15;u++){let h=u*2.4,f=2.35+u/15*1.9,d=1.35*Math.sqrt(Math.max(.08,1-((f-2.9)/1.6)**2));r.push(ue(Xe(i.range(.32,.5),{detail:t?1:2,lump:.08,seed:u}).translate(o*1.2+Math.cos(h)*d,f,Math.sin(h)*d),a,{top:c,dark:.66,sway:.9,jitter:.08,rnd:i}))}return Lt(r)}function Cg(n,e){let t=Ms(e),i=n.colors,s=[ue(Qe([[0,-.2,0],[.03,.6,0],[0,1.3,0]],.24,.17),i.wood[2],Ot)],r=i.pine[e%2],o=new Me(r).lerp(new Me("#d9f2b0"),.3);for(let a=0;a<4;a++){let c=1.4-a*.29,l=Ke([[.01,.12],[c*.7,-.02],[c,-.14],[c*.92,.1],[c*.5,.62],[.12,1.2],[.001,1.32]],{seg:28,lobes:7,lobeAmp:.09,bend:t.range(-.06,.12)});l.rotateY(t()*3),s.push(ue(l.translate(t.range(-.04,.04),.85+a*.78,0),r,{top:o,dark:.6,sway:.35+a*.15}))}return Lt(s)}function _w(n){let e=n.colors;return Lt([ue(Qe([[0,0,0],[.05,1.2,0],[0,2.2,0],[.3,2.62,0],[.62,2.5,0]],.1,.055,{seg:18}),e.wood[2],Ot),ue(Xe(.22,{detail:1}).scale(1,.5,1).translate(0,.03,0),e.stone[0],{grain:3}),ue(Ke([[.02,0],[.17,.03],[.21,.2],[.15,.38],[.02,.42]],{seg:14}).translate(.62,2,0),e.glass,{glow:1}),ue(Ke([[.24,0],[.13,.1],[.02,.19]],{seg:14}).translate(.62,2.37,0),e.wood[2],Ot)])}function xw(n,e){let t=n.colors,i=[],s=(l,u,h,f=0,d=1)=>l.forEach(m=>i.push(Qt(m,[u,gi(u,h),h],[0,f,0],d))),r=()=>{let l=[ue(Qe([[0,.42,0],[.03,.56,0],[.12,.62,0]],.06,.04,{seg:6}),t.pine[0])];for(let u=0;u<8;u++){let h=u/8*en;l.push(ue(Xe(.26,{detail:1}).scale(.8,.95,.62).translate(.2,.25,0).rotateY(h),t.pumpkin,{dark:.62}))}return l},o=()=>[ue(Ke([[.01,0],[.34,.01],[.46,.45],[.35,.9],[.28,.9],[.27,.82],[.01,.82]],{seg:18,rings:24}),t.wood[1],Ot),...[.22,.68].map(l=>ue(Ke([[.4,-.05],[.47,0],[.4,.05]],{seg:18,rings:6}).translate(0,l,0),t.stone[0],{dark:.8}))],a=l=>[ue(Ke([[.1,0],[.07,.14],[.08,.26]],{seg:10,rings:6}),t.cream),ue(Ke([[.02,.2],[.25,.18],[.24,.27],[.13,.4],[.001,.43]],{seg:14,rings:10}),l,{dark:.75}),...[[.1,.38,.08],[-.12,.35,.06],[.02,.37,-.13]].map(u=>ue(Xe(.035,{detail:1}).translate(...u),t.cream))],c=l=>{let u=[];for(let h=0;h<l;h++)u.push(ue(ni(.24,e.range(.85,1),.13,{r:.45,taper:-.25}).rotateZ(e.range(-.07,.07)).translate(h*.42,-.05,0),t.cream,{...Ot,dark:.7}));for(let h of[.3,.62])u.push(ue(Qe([[-.15,h,-.05],[l*.2,h+.03,-.06],[l*.42-.25,h,-.05]],.055,.055),t.cream,Ot));return u};s(r(),7.4,4.2,.4,1.25),s(r(),8.1,4.8,1.2,.85),s(r(),-7.2,-4.6,2,1.1),s(o(),-7.6,3.4,0,1),s(o(),-8.4,2.8,1,.9),s(o(),7.9,-3.2,.4,1);for(let l=0;l<16;l++){let u=e()*en,h=e.range(7.6,15);s(a(e.pick(["#d8604a","#e0993f","#8a66b0"])),Math.cos(u)*h,Math.sin(u)*h,u,e.range(.8,1.7))}return s(c(6),3,11.2,-.35),s(c(6),-5.8,11,.35),s(c(5),9.2,1.6,-1.5),s(c(5),-9,.6,1.5),s([ue(Ke([[.8,0],[.86,.35],[.8,.75],[.62,.78],[.58,.4]],{seg:22}),t.stone[0],{grain:3}),ue(Ke([[.001,.5],[.62,.5]],{seg:20,rings:3}),"#4f86c8"),ue(Qe([[-.72,.5,0],[-.7,1.3,0],[-.68,1.95,0]],.09,.09),t.wood[0],Ot),ue(Qe([[.72,.5,0],[.7,1.3,0],[.68,1.95,0]],.09,.09),t.wood[0],Ot),...Rg(1.05,1.1,1.85,.15,t.roof[0],e)],7.6,7.9,.3,1.05),s([ue(Qe([[-2.2,-.2,0],[-2.3,1.6,0],[-2,3.1,0]],.3,.24,{seg:14,rad:10}),t.wood[0],Ot),ue(Qe([[2.2,-.2,0],[2.3,1.6,0],[2,3.1,0]],.3,.24,{seg:14,rad:10}),t.wood[0],Ot),ue(Qe([[-2.7,3,0],[-1.2,3.55,0],[1.2,3.55,0],[2.7,3,0]],.24,.24,{seg:20,rad:10}),t.wood[1],Ot),ue(Xe(.66,{detail:3}).scale(1,.94,.2).translate(0,3.72,.2),t.wood[1],Ot),ue(Xe(.56,{detail:3}).scale(1,.94,.2).translate(0,3.72,.26),t.cream,{dark:.92}),ue(Xe(.21,{detail:2}).scale(1.12,.86,.3).translate(0,3.58,.38),t.wood[2]),...[[-.25,3.79,.09,.35],[-.095,3.94,.1,.12],[.095,3.94,.1,-.12],[.25,3.79,.09,-.35]].map(([l,u,h,f])=>ue(Xe(h,{detail:2}).scale(.82,1.2,.4).rotateZ(f).translate(l,u,.38),t.wood[2])),...[-1.55,1.55].flatMap(l=>[ue(Qe([[l,3.35,0],[l,2.95,0]],.03,.03,{seg:4,rad:5}),t.wood[2]),ue(Ke([[.02,0],[.2,.05],[.25,.25],[.17,.46],[.02,.5]],{seg:14}).translate(l,2.5,0),t.glass,{glow:1})])],_i(17),17),i}function vw(n,e){let t=n.colors,i=[];for(let s=0;s<11;s++){let r=s/11*en;i.push(ue(Qt(Xe(.26,{detail:2,lump:.1,seed:s}),[Math.cos(r)*1.08,.1,Math.sin(r)*1.08],[0,r,0],[1,.78,1.15]),e.pick(t.stone),{grain:3,dark:.6}))}for(let s=0;s<6;s++){let r=s/6*en+.3;i.push(ue(Qe([[Math.cos(r)*.82,.08,Math.sin(r)*.82],[Math.cos(r)*.4,.3,Math.sin(r)*.4],[Math.cos(r+.5)*.08,.62,Math.sin(r+.5)*.08]],.13,.1,{seg:7}),t.wood[2],Ot))}return i}function Ig(n,e,{lite:t=!1,ink:i=null}={}){let s=Ms(7),r=new Gt,o=(b,{cast:T=!0,receive:M=!0}={})=>{let p=new gt(b,e);return p.castShadow=T,p.receiveShadow=M,i&&T&&p.add(new gt(b,i)),r.add(p),p};o(dw(n,s),{cast:!1}),o(Lt(pw(n,s)),{cast:!1}),o(Lt([...vw(n,s),...xw(n,s)]));let a=[td(n,0),Ag(n,3),td(n,6),Ag(n,2,1.45),td(n,14)],c=[[.35,0],[.72,1],[1.12,2],[1.57,3],[2,4],[2.4,1],[2.8,0]],l=[];c.forEach(([b,T],M)=>{let p=11.6+M%2*1.4+(T===3?1.6:0),y=Math.cos(b)*p*1.02,w=-Math.sin(b)*p,S=o(a[T]);S.position.set(y,gi(y,w)-.05,w),S.rotation.y=Math.atan2(-y,-w)+s.range(-.18,.18),S.scale.setScalar(s.range(1.02,1.16)),T%2===0&&l.push(S.localToWorld(new U(.8,4.6,-.6)))});for(let[b,T,M,p]of[[8.2,14.2,1,.95],[-8.4,14.6,4,.95]]){let y=o(a[M]);y.position.set(b,gi(b,T)-.05,T),y.rotation.y=Math.atan2(-b,2-T)*.9,y.scale.setScalar(p)}let u=[nd(n,0,t),nd(n,1,t),nd(n,2,t),Cg(n,0),Cg(n,1)],h=u.map(()=>[]),f=0,d=0;for(;d<(t?34:74)&&f++<900;){let b=s()*en,T=s.range(15.5,38),M=Math.cos(b)*T,p=Math.sin(b)*T;p>0&&Math.abs(M-_i(p))<(p>17?8.5:4.2)||Math.hypot(Math.abs(M)-8.3,p-14.4)<4||(h[Math.floor(s()*u.length)].push([M,p,s.range(.85,1.6),s()*en]),d++)}let m=new un;u.forEach((b,T)=>{let M=new Xs(b,e,h[T].length);if(h[T].forEach(([p,y,w,S],R)=>{m.position.set(p,gi(p,y)-.1,y),m.rotation.set(0,S,0),m.scale.set(w,w*(.95+R%3*.08),w),m.updateMatrix(),M.setMatrixAt(R,m.matrix)}),M.castShadow=!t,M.receiveShadow=!0,M.computeBoundingSphere(),r.add(M),i&&!t){let p=new Xs(b,i,M.count);p.instanceMatrix=M.instanceMatrix,p.boundingSphere=M.boundingSphere,r.add(p)}});let v=_w(n);for(let[b,T,M]of[[2.6,8.6,2.8],[-2.9,12.6,.2],[6.9,-1,2.9],[-6.9,-1.2,.2]]){let p=o(v);p.position.set(b,gi(b,T),T),p.rotation.y=M}let g=[];for(let b=0;b<5;b++){let T=b/5*en;g.push(ue(Qe([[0,0,0],[Math.cos(T)*.05,.16,Math.sin(T)*.05],[Math.cos(T)*.17,.3+b%2*.07,Math.sin(T)*.17]],.045,.008,{seg:4,rad:4}),n.colors.grass[0],{top:n.colors.grass[2],dark:.85,sway:.5}))}let _=b=>Lt([ue(Qe([[0,0,0],[.02,.14,0],[0,.28,0]],.018,.014,{seg:4,rad:4}),n.colors.grass[0],{sway:.3}),...[0,1,2,3,4].map(T=>ue(Xe(.06,{detail:1}).scale(1,.5,1).translate(Math.cos(T/5*en)*.075,.3,Math.sin(T/5*en)*.075),b,{dark:.9})),ue(Xe(.045,{detail:1}).translate(0,.32,0),"#ffd45e",{dark:.9})]),x=(b,T,M,p,y,w)=>{let S=new Xs(b,e,T),R=0;for(;R<T;){let I=s()*en,k=s.range(M,p),L=Math.cos(I)*k,D=Math.sin(I)*k;D>3&&Math.abs(L-_i(D))<1.9||(m.position.set(L,gi(L,D)-.02,D),m.rotation.set(0,s()*en,0),m.scale.setScalar(s.range(y,w)),m.updateMatrix(),S.setMatrixAt(R++,m.matrix))}S.receiveShadow=!0,S.computeBoundingSphere(),r.add(S)};x(Lt(g),t?300:950,7.2,24,.8,1.9);for(let b of n.colors.flower)x(_(b),t?26:48,7.6,20,.9,1.6);let A=[];for(let b=0;b<13;b++){let T=b/13*en+s.range(-.1,.1),M=s.range(50,60);A.push(ue(Qt(Xe(1,{detail:3,lump:.06,seed:b}),[Math.cos(T)*M,-3,Math.sin(T)*M],[0,T,0],[s.range(9,13),s.range(8,16),s.range(11,18)]),n.colors.hill[b%2],{top:n.colors.grass[1],dark:.8}))}return o(Lt(A),{cast:!1,receive:!1}),{group:r,smoke:l}}function kg(){let n={top:{value:new Me},horizon:{value:new Me},moonColor:{value:new Me},stars:{value:0},eclipse:{value:0},day:{value:0},uTime:{value:0},moonDir:{value:new U(.06,.4,-1).normalize()}},e=new Pt({side:Zt,depthWrite:!1,fog:!1,uniforms:n,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w * .99999; }",fragmentShader:`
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
      }`}),t=new gt(new Go(110,32,20),e);return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,u:n}}function Lg(n){let e=Ms(11),t=new Gt,i=[0,1,2].map(()=>{let s=[],r=5+Math.floor(e()*3);for(let o=0;o<r;o++){let a=(o-r/2)*1.5,c=1.1+Math.sin((o+.5)/r*Math.PI)*1.2;s.push(ue(Xe(c,{detail:2,sy:.72}).translate(a,c*.3,e.range(-.5,.5)),"#ffffff",{dark:.86}))}return Lt(s)});for(let s=0;s<9;s++){let r=new gt(i[s%3],n),o=s/9*Math.PI*2;r.position.set(Math.cos(o)*e.range(34,46),e.range(14,25),Math.sin(o)*e.range(34,46)),r.rotation.y=-o+Math.PI/2,r.scale.setScalar(e.range(.8,1.4)),t.add(r)}return t}function Dg(n){let e=new Gt,t={value:0},i={value:0},s={value:1},r=n.fire,o=(x,A,b,T,M)=>{let p=Ke([[.02,0],[.42,.12],[.5,.4],[.34,.85],[.13,1.3],[.001,1.62]],{seg:20,rings:26}),y=new Pt({transparent:!0,depthWrite:!1,uniforms:{uTime:t,cool:i,power:s,a:{value:new Me(x)},b:{value:new Me(A)},off:{value:M}},vertexShader:`uniform float uTime, off, power; varying float y; varying vec3 vN; varying vec3 vV;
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
        }`}),w=new gt(p,y);return w.scale.set(b,T,b),w.position.y=.16,w},a=o(r.outer,r.coolOuter,1.25,1.2,0),c=o(r.mid,r.coolMid,.92,.95,1.7),l=o(r.core,r.coolCore,.55,.62,3.1);[a,c,l].forEach((x,A)=>{x.renderOrder=5+A,e.add(x)});for(let x=0;x<3;x++){let A=o(r.outer,r.coolOuter,.55,.62,x*2+.8),b=x/3*Math.PI*2;A.position.set(Math.cos(b)*.42,.14,Math.sin(b)*.42),A.renderOrder=4,e.add(A)}let u=new jo(r.light,30,22,1.7);u.position.set(0,1.5,0),e.add(u);let h=new Me(r.light),f=new Me(r.coolLight),d=new gt(new qs(1,1),new Pt({transparent:!0,depthWrite:!1,blending:xs,uniforms:{c:{value:new Me},k:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; vec4 mv = modelViewMatrix * vec4(0,0,0,1); mv.xy += position.xy * 6.4; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float k; void main(){ float a = pow(max(0., 1. - length(v)), 2.6); gl_FragColor = vec4(c * a * k, 1.); }"}));d.position.y=1,d.renderOrder=8,e.add(d);let m=46,v=new Float32Array(m*3);for(let x=0;x<m*3;x++)v[x]=Math.random();let g=new kt;g.setAttribute("position",new Wt(v,3)),g.boundingSphere=new di(new U,10);let _=new zr(g,new Pt({transparent:!0,depthWrite:!1,blending:xs,uniforms:{uTime:t,c:d.material.uniforms.c,px:{value:1}},vertexShader:`uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * (.12 + position.y * .14) + position.x);
      float g = position.z * 6.283; float r = .3 + t * (.5 + position.y);
      vec3 p = vec3(cos(g + t * 3.) * r, .5 + t * 4.6, sin(g + t * 2.4) * r); a = (1. - t) * smoothstep(0., .1, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (30. + 34. * position.y) / -mv.z; }`,fragmentShader:"uniform vec3 c; varying float a; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(c * smoothstep(.5, .1, d) * a * 1.6, 1.); }"}));return _.renderOrder=9,e.add(_),{group:e,update(x,A,b,T=1){t.value=x,i.value=A.fireCool,s.value=A.fire;let M=1+Math.sin(x*9)*.05+Math.sin(x*14.7)*.05+Math.sin(x*23)*.03;u.color.lerpColors(h,f,A.fireCool),u.intensity=26*A.fire*M*(.35+.65*Math.min(1,A.stars+A.eclipse+A.glow*.6)),d.material.uniforms.c.value.copy(u.color),d.material.uniforms.k.value=.34*T*A.fire*M*(.3+.7*Math.min(1,A.glow)),_.material.uniforms.px.value=b}}}function Ng(n){let e=n.length*7,t=new Float32Array(e*3),i=new Float32Array(e);n.forEach((a,c)=>{for(let l=0;l<7;l++)t.set([a.x,a.y,a.z],(c*7+l)*3),i[c*7+l]=l/7+c*.13});let s=new kt;s.setAttribute("position",new Wt(t,3)),s.setAttribute("k",new Wt(i,1));let r={uTime:{value:0},c:{value:new Me("#fff")},px:{value:1}},o=new zr(s,new Pt({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`attribute float k; uniform float uTime, px; varying float a; void main(){ float t = fract(uTime * .09 + k);
      vec3 p = position + vec3(sin(t * 5. + k * 9.) * .3 + t * 1.4, t * 3.6, 0.); a = (1. - t) * smoothstep(0., .15, t);
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = px * (260. + 760. * t) / -mv.z; }`,fragmentShader:`uniform vec3 c; varying float a; void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); 
      gl_FragColor = vec4(c * (.86 + .3 * (.5 - gl_PointCoord.y)), smoothstep(.5, .3, d) * a * .5); 
      #include <colorspace_fragment>
    }`}));return o.frustumCulled=!1,{mesh:o,u:r}}var Au=(n,e)=>new Me(n).multiplyScalar(e),Sa=(n,e)=>new Me(n).lerp(new Me("#fff"),e),Un={grain:4,dark:1},id={grain:6,dark:1},Og={grain:5,dark:.86},yw=[["bob","#5b2f3c","#c8452f","hood"],["short","#e9b949","#2f7fd0","straw"],["spiky","#f4f1f7","#e09a1e","headband"],["long","#3b7a57","#2f9a5c","leaf"],["long","#4a3a86","#8a4fd6","wizard"],["pony","#d9622b","#c9651c","ribbon"],["short","#22304f","#17a09a","beret"],["twin","#f08bb4","#d9437f","ribbon"],["long","#2b2333","#7c9422","flower"],["spiky","#6fb6ee","#4c63e0","goggles"],["bob","#c68a55","#9a5230","cat"],["spiky","#8a90a8","#5f6b8c","scarf"]],Ug=(n,e,t=.62)=>{let i=Qe(n,e,.004,{seg:9,rad:7});return es(i,s=>{let r=Math.hypot(s.x,s.z);if(r>.43){let o=.43+(r-.43)*t;s.x*=o/r,s.z*=o/r}})};function bw(n,e){let t=[],i=(r,o=Og)=>t.push(ue(r,e,{...o,top:Sa(e,.1)}));i(es(Xe(.475,{detail:3}),r=>{r.y*=.98,r.z>.05&&r.y<.2&&(r.z=.05+(r.z-.05)*.35,r.x*=.98),r.y<-.12&&(r.y=-.12+(r.y+.12)*.7)}).translate(0,.05,-.045)),(n==="spiky"?[[-.34,.02,.1],[-.2,.11,.115],[-.03,.05,.12],[.15,.12,.115],[.32,.03,.1]]:n==="bob"?[[-.33,.06,.1],[-.18,.1,.12],[0,.12,.12],[.18,.1,.12],[.33,.06,.1]]:[[-.35,-.04,.1],[-.23,.07,.12],[-.08,.13,.115],[.13,.09,.125],[.32,-.01,.11]]).forEach(([r,o,a],c)=>{let l=Math.sqrt(Math.max(.02,.232-r*r));i(Ug([[r*.45,.48,.12],[r*.9+.02,.36,l*.86],[r*1.04,.2,l*.99],[r+(c%2?.05:-.03),o,l*.985]],a))});for(let r of[-1,1])i(Ug([[r*.36,.3,.14],[r*.445,.08,.19],[r*.43,-.13,.21],[r*.36,n==="short"||n==="spiky"?-.2:-.36,.24]],.085));if(n==="spiky")for(let[r,o,a]of[[-1.3,.5,.32],[-.75,.95,.36],[-.1,1.25,.4],[.55,1,.36],[1.2,.55,.33],[2.2,.3,.32],[3.1,.35,.36],[-2.2,.25,.32],[2.7,.85,.34],[-2.7,.8,.34]]){let c=new U(Math.sin(r)*Math.cos(o),Math.sin(o),Math.cos(r)*Math.cos(o)*.8),l=(u,h=0)=>[c.x*u,c.y*u+.05+h,c.z*u-.05];t.push(ue(Qe([l(.3),l(.46),l(.46+a*.5,.05),[c.x*(.46+a)+.13,c.y*(.42+a)+.06,c.z*(.46+a)-.2]],.2,.004,{seg:9,rad:7}),e,{...Og,top:Sa(e,.12)}))}if(n==="short")for(let r of[-2.4,-1.9,1.9,2.4,3.14])i(Qe([[Math.sin(r)*.36,.1,Math.cos(r)*.36],[Math.sin(r)*.47,-.1,Math.cos(r)*.47],[Math.sin(r)*.5,-.34,Math.cos(r)*.5]],.17,.004));if(n==="bob")for(let r=0;r<9;r++){let o=1.25+r/8*3.78;i(Qe([[Math.sin(o)*.36,.16,Math.cos(o)*.36],[Math.sin(o)*.51,-.12,Math.cos(o)*.51],[Math.sin(o)*.42,-.44,Math.cos(o)*.42]],.16,.012))}if(n==="long")for(let r=0;r<9;r++){let o=1.5+r/8*3.28,a=r%2?.1:0;i(Qe([[Math.sin(o)*.36,.16,Math.cos(o)*.34],[Math.sin(o)*.52,-.2,Math.cos(o)*.5],[Math.sin(o)*.5,-.6,Math.cos(o)*.52],[Math.sin(o)*.6,-.92-a,Math.cos(o)*.62]],.17,.004,{seg:12,rad:7}))}if(n==="pony")for(let r of[-.12,0,.12])i(Qe([[0,.38,-.36],[r,.5,-.64],[r*2,.1,-.84],[r*2.6,-.5,-.7]],.16,.004,{seg:13,rad:8}));if(n==="twin")for(let r of[-1,1])for(let o of[-.09,.09])i(Qe([[r*.38,.27,-.12],[r*.7,.32,-.12+o],[r*(.86+o),-.12,-.08+o],[r*.76,-.68,o]],.15,.004,{seg:13,rad:8}));return t}function Mw(n,e){let t=[],i=(r,o,a={dark:.86})=>t.push(ue(r,o,a)),s=(r,o,a,c,l=1)=>{for(let u of[-1,1])i(Ke([[.02,0],[.13,.17],[.09,.26],[.001,.27]],{seg:10,rings:8}).scale(1,1,.42).rotateZ(-u*1.35).scale(l,l,l).rotateY(c).translate(r,o,a),e);i(Xe(.062*l,{detail:1}).translate(r,o,a),Sa(e,.35))};switch(n){case"hood":i(es(Ke([[.5,-.36],[.575,-.05],[.54,.27],[.32,.52],[.1,.72],[.001,.86]],{seg:26,bend:-.05}).rotateX(-.32).translate(0,.05,-.1),r=>{r.z>.2&&(r.z=.2+(r.z-.2)*.3)}),e);break;case"straw":i(Ke([[.001,.2],[.76,.17],[.78,.21],[.41,.28],[.36,.5],[.001,.54]],{seg:26,rings:18}).rotateX(-.2).translate(0,.14,-.05),"#f2cf74",{grain:1,dark:.85}),i(Ke([[.4,.27],[.43,.32],[.385,.39]],{seg:26,rings:6}).rotateX(-.2).translate(0,.14,-.05),e);break;case"headband":i(Ke([[.47,-.05],[.505,0],[.47,.06]],{seg:28,rings:8}).rotateX(-.3).translate(0,.21,-.03),e);for(let r of[-1,1])i(Qe([[0,.08,-.5],[r*.12,-.02,-.7],[r*.24,-.22,-.86]],.06,.004),e);break;case"leaf":for(let[r,o]of[[-.13,.75],[.13,-.75]])i(Ke([[.01,0],[.1,.12],[.07,.24],[.001,.36]],{seg:10,rings:8}).scale(1,1,.3).rotateZ(o).translate(r*.3,.5,0),"#8fd860");break;case"wizard":i(Ke([[.001,.2],[.74,.18],[.76,.22],[.42,.3],[.27,.62],[.1,1],[.001,1.2]],{seg:22,rings:16,bend:.3}).rotateX(-.2).translate(0,.12,-.05),e),i(Ke([[.41,.28],[.445,.34],[.37,.41]],{seg:24,rings:6}).rotateX(-.2).translate(.01,.125,-.05),"#ffd45e");break;case"ribbon":s(0,.4,-.42,0,1.25);for(let r of[-1,1])s(r*.4,.28,-.1,r*1.1,.8);break;case"beret":i(Xe(.5,{detail:3,sy:.36,sx:1.08}).rotateZ(-.2).translate(.07,.43,-.07),e),i(Qe([[.12,.58,-.07],[.15,.7,-.07]],.03,.03,{seg:4}),Au(e,.8));break;case"flower":for(let r=0;r<5;r++){let o=r/5*Math.PI*2;i(Xe(.07,{detail:1}).scale(1,1,.5).translate(Math.cos(o)*.085,Math.sin(o)*.085,0).rotateY(.75).translate(.34,.27,.26),"#fff3f6")}i(Xe(.055,{detail:1}).translate(.36,.27,.285),"#ffd45e");break;case"goggles":for(let r of[-1,1])i(Ke([[.001,0],[.13,0],[.145,.06],[.1,.09],[.001,.07]],{seg:18,rings:10}).rotateX(Math.PI/2-.55).rotateY(r*.33).translate(r*.165,.37,.4),"#ffd45e"),i(Xe(.095,{detail:2}).scale(1,.25,1).rotateX(Math.PI/2-.55).rotateY(r*.33).translate(r*.19,.405,.455),"#8fe0ff",Un);i(Ke([[.48,-.035],[.505,0],[.48,.04]],{seg:28,rings:6}).rotateX(-.42).translate(0,.21,-.02),"#5a3a2c");break;case"cat":for(let r of[-1,1])i(Ke([[.16,0],[.12,.15],[.001,.36]],{seg:12,rings:8}).scale(1,1,.5).rotateZ(-r*.34).translate(r*.27,.38,-.02),e),i(Ke([[.095,0],[.07,.1],[.001,.24]],{seg:10,rings:6}).scale(1,1,.4).rotateZ(-r*.34).translate(r*.27,.41,.045),"#ffc2b0");break;default:}return t}var sd=new Map;function Sw(n,e){let t=n.id+e;if(sd.has(t))return sd.get(t);let[i,s,r,o]=yw[e%12],a=n.players[e%12],c=n.skin[e*5%n.skin.length],l="#fff3dc",u=Lt([...[-1,1].flatMap(_=>[ue(Qe([[_*.13,.12,0],[_*.125,.3,0],[_*.11,.5,0]],.085,.1,{seg:6}),"#3a2d4a"),ue(ni(.19,.2,.31,{r:.42,taper:-.2}).translate(_*.14,0,.05),"#5c3a2e",{dark:.8}),ue(Ke([[.1,0],[.13,.04],[.1,.08]],{seg:12,rings:6}).translate(_*.135,.18,0),l)]),ue(Ke([[.001,.4],[.3,.38],[.375,.36],[.385,.4],[.3,.55],[.205,.7],[.225,.84],[.17,.99],[.001,1]],{seg:28,rings:14,lobes:7,lobeAmp:.045}),a,{dark:.9}),ue(Ke([[.33,.33],[.4,.35],[.395,.41],[.33,.42]],{seg:28,rings:8,lobes:7,lobeAmp:.045}),l),ue(Ke([[.19,.655],[.232,.665],[.232,.725],[.19,.735]],{seg:22,rings:8}),"#5c3a2e"),ue(ni(.1,.09,.05,{r:.25}).translate(0,.65,.225),"#ffd45e"),ue(ni(.05,.2,.03,{r:.4}).translate(0,.745,.205),l),ue(es(ni(1,.74,.05,{r:.45,seg:4,wobble:0}),_=>{let x=1-_.y/.74,A=Math.PI+_.x*(3.3+x*.35),b=.25+x*.27+Math.cos(_.x*22)*.025*x+_.z;_.set(Math.sin(A)*b,.27+_.y,Math.cos(A)*b*(1+x*.12))}),Au(a,.8),{dark:.9,top:Au(a,.92)}),ue(Ke([[.13,.9],[.27,.95],[.25,1.04],[.12,1.07]],{seg:20,rings:10}),Sa(a,.3)),ue(Xe(.062,{detail:2}).translate(0,.97,.265),"#ffd45e")]),h=es(Xe(.44,{detail:3}),_=>{if(_.y<.02){let x=Math.min(1,(.02-_.y)/.44);_.x*=1-.36*x*x,_.z*=1-.12*x*x,_.z>0&&(_.z+=.035*x)}_.z*=.95}),f=Lt([ue(h,c,id),...[-1,1].map(_=>ue(Xe(.085).scale(.5,1.1,.8).translate(_*.43,-.04,0),c,id)),...[-1,1].map(_=>ue(Xe(.075,{detail:2}).scale(1,.5,.2).rotateY(_*.6).translate(_*.245,-.165,.322),new Me(c).lerp(new Me("#ff5f5f"),.36),Un)),...bw(i,s),...Mw(o,a)]),d=Lt([ue(Qe([[0,0,0],[.1,-.13,.04],[.13,-.3,.12]],.085,.1,{seg:9,rad:9}),l),ue(Ke([[.09,0],[.12,.03],[.1,.08]],{seg:14,rings:6}).rotateX(.4).translate(.13,-.35,.11),a),ue(Xe(.078).translate(.132,-.375,.15),c,id)]),m=d.clone().scale(-1,1,1),v=m.index.array;for(let _=0;_<v.length;_+=3)[v[_],v[_+1]]=[v[_+1],v[_]];m.computeVertexNormals();let g={body:u,head:f,arm:d,armL:m,color:a,eyes:ww(r)};return sd.set(t,g),g}function ww(n){let e=[];for(let t of[-1,1]){let i=[ue(Xe(.1,{detail:2}).scale(.86,1.15,.2),"#ffffff",Un),ue(Xe(.083,{detail:2}).scale(.84,1.24,.2).translate(-t*.006,-.004,.009),Au(n,.42),Un),ue(Xe(.07,{detail:2}).scale(.8,1.02,.2).translate(-t*.006,-.022,.014),Sa(n,.45),{...Un,top:n}),ue(Xe(.032,{detail:1}).scale(.85,1.35,.2).translate(-t*.006,-.002,.026),"#1e1226",Un),ue(Xe(.027,{detail:1}).scale(1,1.1,.25).translate(.024,.048,.031),"#ffffff",Un),ue(Xe(.014,{detail:1}).scale(1,1,.25).translate(-.026,-.052,.03),"#ffffff",Un),ue(Qe([[-t*.082,.062,.012],[-t*.03,.112,.022],[t*.05,.106,.016],[t*.102,.045,-.012]],.011,.024,{seg:10,rad:6}),"#24142c",Un),ue(Qe([[-t*.075,.185,.015],[0,.208,.016],[t*.085,.178,-.012]],.012,.007,{seg:7,rad:5}),"#3a2230",Un)];for(let s of i)e.push(Qt(s,[t*.165,0,0],[.02,t*.4,0]))}return Lt(e)}var Eu;function Tw(){if(Eu)return Eu;let n="#5b5470";return Eu={shut:Lt([-1,1].flatMap(e=>[Qt(ue(Qe([[-.085,.01,0],[0,-.032,.014],[.085,.01,0]],.014,.014,{seg:9,rad:6}),"#24142c",Un),[e*.165,0,0],[0,e*.4,0]),Qt(ue(Qe([[-.07,.17,0],[0,.19,.012],[.07,.17,0]],.01,.01,{seg:6,rad:5}),"#3a2230",Un),[e*.165,0,0],[0,e*.4,0])])),mouth:ue(Xe(.05,{detail:2}).scale(1,.9,.3),"#a83a46",Un),wolfHead:Lt([-1,1].flatMap(e=>[ue(Ke([[.19,0],[.15,.22],[.001,.54]],{seg:12,rings:10}).scale(1,1,.45).rotateZ(-e*.3).translate(e*.29,.34,-.04),n),ue(Ke([[.11,0],[.085,.15],[.001,.37]],{seg:10,rings:8}).scale(1,1,.35).rotateZ(-e*.3).translate(e*.29,.38,.035),"#ffb0a0"),ue(Ke([[.022,0],[.001,.075]],{seg:6,rings:3}).rotateX(Math.PI).translate(e*.035,-.205,.41),"#ffffff",Un)])),tail:Lt([[0,.26],[.06,.2]].map(([e,t])=>ue(Qe([[0,.5,-.36],[.16+e,.42,-.72],[.42+e,.66,-.9],[.5,1.05-e,-.86]],t*.6,.004,{seg:14,rad:9}),n)))},Eu}function Fg(n,e,t,i=null){let s=Sw(n,t),r=Tw(),o=e(),a=new Gt,c=new Gt;a.add(c);let l=(b,T,M=!0)=>{let p=new gt(b,o);return p.castShadow=M,p.receiveShadow=M,i&&M&&p.add(new gt(b,i)),T.add(p),p};l(s.body,c);let u=new Gt;u.position.y=1.38,c.add(u),l(s.head,u);let h=l(s.eyes,u,!1),f=l(r.shut,u,!1);h.position.set(0,-.035,.385),f.position.set(0,-.06,.392);let d=l(r.mouth,u,!1);d.position.set(0,-.232,.392);let m=new Gt,v=new Gt;l(s.arm,m),l(s.armL,v),m.position.set(.2,.9,.04),v.position.set(-.2,.9,.04),c.add(m,v);let g={sleep:0,talk:0,pop:0,join:0,walk:0,raise:0,out:0,blink:1+t*.6},_={sleep:0,talk:0,pop:0,raise:0,out:0},x=null,A=null;return{root:a,color:s.color,state:g,goal:_,lookAt(b){A=b},setRole(b,T){if(x&&(x.forEach(p=>p.parent.remove(p)),x=null),c.visible=!0,!b)return;let M=n.buildRole?.(b);M?(c.visible=!1,a.add(M),x=[M]):T==="wolf"&&(x=[l(r.wolfHead,u),l(r.tail,c)])},update(b,T){for(let D in _)g[D]+=(_[D]-g[D])*Math.min(1,T*(D==="talk"?16:5));g.join=Math.min(1,g.join+T*1.7);let M=t*1.7,p=g.join,y=p<1?1+Math.sin(p*Math.PI*2.4)*.22*(1-p):1,w=Math.sin(b*(g.sleep>.5?1.25:2)+M)*(g.sleep>.5?.026:.014),S=Math.min(1,p*2.4)*y*(1+w+g.talk*.05*Math.sin(b*15));c.scale.set((2-S)*.5+.5*Math.min(1,p*3),Math.max(.001,S),(2-S)*.5+.5*Math.min(1,p*3));let R=g.walk>.01?Math.abs(Math.sin(b*9))*.1*g.walk:0;c.position.y=R+g.pop*Math.abs(Math.sin(b*5))*.05,c.rotation.z=Math.sin(b*9)*.07*g.walk+Math.sin(b*.9+M)*.02+g.out*1.45*(t%2?1:-1),c.rotation.x=g.walk*.1,c.position.y+=g.out*.3;let I=Math.sin(b*.5+M*2)*.22;if(A){let D=Math.atan2(A.x-a.position.x,A.z-a.position.z)-a.rotation.y;I=On.clamp(Math.atan2(Math.sin(D),Math.cos(D)),-1,1)}u.rotation.y+=(I*(1-g.sleep)-u.rotation.y)*Math.min(1,T*4),u.rotation.x=g.sleep*(.3+Math.sin(b*1.25+M)*.05)-g.talk*.1,u.rotation.z=g.sleep*.2*(t%2?1:-1)+Math.sin(b*.7+M)*.03,g.blink-=T,g.blink<-.13&&(g.blink=2+(t*7+Math.floor(b*10))%30/10);let k=g.sleep>.5||g.blink<0||g.out>.5;h.visible=!k,f.visible=k;let L=.24+g.talk*(.9+.7*Math.sin(b*21+M));d.scale.set(1-g.talk*.1,Math.max(.24,L),1),m.rotation.z=.15+Math.sin(b*1.6+M)*.05+g.raise*2.1+g.talk*.35,m.rotation.x=-g.raise*.5+Math.sin(b*9)*.5*g.walk-g.talk*.5*(.5+.5*Math.sin(b*5)),v.rotation.z=-.15-Math.sin(b*1.6+M+1)*.05,v.rotation.x=-Math.sin(b*9)*.5*g.walk,o.userData.uPop.value=g.pop},dispose(){o.dispose(),a.removeFromParent()}}}var{damp:to,clamp:Cu,lerp:Ew,smoothstep:Ru}=On,ft=(n,e,t)=>new U(n,e,t),Bg=["top","horizon","fog","sun","sky","ground","moon"];function zg({canvas:n,theme:e=ba,quality:t="auto",loop:i=!0}={}){let s=matchMedia("(pointer: coarse)").matches,r=t==="low"||t==="auto"&&s,o=new mu({canvas:n,antialias:!0,powerPreference:"high-performance"});o.shadowMap.enabled=!0,o.shadowMap.type=Zs,o.toneMapping=Js,o.toneMappingExposure=e.post.exposure;let a=new Lo;a.fog=new ko("#000",10,60);let c=new cn(46,1,.1,160),l=Su(e),u=e.material.outline>0?vg(e):null,{group:h,smoke:f}=Ig(e,l,{lite:r,ink:u});a.add(h);let d=kg(),m=Lg(l),v=Dg(e),g=Ng(f);a.add(d.mesh,m,v.group,g.mesh);let _=new qo("#fff","#888",1),x=new Jo("#fff",2);x.castShadow=!0,x.shadow.mapSize.setScalar(r?1024:2048),Object.assign(x.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:70}),x.shadow.bias=-6e-4,x.shadow.normalBias=.05,a.add(_,x,x.target);let A=Su(e),b=Lt([ue(Xe(.33,{detail:3,lump:.05,sy:1.12}),"#cfe0ff",{top:"#ffffff",dark:.8,glow:.12}),ue(Ke([[.2,0],[.42,.03],[.4,.1],[.2,.13]],{seg:20,rings:8}).translate(0,-.56,0),e.colors.stone[0],{grain:3})]),T=ue(Xe(.13,{detail:2}).scale(1,1,.3).translate(0,.02,.33),"#fff1b8",{glow:1}),M=[0,1,2].map(F=>{let Y=new Gt,z=new gt(b,A);return z.castShadow=!0,Y.add(z,new gt(T,A)),u&&Y.add(new gt(b,u)),Y.visible=!1,a.add(Y),{g:Y,up:0,i:F}}),p=null,y=null;if(!r&&e.post.bloom>0){let F=new zt(2,2,{type:jt,samples:4});p=new yu(o,F),y=new Qr(new Te(2,2),e.post.bloom,e.post.bloomRadius,e.post.bloomThreshold),p.addPass(new bu(a,c)),p.addPass(y),p.addPass(new Mu)}let w=new Map,S=[],R=null,I="home",k=1,L=1,D=1,G=Math.min(devicePixelRatio||1,r?1.5:2),O=r?11e5:34e5,Z=[3,3.6],V={pos:ft(0,7,12),look:ft(0,.6,0)},J={top:.13,bottom:.24},Q=!1,ie={yaw:0,pitch:0,on:!1},Ee={to:null,yaw:0},X={pos:ft(0,3,30),look:ft(0,3,0)},ae=null,fe=!1,me={},ge=F=>{let Y={...F,sunDir:ft(...F.sunDir).normalize()};for(let z of Bg)Y[z]=new Me(F[z]);return Y},Ue=ge(e.phases.dusk);Object.assign(me,ge(e.phases.dusk));function mt(){let F=Math.max(S.length,1),Y=k/L,z=1+Math.max(0,F-6)*.055;Z=Y<.8?[2.15*z,3.35*z]:[3.9*z,2.9*z];let xe=Math.max(0,S.indexOf(R)),oe=240,se=[0],Ce=Fe=>{let Be=Fe/oe*Math.PI*2;return[Math.sin(Be)*Z[0],Math.cos(Be)*Z[1]]};for(let Fe=1;Fe<=oe;Fe++){let[Be,Sn]=Ce(Fe-1),[wn,oi]=Ce(Fe);se.push(se[Fe-1]+Math.hypot(wn-Be,oi-Sn))}S.forEach((Fe,Be)=>{let wn=(Be-xe+F)%F/F*se[oe],oi=se.findIndex(Bi=>Bi>=wn),[Ln,Mi]=Ce(oi),Tn=w.get(Fe);Tn.seat.set(Ln,0,Mi),Fe===R&&I==="walk"||(Tn.goTo=Tn.seat)}),st()}let De=new cn;function st(){let F=k/L<.8;c.fov=F?44:36,De.fov=c.fov,De.aspect=k/L,De.near=.1,De.far=200,De.updateProjectionMatrix();let Y=F?.55:.47,z=[];for(let Ce of S){let Fe=w.get(Ce).seat;for(let Be of[-.6,.6])z.push(ft(Fe.x+Be,0,Fe.z),ft(Fe.x+Be,2.1,Fe.z))}z.length||z.push(ft(-2,0,0),ft(2,2,0));let xe=1-J.top*2,oe=-1+J.bottom*2,se=ft();for(let Ce=6;Ce<40;Ce+=.25){let Fe=.6;for(let Be=0;Be<5;Be++){De.position.set(0,Fe+Math.sin(Y)*Ce,Math.cos(Y)*Ce),De.lookAt(0,Fe,0),De.updateMatrixWorld();let Sn=9,wn=-9,oi=0;for(let Mi of z)se.copy(Mi).project(De),Sn=Math.min(Sn,se.y),wn=Math.max(wn,se.y),oi=Math.max(oi,Math.abs(se.x));let Ln=(Sn+wn)/2-(xe+oe)/2;if(Be===4&&oi<1-(J.side??.05)&&wn-Sn<=xe-oe){V={pos:De.position.clone(),look:ft(0,Fe,0)};return}Fe+=Ln*Ce*Math.tan(c.fov*Math.PI/360)}}}function pt(){let F=n.getBoundingClientRect(),Y=Math.max(1,Math.round(F.width||innerWidth)),z=Math.max(1,Math.round(F.height||innerHeight));Y===k&&z===L&&fe||(fe=!0,k=Y,L=z,D=Math.min(G,Math.sqrt(O/(k*L))),o.setPixelRatio(D),o.setSize(k,L,!1),p?.setPixelRatio(D),p?.setSize(k,L),c.aspect=k/L,mt())}function je(F){if(I==="home"){let Y=performance.now()/1e3,z=k/L<.8;F.pos.set(_i(25)+Math.sin(Y*.13)*.8,2.1+Math.sin(Y*.21)*.15,z?28.5:25.5),F.look.set(_i(15)*.6,z?3.9:4.1,8)}else if(I==="walk"){let Y=w.get(R)?.v.root.position??ft(),z=Ee.yaw+ie.yaw;F.pos.set(Y.x+Math.sin(z)*4.4,Y.y+2.5+ie.pitch*3,Y.z+Math.cos(z)*4.4),F.pos.y=Math.max(F.pos.y,gi(F.pos.x,F.pos.z)+.7),F.look.set(Y.x-Math.sin(z)*2.2,Y.y+1.55-ie.pitch,Y.z-Math.cos(z)*2.2)}else{let Y=ft().copy(V.pos).sub(V.look),z=new ea().setFromVector3(Y);z.theta+=ie.yaw,z.phi=Cu(z.phi-ie.pitch,.35,1.45),F.pos.copy(Y.setFromSpherical(z)).add(V.look),F.look.copy(V.look)}}function Bt(F){if(F===I)return;let Y=I;if(I=F,ie.yaw=ie.pitch=0,F==="ring"){Ee.to=null;let z=w.get(R);z&&(z.goTo=z.seat)}if(Y==="home"&&F==="ring"){let z={pos:ft(),look:ft()};je(z),ae={t:0,dur:3.6,pos:new Yi([X.pos.clone(),ft(_i(20),2,20),ft(_i(14.5),1.9,14.5),ft(_i(10)*.4,Math.max(2.6,z.pos.y*.6),11),z.pos],!1,"centripetal"),a:X.look.clone(),b:z.look}}else ae=null}function Rt(){if(I!=="ring")return;let F={pos:ft(),look:ft()};je(F);let Y=ft(0,2.4,5.5),z=Y.clone().addScaledVector(d.u.moonDir.value,20).setY(Y.y+20*d.u.moonDir.value.y-2.2);ae={t:0,dur:3.4,glance:!0,a:X.look.clone(),b:F.look,up:Y,far:z,from:X.pos.clone(),to:F.pos}}let fn={pos:ft(),look:ft()};function St(F){if(!ie.on&&I==="ring"&&(ie.yaw=to(ie.yaw,0,1.6,F),ie.pitch=to(ie.pitch,0,1.6,F)),ae?.glance){let Y=ae;Y.t+=F/Y.dur;let z=Ru(Y.t,0,.34)*(1-Ru(Y.t,.62,1)),xe=Y.t<.5;X.pos.lerpVectors(xe?Y.from:Y.to,Y.up,z),X.look.lerpVectors(xe?Y.a:Y.b,Y.far,z),Y.t>=1&&(ae=null)}else if(ae){ae.t+=F/ae.dur;let Y=Ru(Math.min(ae.t,1),0,1);ae.pos.getPoint(Y,X.pos),X.pos.y+=Math.abs(Math.sin(ae.t*15))*.05*(1-Y),X.look.lerpVectors(ae.a,ae.b,Ru(ae.t,.35,1)),ae.t>=1&&(ae=null)}else{je(fn);let Y=I==="walk"?5:2.6;for(let z of["x","y","z"])X.pos[z]=to(X.pos[z],fn.pos[z],ie.on?14:Y,F),X.look[z]=to(X.look[z],fn.look[z],Y*1.2,F)}c.position.copy(X.pos),c.lookAt(X.look),c.updateProjectionMatrix(),c.updateMatrixWorld()}let In=h.children.filter(F=>F.isMesh&&F.position.lengthSq()>60&&F.geometry.boundingSphere.radius>2.6&&F.geometry.boundingSphere.radius<9).map(F=>[F.position.x,F.position.z,2.7]);In.push([0,0,1.7],[7.6,7.9,1.2]);function qt(F,Y){for(let[z,xe]of w){let oe=xe.v.root.position,se=z===R&&Ee.to?Ee.to:xe.goTo,Ce=se.x-oe.x,Fe=se.z-oe.z,Be=Math.hypot(Ce,Fe),Sn=0;if(Be>.06){let Ln=Math.min(3.4*Y,Be);oe.x+=Ce/Be*Ln,oe.z+=Fe/Be*Ln,Sn=Math.min(1,Be*2);for(let[Mi,Tn,Bi]of In){let mr=Math.hypot(oe.x-Mi,oe.z-Tn);mr<Bi&&(oe.x=Mi+(oe.x-Mi)/mr*Bi+Fe/Be*Ln*.6,oe.z=Tn+(oe.z-Tn)/mr*Bi-Ce/Be*Ln*.6)}}oe.y=gi(oe.x,oe.z);let wn=Sn>.2?Math.atan2(Ce,Fe):Math.atan2(-oe.x,-oe.z),oi=Math.atan2(Math.sin(wn-xe.v.root.rotation.y),Math.cos(wn-xe.v.root.rotation.y));if(xe.v.root.rotation.y+=oi*Math.min(1,Y*7),xe.v.state.walk=to(xe.v.state.walk,Sn,8,Y),z===R&&I==="walk"&&Sn>.3&&!ie.on){let Ln=Math.atan2(-Ce,-Fe);Ee.yaw+=Math.atan2(Math.sin(Ln-Ee.yaw-ie.yaw),Math.cos(Ln-Ee.yaw-ie.yaw))*Math.min(1,Y*1.1)}xe.v.update(F,Y)}}let on=performance.now(),dn=0,an=1,H=0,kn=0,vt=!1,yt=0,ve=F=>vt?1/12:r?ie.on||ae||F-yt<600?1/60:1/30:1/60;function Dt(F){dn=requestAnimationFrame(Dt),!(F-on<ve(F)*1e3-4)&&Ve(F)}let He=new Set;function Ve(F=performance.now(),Y,z=!0){let xe=(F-on)/1e3,oe=Y??Cu(xe,.001,1);on=F;let se=Ve.t=(Ve.t??0)+oe;pt(),Y===void 0&&xe<.5&&(an=Ew(an,xe/ve(F),.04),an>1.5&&se-H>2.5&&(H=se,an=1,D>.85?(G=Math.max(.8,D*.82),fe=!1,pt()):o.shadowMap.enabled=!1)),o.shadowMap.autoUpdate=!r,r&&(o.shadowMap.needsUpdate=kn++%3===0||Y!==void 0);let Ce=1-Math.exp(-oe*1.7);for(let Be in Ue)Bg.includes(Be)?me[Be].lerp(Ue[Be],Ce):Be==="sunDir"?me.sunDir.lerp(Ue.sunDir,Ce).normalize():me[Be]+=(Ue[Be]-me[Be])*Ce;d.u.top.value.copy(me.top),d.u.horizon.value.copy(me.horizon),d.u.moonColor.value.copy(me.moon),d.u.stars.value=me.stars,d.u.eclipse.value=me.eclipse,d.u.day.value=1-me.stars,d.u.uTime.value=se,d.mesh.position.copy(c.position),a.fog.color.copy(me.fog),a.fog.near=me.fogNear+(I==="home"?12:0),a.fog.far=me.fogFar+(I==="home"?14:0),_.color.copy(me.sky),_.groundColor.copy(me.ground),_.intensity=me.ambient,x.color.copy(me.sun),x.intensity=me.sunPower;let Fe=I==="home"?ft(0,0,12):I==="walk"?w.get(R)?.v.root.position??ft():ft();x.target.position.copy(Fe),x.position.copy(me.sunDir).multiplyScalar(34).add(Fe),Qi.uTime.value=se,Qi.uGlow.value=me.glow,Qi.uFlat.value=.72+.28*(1-me.stars),Qi.uRimColor.value.copy(me.sky).lerp(me.sun,.45),g.u.uTime.value=se,g.u.c.value.copy(me.horizon).lerp(me.sky,.4),g.u.px.value=L*D/900,v.update(se,me,L*D/900,p?.45:1),m.rotation.y=se*.006;for(let Be of M)Be.up=to(Be.up,Q?1:0,3.2,oe),Be.g.visible=Be.up>.02,Be.g.position.set((Be.i-1)*1.02,-.8+Be.up*2.3+Math.sin(se*1.6+Be.i*1.3)*.05*Be.up,1.35),Be.g.rotation.y=Math.sin(se*.8+Be.i)*.22;qt(se,oe),St(oe),z&&(p?p.render():o.render(a,c));for(let Be of He)Be(se)}let P=ft(),E=ft();function W(F,Y){if(P.copy(F).applyMatrix4(c.matrixWorldInverse),P.z>-.3)return null;let z=L/(2*Math.tan(c.fov*Math.PI/360)*-P.z);P.applyMatrix4(c.projectionMatrix);let xe=(P.x*.5+.5)*k,oe=(-P.y*.5+.5)*L;return xe<-20||xe>k+20||oe<-20||oe>L+20?null:{x:xe,y:oe,r:Y*z}}let ce=F=>F.startsWith("p:")?F.slice(2):F;function ne(F){if(!F||I==="home")return null;if(F==="peace")return W(E.set(0,1,0),.75);if(F.startsWith("c:")){let z=M[+F.slice(2)];return z&&z.up>.4?W(z.g.position,.5):null}let Y=w.get(ce(F));return Y?W(E.copy(Y.v.root.position).setY(Y.v.root.position.y+1.08),.8):null}function _e(F){if(F.startsWith("c:")){let z=M[+F.slice(2)];return z.up>.4?W(E.copy(z.g.position).setY(z.g.position.y+.42),.5):null}let Y=w.get(ce(F));return Y&&I!=="home"?W(E.copy(Y.v.root.position).setY(Y.v.root.position.y+(Y.v.goal.out?.9:1.98)),.5):null}function ye(F,Y){let z=null,xe=1.35,oe=[...S.map(se=>"p:"+se),...Q?["c:0","c:1","c:2"]:[],"peace"];for(let se of oe){let Ce=ne(se);if(!Ce)continue;let Fe=Math.hypot(Ce.x-F,(Ce.y-Y)*.75)/Math.max(Ce.r,24);Fe<xe&&(xe=Fe,z=se)}return z}let ee=new Qo;function te(F,Y){ee.setFromCamera(new Te(F/k*2-1,-(Y/L)*2+1),c);let z=ee.ray;if(z.direction.y>-.03)return null;let xe=ft();for(let oe=0;oe<60;oe+=.25)if(z.at(oe,xe),xe.y<=gi(xe.x,xe.z))return xe;return null}let de=null,Pe=!1,N=null,K=F=>{let Y=n.getBoundingClientRect();return[F.clientX-Y.left,F.clientY-Y.top]},le=F=>{yt=performance.now(),de={x:F.clientX,y:F.clientY,yaw:ie.yaw,pitch:ie.pitch,moved:!1,id:F.pointerId},n.setPointerCapture?.(F.pointerId)},pe=F=>{if(!de||F.pointerId!==de.id)return;let Y=F.clientX-de.x,z=F.clientY-de.y;if(Math.hypot(Y,z)>9&&(de.moved=ie.on=!0),!de.moved||I==="home")return;let xe=I==="walk"?1/0:.9;ie.yaw=Cu(de.yaw-Y*.0055,-xe,xe),ie.pitch=Cu(de.pitch+z*.003,I==="walk"?-.4:-.22,.5)},be=F=>{if(!de)return;let Y=!de.moved&&F.type==="pointerup";if(de=null,ie.on=!1,!Y)return;let[z,xe]=K(F),oe=ye(z,xe);if(!N?.(oe,z,xe)&&Pe&&w.has(R)){let se=te(z,xe);if(!se)return;let Ce=Math.hypot(se.x,se.z);Ce>27&&se.multiplyScalar(27/Ce),I!=="walk"&&(Bt("walk"),Ee.yaw=0),Ee.to=se}};return n.addEventListener("pointerdown",le),n.addEventListener("pointermove",pe),n.addEventListener("pointerup",be),n.addEventListener("pointercancel",be),pt(),i&&(dn=requestAnimationFrame(Dt)),{frame:Ve,anchorOf:ne,headOf:_e,targetAt:ye,setShot:Bt,glance:Rt,renderer:o,get shot(){return I},get flying(){return!!ae},onFrame(F){return He.add(F),()=>He.delete(F)},onTap(F){N=F},setInset(F){(F.top!==J.top||F.bottom!==J.bottom||F.side!==J.side)&&(J=F,st())},setWalkable(F){Pe=F,!F&&I==="walk"&&Bt("ring")},setSky(F,Y){Ue=ge(e.phases[F]??e.phases.dusk),Y&&Object.assign(me,ge(e.phases[F]))},setStones(F){Q=F},setCalm(F){vt=F},setPlayers(F,Y){let z=F.map(oe=>oe.id);if(R===Y&&z.join()===S.join())return;R=Y;for(let[oe,se]of w)z.includes(oe)||(se.v.dispose(),w.delete(oe));S=z;let xe=new Set([...w.values()].map(oe=>oe.n));for(let oe of z){if(w.has(oe))continue;let se=0;for(;xe.has(se);)se++;xe.add(se);let Ce=Fg(e,()=>Su(e),se,u),Fe={v:Ce,n:se,seat:ft(),goTo:ft(),fresh:!0};w.set(oe,Fe),a.add(Ce.root)}mt();for(let oe of w.values())oe.fresh&&(oe.fresh=!1,oe.v.root.position.copy(oe.seat).multiplyScalar(1.12),oe.v.root.rotation.y=Math.atan2(-oe.seat.x,-oe.seat.z))},colorOf:F=>w.get(ce(F))?.v.color,seatNo:F=>w.get(ce(F))?.n??0,setPerson(F,Y){let z=w.get(ce(F));z&&Object.assign(z.v.goal,Y)},lookAt(F,Y){let z=w.get(ce(F));z&&z.v.lookAt(Y?w.get(ce(Y))?.v.root.position??null:null)},setRole(F,Y,z){w.get(ce(F))?.v.setRole(Y,z)},destroy(){cancelAnimationFrame(dn);for(let[F,Y]of[["pointerdown",le],["pointermove",pe],["pointerup",be],["pointercancel",be]])n.removeEventListener(F,Y);o.dispose()}}}var sn='fill="var(--ev-cut)"',qe='fill="currentColor"',Ht=(n=4,e="currentColor")=>`fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`,ts=(n=3)=>Ht(n,"var(--ev-cut)"),Hg=`<path ${qe} d="M8 4 18 13Q24 11 30 13L40 4 43 22 36 32 28 42Q24 46 20 42L12 32 5 22Z"/>
  <path ${sn} d="M12 21 21 25 16 28ZM36 21 27 25 32 28ZM20.500 36h7L24 40.500Z"/>`,Aw=`<path ${qe} d="M30 5A20 20 0 1 0 43 32 16 16 0 0 1 30 5Z"/>`,Vg=`<circle ${qe} cx="24" cy="14" r="10"/><path ${qe} d="M5 45Q6 26 24 26T43 45Z"/>`,Gg=`<rect ${qe} x="16" y="3" width="16" height="26" rx="8"/><path ${Ht()} d="M9 22a15 15 0 0 0 30 0M24 38v7M16 45h16"/>`,Cw=`<path ${qe} d="M10 6h28a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H24l-11 10v-10h-3a7 7 0 0 1-7-7V13a7 7 0 0 1 7-7Z"/>`,Wg={werewolf:Hg,hushwolf:`<path ${qe} d="M7 2 17 10H31L41 2 45 17V29a7 7 0 0 1-7 7H25L14 46V36H10a7 7 0 0 1-7-7V17Z"/>
    <path ${ts(4.5)} d="M17 17 31 30M31 17 17 30"/>`,minion:`<path ${qe} d="M24 2C12 2 10 13 10 21L3 46H45L38 21C38 13 36 2 24 2Z"/>
    <path ${sn} d="M24 8c-6 0-8 5-8 11 0 5 4 8 8 8s8-3 8-8c0-6-2-11-8-11Z"/>
    <g transform="translate(16.500 11.500) scale(.31)">${Hg}</g>`,seer:`<path ${qe} d="M2 24Q24 0 46 24 24 48 2 24Z"/><circle ${sn} cx="24" cy="24" r="10"/>
    <circle ${qe} cx="24" cy="24" r="6"/><circle ${sn} cx="27" cy="21" r="2"/>`,thief:`<path ${qe} d="M2 10Q13 5 24 10 35 5 46 10 46 27 35 27 28 27 24 20 20 27 13 27 2 27 2 10Z"/>
    <path ${sn} d="M8 14.500Q14 11.500 19 17 13 21.500 8 14.500ZM40 14.500Q34 11.500 29 17 35 21.500 40 14.500Z"/>
    <path ${Ht(3.6)} d="M10 38H37M31 32l6 6-6 6"/>`,trickster:`<rect ${qe} x="2" y="13" width="16" height="23" rx="3"/><rect ${qe} x="30" y="13" width="16" height="23" rx="3"/>
    <path ${Ht(3.4)} d="M12 7Q24 0 35 6M36 1v6h-6M36 42Q24 49 13 43M12 48v-6h6"/>`,drunk:`<path ${qe} d="M6 14H34V41a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5Z"/><path ${Ht(4)} d="M35 21h4a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4"/>
    <circle ${qe} cx="11" cy="11" r="7"/><circle ${qe} cx="21" cy="8" r="7"/><circle ${qe} cx="30" cy="11" r="6"/>
    <path ${ts(3.4)} d="M15 25a5 5 0 1 1 7 4.500q-2 1-2 3"/><circle ${sn} cx="20" cy="38.500" r="2.200"/>`,insomniac:`<path ${qe} d="M31 2A13 13 0 1 0 44 18 10.500 10.500 0 0 1 31 2Z"/>
    <path ${qe} d="M2 34Q20 16 38 34 20 52 2 34Z" stroke="var(--ev-cut)" stroke-width="2.500"/><circle ${sn} cx="20" cy="34" r="6.500"/><circle ${qe} cx="20" cy="34" r="3.500"/>`,twins:`<circle ${qe} cx="14" cy="14" r="9"/><path ${qe} d="M1 45Q1 25 14 25T27 45Z"/>
    <g stroke="var(--ev-cut)" stroke-width="2.500"><circle ${qe} cx="34" cy="14" r="9"/><path ${qe} d="M21 45Q21 25 34 25T47 45Z"/></g>`,hunter:`<path ${Ht(4)} d="M15 5Q43 9 43 33"/><path ${Ht(2)} d="M15 5 43 33"/><path ${Ht(4)} d="M5 43 33 15"/>
    <path ${qe} d="M41 7 27 11 37 21ZM3 37l8 8 5-4-9-9Z"/>`,villager:`<path ${qe} d="M24 3 46 23H40V45H8V23H2Z"/><path ${sn} d="M19 45V33a5 5 0 0 1 10 0V45Z"/><circle ${sn} cx="24" cy="19" r="3.500"/>`,scapegoat:`<path ${qe} d="M18 5Q24 9 30 5L33 12Q39 12 44 7L47 15Q40 20 39 26 41 33 46 37L41 44Q34 40 30 41L24 47 18 41Q14 40 7 44L2 37Q7 33 9 26 8 20 1 15L4 7Q9 12 15 12Z"/>
    <path ${ts(3.6)} stroke-dasharray="4.500 6.500" d="M11 35Q20 34 26 25"/>
    <path fill="currentColor" stroke="var(--ev-cut)" stroke-width="2.600" stroke-linejoin="round" d="M22 30 38 7Q43 1 46 4T44 12Z"/><path ${ts(2)} d="M40.500 10.500l2-3"/>`,bellringer:`<path ${qe} d="M24 2a4 4 0 0 1 4 4C36 8 38 15 38 23c0 7 2 10 6 13H4c4-3 6-6 6-13C10 15 12 8 20 6a4 4 0 0 1 4-4Z"/>
    <path ${qe} d="M17 39h14a7 7 0 0 1-14 0Z"/>`,alchemist:`<path ${qe} d="M15 2H33V7H30V18L43 39Q46 46 38 46H10Q2 46 5 39L18 18V7H15Z"/>
    <path ${sn} d="M17 27h14l4 6H13Z"/><circle ${sn} cx="18" cy="39" r="2.800"/><circle ${sn} cx="30" cy="39" r="2.800"/>`,rooster:`<path ${qe} d="M15 12Q13 3 19 5 21 0 25 4 31 1 31 8 36 7 34 14Q37 18 37 21L46 26 36 29Q35 36 42 46H7Q14 34 12 22 12 16 15 12Z"/>
    <circle ${sn} cx="27" cy="19" r="3"/><path ${qe} d="M33 31q6 3 3 9-6-1-5-8Z"/>`,mayor:`<path ${qe} d="M12 5H36L34 30H46V37H2V30H14Z"/><path ${ts(3)} d="M14 26H34"/>
    <path ${sn} d="M24 8.500l2 4.300 4.700.5-3.500 3.200 1 4.700-4.200-2.400-4.200 2.400 1-4.700-3.500-3.200 4.700-.5Z"/>
    <path ${Ht(3.4)} d="M15 44h.1M24 44h.1M33 44h.1"/>`,calm:Aw,bright:`<circle ${qe} cx="24" cy="24" r="12"/><path ${Ht(4)} d="M24 3v3M24 42v3M3 24h3M42 24h3M9 9l2 2M37 37l2 2M39 9l-2 2M11 37l-2 2"/>`,mirror:`<path ${qe} d="M20 6a18 18 0 0 0 0 36ZM28 6a18 18 0 0 1 0 36Z"/><path ${ts(3)} d="M15 19l-5 5 5 5M33 19l5 5-5 5"/>`,swift:`<path ${qe} d="M34 6A19 19 0 1 0 45 30 15 15 0 0 1 34 6Z"/><path ${qe} stroke="var(--ev-cut)" stroke-width="2.500" d="M30 8 17 27h9l-4 16 17-22h-9l5-13Z"/>`,blood:`<path ${qe} d="M24 2Q41 22 41 31a17 17 0 0 1-34 0Q7 22 24 2Z"/><path ${sn} d="M29 19a11 11 0 1 0 6 15 9 9 0 0 1-6-15Z"/>`,twinfires:[12,36].map(n=>`<path ${qe} d="M${n} 6q11 12 10 22a10 10 0 0 1-20 0q0-7 5-10 2 4 3 4 4-7 2-16Z"/><path ${Ht(3.6)} d="M${n-8} 44h16"/>`).join(""),tap:'<path fill="var(--ev-hand,#fff)" stroke="var(--ev-hand-edge,#1b1b2a)" stroke-width="2.500" stroke-linejoin="round" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/>',mic:Gg,micOff:`${Gg}<path ${ts(9)} d="M6 5 42 43"/><path ${Ht(4)} d="M6 5 42 43"/>`,chat:`${Cw}<path ${ts(3.6)} d="M14 20h.1M24 20h.1M34 20h.1"/>`,whisper:`<path ${qe} d="M3 9H45V39H3Z"/><path ${ts(3)} d="M4 11 24 27 44 11"/>`,peace:`<path ${qe} d="M2 30Q11 31 16 25 9 14 12 3 25 7 30 19 31 11 38 11 43 11 44 15L48 18 43 20Q43 34 31 38L24 38 16 46 15 37Q6 37 2 30Z"/><circle ${sn} cx="38.500" cy="16" r="1.800"/>`,lantern:`<path ${Ht(3.6)} d="M17 10a7 7 0 0 1 14 0"/><path ${qe} d="M13 10H35V15H13ZM11 40H37V46H11ZM12 17H36L38 38H10Z"/><path ${sn} d="M24 20q7 7 6 11a6 6 0 0 1-12 0q0-3 3-5 1 2 2 2 2-3 1-8Z"/>`,hold:`<circle ${Ht(3.6)} cx="24" cy="12" r="9"/><g transform="translate(5 7) scale(.86)"><path fill="currentColor" d="M17 24V7a4 4 0 0 1 8 0V19l1-1a4 4 0 0 1 7 2 4 4 0 0 1 6 3 3.500 3.500 0 0 1 5 3V34c0 8-6 12-13 12-6 0-9-2-12-6L8 30a4 4 0 0 1 6-5.500l3 3Z"/></g>`,sleep:`<path ${Ht(5)} d="M5 22h16L5 43h16M27 5h14L27 23h14"/>`,play:`<path ${qe} stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M13 8 38 24 13 40Z"/>`,eye:`<path ${qe} d="M2 24Q24 2 46 24 24 46 2 24Z"/><circle ${sn} cx="24" cy="24" r="8"/>`,person:Vg,invite:`<g transform="translate(-6 0)">${Vg}</g><path stroke="var(--ev-cut)" stroke-width="9" d="M39 3v20M29 13h20"/><path ${Ht(4.5)} d="M39 5v16M31 13h16"/>`,help:`<path ${Ht(6)} d="M14 15a10 10 0 1 1 15 9q-5 3-5 8"/><circle ${qe} cx="24" cy="42" r="4"/>`,replay:`<path ${Ht(5)} d="M9 24a15 15 0 1 0 6-12M16 3v10H6"/>`,close:`<path ${Ht(6)} d="M10 10 38 38M38 10 10 38"/>`,check:`<path ${Ht(7)} d="M7 25 19 37 41 11"/>`,star:`<path ${qe} d="M24 2l6.500 14.500L46 18 34.500 28.500 38 44 24 36 10 44l3.500-15.500L2 18l15.500-1.500Z"/>`,sun:`<circle ${qe} cx="24" cy="24" r="10"/><path ${Ht(4.5)} d="M24 3v4M24 41v4M3 24h4M41 24h4M9 9l3 3M36 36l3 3M39 9l-3 3M12 36l-3 3"/>`},tr=n=>Wg[n]||Wg.help;function $n(n,{size:e="1em",label:t=""}={}){let i=String(t).replace(/[&<>"]/g,r=>`&#${r.charCodeAt(0)};`),s=t?`role="img" aria-label="${i}"`:'aria-hidden="true"';return`<svg class="ev-icon" viewBox="0 0 48 48" width="${e}" height="${e}" ${s}>${tr(n)}</svg>`}var Rw="http://www.w3.org/2000/svg",wa=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ze=(n,e,t)=>{let i=wa((n-e)/(t-e));return i*i*(3-2*i)},$t=(n,e,t,i=.18)=>Ze(n,e,e+i)*(1-Ze(n,t-i,t)),xi=(n,e,t)=>n+(e-n)*t,no=(n,e,t,i=26)=>{let s=e[0]-n[0],r=e[1]-n[1],o=Math.hypot(s,r)||1,a=Math.sin(Math.PI*t)*i;return[xi(n[0],e[0],t)-r/o*a,xi(n[1],e[1],t)+s/o*a]},Pw={wolf:"var(--ev-wolf)",village:"var(--ev-village)",scapegoat:"var(--ev-scapegoat)",accent:"var(--ev-accent)",person:"var(--ev-person)",ink:"var(--ev-ink)"},Ss=n=>Pw[n]||n;function Pu(n){let e=new Map,t=(s,r,o="")=>{let a=e.get(s);return a||(a=document.createElementNS(Rw,"g"),n.append(a),e.set(s,a)),a._sig!==o&&(a.innerHTML=r(),a._sig=o),a},i=(s,r,o,a=1,c=1,l=0,u=1)=>(s.setAttribute("transform",`translate(${r.toFixed(2)} ${o.toFixed(2)}) rotate(${l.toFixed(2)}) scale(${(a*u).toFixed(4)} ${a.toFixed(4)})`),s.setAttribute("opacity",wa(c).toFixed(3)),s.style.display=c<=.001?"none":"",s);return{nodes:e,person(s,r,o,{c:a="person",s:c=1,o:l=1,fall:u=0,eyes:h="open"}={}){let f=h==="closed"?'<path d="M-7-16q2.500 2.500 5 0M2-16q2.500 2.500 5 0" fill="none" stroke="var(--ev-cut)" stroke-width="2" stroke-linecap="round"/>':'<circle cx="-4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/><circle cx="4.500" cy="-16" r="2.200" fill="var(--ev-cut)"/>';return i(t(s,()=>`<g fill="${Ss(a)}"><path d="M-22 20Q-22-5 0-5T22 20Z"/><circle cy="-16" r="13"/></g>${f}`,a+h),r,o+u*10,c,l*(1-u*.55),u*82)},card(s,r,o,{face:a="villager",c="village",flip:l=0,s:u=1,o:h=1,rot:f=0,glow:d=0}={}){let m=l>.5,g=i(t(s,()=>`<rect x="-14" y="-19" width="28" height="38" rx="5" fill="${m?Ss(c):"var(--ev-surface)"}" stroke="var(--ev-ink)" stroke-width="2"/>`+(m?`<g transform="translate(-10 -10) scale(.4167)" style="color:var(--ev-bg);--ev-cut:${Ss(c)}">${tr(a)}</g>`:`<g transform="translate(-7 -7) scale(.29)" style="color:var(--ev-ink);--ev-cut:var(--ev-surface)" opacity=".7">${tr("calm")}</g>`)+'<rect class="g" x="-18" y="-23" width="36" height="46" rx="8" fill="none" stroke="var(--ev-accent)" stroke-width="3"/>',`${m}${a}${c}`),r,o,u,h,f,Math.max(.04,Math.abs(Math.cos(Math.PI*l))));return g.querySelector(".g").setAttribute("opacity",d.toFixed(3)),g},icon(s,r,o,a,{size:c=24,c:l="ink",o:u=1,rot:h=0,under:f="var(--ev-bg)"}={}){return i(t(s,()=>`<g transform="translate(-24 -24)" style="color:${Ss(l)};--ev-cut:${f}">${tr(r)}</g>`,r+l),o,a,c/48,u,h)},hand(s,r,{o=1,press:a=0}={}){let c=i(t("hand",()=>`<g transform="scale(.72) translate(-21 -4)">${tr("tap")}</g>`),s+5*(1-a),r+9*(1-a),1-a*.1,o);return n.append(c),c},ring(s,r,o,{r:a=28,k:c=1,o:l=1,c:u="accent",w:h=4}={}){let f=2*Math.PI*a;return i(t(s,()=>`<circle r="${a}" fill="none" stroke="${Ss(u)}" stroke-width="${h}" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f}"/>`,`${a}${u}`),r,o,1,c<=.001?0:l).firstElementChild.setAttribute("stroke-dashoffset",(f*(1-c)).toFixed(2))},link(s,r,o,{k:a=1,o:c=1,c:l="accent",w:u=4,head:h=!1,dash:f=""}={}){let d=t(s,()=>`<line stroke="${Ss(l)}" stroke-width="${u}" stroke-linecap="round" stroke-dasharray="${f}"/>${h?`<path d="M0 0-13-8V8Z" fill="${Ss(l)}"/>`:""}`,l+h+f),m=xi(r[0],o[0],a),v=xi(r[1],o[1],a),g=d.firstElementChild;g.setAttribute("x1",r[0]),g.setAttribute("y1",r[1]),g.setAttribute("x2",m),g.setAttribute("y2",v),h&&d.lastElementChild.setAttribute("transform",`translate(${m} ${v}) rotate(${Math.atan2(o[1]-r[1],o[0]-r[0])*180/Math.PI}) translate(7 0)`),d.setAttribute("opacity",a<=.01?0:wa(c).toFixed(3))},text(s,r,o,a,{size:c=26,c:l="ink",o:u=1,s:h=1}={}){return i(t(s,()=>`<text text-anchor="middle" dominant-baseline="central" font-family="var(--ev-font)" font-weight="800" font-size="${c}" fill="${Ss(l)}">${r}</text>`,r+l),o,a,h,u)}}}var Iu={village:{name:"\u6751\u6C11"},wolf:{name:"\u72FC\u4EBA"},scapegoat:{name:"\u76AE\u5320"}},ut={werewolf:{name:"\u72FC\u4EBA",team:"wolf",line:"\u8A8D\u51FA\u540C\u4F34\uFF0C\u5225\u88AB\u6293\u5230"},hushwolf:{name:"\u5664\u8072\u72FC",team:"wolf",line:"\u8B93\u4E00\u500B\u4EBA\u9589\u5634"},minion:{name:"\u722A\u7259",team:"wolf",line:"\u66FF\u72FC\u4EBA\u64CB\u4E0B\u61F7\u7591"},seer:{name:"\u9810\u8A00\u5BB6",team:"village",line:"\u770B\u7A7F\u4E00\u500B\u4EBA"},thief:{name:"\u5F37\u76DC",team:"village",line:"\u5077\u8D70\u4E00\u500B\u8EAB\u5206"},trickster:{name:"\u6417\u86CB\u9B3C",team:"village",line:"\u5C0D\u8ABF\u5169\u500B\u4EBA\u7684\u8EAB\u5206"},drunk:{name:"\u9152\u9B3C",team:"village",line:"\u63DB\u5230\u4E00\u500B\u672A\u77E5\u8EAB\u5206"},insomniac:{name:"\u5931\u7720\u8005",team:"village",line:"\u5929\u4EAE\u524D\u78BA\u8A8D\u81EA\u5DF1"},twins:{name:"\u5B88\u591C\u4EBA",team:"village",line:"\u8A8D\u51FA\u53E6\u4E00\u4F4D\u5B88\u591C\u4EBA"},hunter:{name:"\u7375\u4EBA",team:"village",line:"\u51FA\u5C40\u6642\u5E36\u8D70\u4E00\u4EBA"},villager:{name:"\u6751\u6C11",team:"village",line:"\u627E\u51FA\u72FC\u4EBA"},scapegoat:{name:"\u76AE\u5320",team:"scapegoat",line:"\u9A19\u5927\u5BB6\u628A\u4F60\u6295\u51FA\u53BB"},bellringer:{name:"\u807D\u9418\u4EBA",team:"village",line:"\u807D\u51FA\u5E7E\u500B\u8EAB\u5206\u88AB\u63DB\u904E"},alchemist:{name:"\u7149\u91D1\u5E2B",team:"village",line:"\u9A57\u5169\u4EBA\u662F\u5426\u540C\u9663\u71DF"},rooster:{name:"\u5831\u66C9\u96DE",team:"village",line:"\u5929\u4EAE\u6642\u63ED\u958B\u4E00\u5F35\u5E95\u724C"},mayor:{name:"\u93AE\u9577",team:"village",line:"\u4F60\u7684\u7968\u7B97\u5169\u7968"}},nr=Object.keys(ut),rd=6,od=Object.fromEntries(nr.map(n=>[n,ut[n].name])),ad=n=>od[n];function ku(n){let e={};for(let t of nr){let i=typeof n?.[t]=="string"?[...n[t].trim()].slice(0,rd).join(""):"";i&&i!==od[t]&&(e[t]=i)}return e}function cd(n){let e=ku(n);for(let t of nr)ut[t].name=e[t]??od[t]}var Xn=[48,46],ud=[192,46],$g=[120,130],ir=[48,88],Ta=[192,88],vi=[166,140],ld=[[88,66],[120,66],[152,66]],Fn=(n,{a:e={},b:t={},me:i={},camp:s="village"}={})=>{n.person("a",...Xn,e),n.person("b",...ud,t),n.person("me",...$g,{c:s,s:1.25,...i})},ns=(n,e,t,i)=>{let s=$t(t,i-.5,i+.45);return s>0&&n.hand(e[0],e[1],{o:s,press:$t(t,i-.15,i+.2,.12)}),Ze(t,i,i+.15)},Lu=(n,e,t,i)=>[no(n,e,t,i),no(e,n,t,i)],hd=4,Iw={werewolf:{dur:3,poster:1.7,draw(n,e){let t=Ze(e,.5,1);Fn(n,{camp:"wolf",a:{c:t>.5?"wolf":"person"},b:{eyes:"closed"}}),n.link("l",[98,104],[66,68],{k:t,c:"wolf",dash:"1 9"}),n.icon("wa","werewolf",Xn[0],Xn[1]+46,{size:32,c:"wolf",o:t}),n.icon("wm","werewolf",vi[0],136,{size:32,c:"wolf"})}},hushwolf:{dur:3.4,poster:2.1,draw(n,e){Fn(n,{camp:"wolf"});let t=ns(n,Xn,e,.9);n.ring("r",...Xn,{r:34,o:$t(e,.9,1.5)}),n.icon("talk","chat",92,34,{size:34,o:1-t}),n.icon("hush","hushwolf",92,34,{size:38,c:"wolf",o:t}),n.icon("talkb","chat",148,34,{size:34}),n.ring("time",92,34,{r:26,k:1-Ze(e,1.4,3.3),c:"wolf",o:t,w:3})}},minion:{dur:3,poster:1.7,draw(n,e){let t=Ze(e,.5,1.1);Fn(n,{camp:"wolf",a:{c:t>.5?"wolf":"person",eyes:"closed"},b:{eyes:"closed"}}),n.link("l",[98,104],[66,68],{k:t,c:"accent",head:!0}),n.icon("wa","werewolf",Xn[0],Xn[1]+46,{size:32,c:"wolf",o:t}),n.icon("eye","eye",vi[0],130,{size:30,c:"accent"})}},seer:{dur:3.2,poster:2,draw(n,e){Fn(n),n.card("cb",...Ta);let t=Ze(e,1.05,1.5)*(1-Ze(e,2.7,3.1));n.card("ca",...ir,{face:"werewolf",c:"wolf",flip:t,s:1+.35*t,glow:$t(e,.9,2.8)}),n.link("l",[104,104],[70,92],{k:Ze(e,.95,1.2),o:$t(e,.95,2.8),dash:"1 9"}),n.icon("eye","seer",vi[0],130,{size:32,c:"accent"}),ns(n,ir,e,.9)}},thief:{dur:4,poster:1.5,draw(n,e){Fn(n),n.card("cb",...Ta);let t=Ze(e,1.1,1.9),[i,s]=Lu(ir,vi,t,24),r=Ze(e,2.2,2.6)*(1-Ze(e,3.6,3.9));n.card("cm",...s),n.card("ca",...i,{face:"werewolf",c:"wolf",flip:r,s:1+.3*r,glow:$t(e,.9,3.7)}),ns(n,ir,e,.9)}},trickster:{dur:3.6,poster:2.05,draw(n,e){Fn(n);let t=Ze(e,1.7,2.5),[i,s]=Lu(ir,Ta,t,12);n.card("ca",...i,{glow:$t(e,.7,2.9)}),n.card("cb",...s,{glow:$t(e,1.4,2.9)}),n.icon("sw","trickster",vi[0]+4,134,{size:32,c:"accent"}),ns(n,ir,e,.7),ns(n,Ta,e,1.4)}},drunk:{dur:3.6,poster:2.4,draw(n,e){n.person("me",...$g,{c:"village",s:1.25,eyes:e>2?"closed":"open"});let t=[[80,52],[120,52],[160,52]],i=Ze(e,1.1,1.9),[s,r]=Lu(t[1],vi,i,24);n.card("p0",...t[0]),n.card("p2",...t[2]),n.card("cm",...r),n.card("p1",...s,{glow:$t(e,.9,3.3)}),n.text("q","?",vi[0]+32,vi[1]-6,{size:36,c:"accent",o:$t(e,2,3.5)}),ns(n,t[1],e,.9)}},insomniac:{dur:3.6,poster:2.4,draw(n,e){let t=Ze(e,.2,1.6);n.icon("moon","calm",40+80*t,66-40*Math.sin(t*1.6),{size:30,o:1-Ze(e,1.4,1.7)}),n.icon("sun","sun",120,30,{size:38,c:"accent",o:Ze(e,1.5,1.8)}),n.person("me",92,120,{c:"village",s:1.4});let i=Ze(e,1.9,2.3)*(1-Ze(e,3.2,3.5));n.card("cm",152,122,{face:"insomniac",flip:i,s:1.35,glow:i}),n.link("l",[112,104],[128,110],{k:i,dash:"1 8"})}},twins:{dur:3,poster:1.7,draw(n,e){let t=Ze(e,.5,1);Fn(n,{b:{eyes:"closed"},a:{c:t>.5?"village":"person"}}),n.link("l",[98,104],[66,68],{k:t,dash:"1 9"}),n.icon("wa","twins",Xn[0],Xn[1]+46,{size:32,c:"accent",o:t}),n.icon("wm","twins",vi[0],136,{size:32,c:"accent"})}},hunter:{dur:3.6,poster:1.75,draw(n,e){let t=Ze(e,1,1.4),i=Ze(e,2.1,2.5);Fn(n,{a:{fall:i},me:{fall:t}}),n.link("v",[174,70],[142,104],{k:Ze(e,.3,.8),o:$t(e,.3,1.3),c:"ink",head:!0});let s=Ze(e,1.5,2.1);n.link("aim",[100,100],[66,66],{k:1,o:$t(e,1.2,2.2),c:"accent",dash:"1 8"}),n.icon("arrow","hunter",100-40*s,100-42*s,{size:34,c:"accent",o:$t(e,1.2,2.3),rot:-90})}},villager:{dur:3.2,poster:1.9,draw(n,e){Fn(n);let t=ns(n,Xn,e,.9);n.ring("r",...Xn,{r:34,k:Ze(e,.9,1.4),o:$t(e,.9,3)}),n.icon("w","werewolf",94,34,{size:34,c:"wolf",o:t}),n.text("q","?",120,34,{size:30,c:"accent",o:t})}},scapegoat:{dur:3.4,poster:2.3,draw(n,e){let t=Ze(e,1.1,1.5),i=Ze(e,.4,.9),s=$t(e,.4,1.5);Fn(n,{camp:"scapegoat",me:{fall:t}}),n.link("v1",[66,68],[98,104],{k:i,o:s,c:"ink",head:!0}),n.link("v2",[174,68],[142,104],{k:i,o:s,c:"ink",head:!0});let r=Ze(e,1.6,1.9);n.icon("star","star",120,78-6*r,{size:46*(.5+r/2),c:"accent",o:r})}},bellringer:{dur:3.8,poster:2.7,draw(n,e){let t=Ze(e,.4,1.2),[i,s]=Lu(ir,Ta,t,12),r=Ze(e,1.7,2);Fn(n,{me:{eyes:e<1.4?"closed":"open"}}),n.card("ca",...i,{glow:r}),n.card("cb",...s,{glow:r}),n.icon("bell","bellringer",120,34,{size:36,c:"accent",rot:$t(e,1.3,2.6)*Math.sin(e*16)*18}),n.text("n","2",168,134,{size:40,c:"accent",o:r})}},alchemist:{dur:5,poster:1.95,draw(n,e){let t=e>=2.5,i=e%2.5,s=Ze(i,1.45,1.7)*(1-Ze(i,2.3,2.5));Fn(n),n.ring("ra",...Xn,{r:34,o:$t(i,.6,2.4)}),n.ring("rb",...ud,{r:34,o:$t(i,1.2,2.4)}),n.link("l",[84,46],[156,46],{k:Ze(i,1.2,1.5),o:$t(i,1.2,2.4),dash:"1 9"}),n.icon("fl","alchemist",vi[0]+4,132,{size:36,c:t?"wolf":"village"}),n.icon("ok","check",120,78,{size:30,c:"village",o:t?0:s}),n.icon("no","close",120,78,{size:28,c:"wolf",o:t?s:0}),ns(n,Xn,i,.6),ns(n,ud,i,1.2)}},rooster:{dur:3.4,poster:2,draw(n,e){let t=Ze(e,.3,.9),i=Ze(e,1.1,1.5)*(1-Ze(e,3,3.3));Fn(n,{a:{eyes:t>.5?"open":"closed"},b:{eyes:t>.5?"open":"closed"}}),n.icon("sun","sun",120,34-14*t,{size:28,c:"accent",o:t}),n.card("p0",...ld[0]),n.card("p2",...ld[2]),n.card("p1",...ld[1],{face:"werewolf",c:"wolf",flip:i,s:1+.3*i,glow:i}),n.icon("ro","rooster",vi[0]+4,130,{size:36,c:"accent"})}},mayor:{dur:3.2,poster:1.9,draw(n,e){Fn(n),n.link("b",[160,46],[86,46],{k:Ze(e,.4,.8),c:"ink",head:!0}),n.link("m1",[92,112],[56,74],{k:Ze(e,1,1.4),head:!0}),n.link("m2",[106,98],[72,62],{k:Ze(e,1.15,1.55),head:!0}),n.icon("hat","mayor",120,92,{size:34,c:"accent"}),n.text("n","\xD72",176,132,{size:32,c:"accent",o:wa(Ze(e,1.3,1.6))})}}},kw=()=>globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Ea(n,{autoplay:e=!0,discreet:t=!0,caption:i=!0}={}){let s=Iw[n],r=ut[n];if(!s)throw new Error(`\u6C92\u6709\u9019\u500B\u89D2\u8272\u7684\u52D5\u756B\uFF1A${n}`);let o=document.createElement("div");o.className="ev-role";let a=document.createElement("div");o.append(a),i&&o.insertAdjacentHTML("beforeend",`<p aria-hidden="true"><b>${r.name}</b><span>${r.line}</span></p>`),a.className=t?"ev-demo discreet":"ev-demo",a.setAttribute("role","img"),a.setAttribute("aria-label",`${r.name}\uFF0C${Iu[r.team].name}\u9663\u71DF\uFF1A${r.line}`),a.innerHTML='<svg viewBox="0 0 240 180" aria-hidden="true"></svg>';let c=Pu(a.firstElementChild),l=0,u=0,h=0,f=s.dur/hd,d=x=>{h=x,s.draw(c,x*f)},m=x=>{d((h+Math.min(.1,(x-u)/1e3))%hd),u=x,l=requestAnimationFrame(m)},v=()=>{cancelAnimationFrame(l),l=0},g=()=>{!l&&!kw()&&(u=performance.now(),l=requestAnimationFrame(m))},_=e&&globalThis.IntersectionObserver?new IntersectionObserver(([x])=>x.isIntersecting?g():v()):null;return _?.observe(a),d(s.poster/f),{el:o,play:g,pause:v,seek:d,destroy(){v(),_?.disconnect(),o.remove()}}}var Cn={calm:{name:"\u5E73\u975C\u6708",line:"\u4ECA\u665A\u6C92\u6709\u7570\u8C61",minPlayers:3},bright:{name:"\u660E\u6708",line:"\u516C\u958B\u4E00\u5F35\u5E95\u724C",minPlayers:3},mirror:{name:"\u93E1\u6708",line:"\u96A8\u6A5F\u5169\u4EBA\u8EAB\u5206\u5C0D\u8ABF",minPlayers:4},swift:{name:"\u6025\u6708",line:"\u8A0E\u8AD6\u6642\u9593\u8B8A\u77ED",minPlayers:3},blood:{name:"\u8840\u6708",line:"\u7B2C\u4E8C\u9AD8\u7968\u4E5F\u51FA\u5C40",minPlayers:7},twinfires:{name:"\u96D9\u71DF\u706B",line:"\u5148\u5206\u5169\u7D44\u8A0E\u8AD6",minPlayers:8}};var Aa={tap:["\u9EDE\u4E00\u4E0B","\u9078\u9019\u500B\u4EBA"],hold:["\u6309\u4F4F","\u6309\u4F4F\u624D\u770B\uFF0C\u653E\u958B\u5C31\u84CB\u4F4F"],sleep:["\u8DF3\u904E","\u9019\u4E00\u8F2A\u4E0D\u9078\u4EBA"],peace:["\u4E0D\u6295\u4EBA","\u4ECA\u5929\u4E0D\u6295\u4EFB\u4F55\u4EBA"],lantern:["\u9001\u71C8","\u9001\u4E00\u76DE\u71C8\u7D66\u4F60\u76F8\u4FE1\u7684\u4EBA"],mic:["\u8AAA\u8A71","\u958B\u555F\u9EA5\u514B\u98A8"],micOff:["\u975C\u97F3","\u5225\u4EBA\u807D\u4E0D\u5230\u4F60"],chat:["\u6253\u5B57","\u50B3\u8A0A\u606F\u7D66\u5927\u5BB6"],whisper:["\u6084\u6084\u8A71","\u53EA\u50B3\u7D66\u4E00\u500B\u4EBA"],play:["\u958B\u59CB","\u958B\u59CB\u904A\u6232"],invite:["\u9080\u8ACB","\u627E\u670B\u53CB\u4E00\u8D77\u73A9"],help:["\u8AAA\u660E","\u770B\u6240\u6709\u5716\u793A\u7684\u610F\u601D"],replay:["\u518D\u73A9","\u518D\u73A9\u4E00\u5C40"],close:["\u95DC\u9589","\u96E2\u958B\u9019\u500B\u756B\u9762"]},fd=[["hold","\u770B\u8EAB\u5206","\u6309\u4F4F\u724C\uFF0C\u770B\u4F60\u662F\u8AB0"],["calm","\u591C\u665A","\u5927\u5BB6\u4E00\u8D77\u9EDE\u4EBA\uFF0C\u9EDE\u4E09\u6B21"],["trickster","\u63DB\u724C","\u4F60\u7684\u8EAB\u5206\u53EF\u80FD\u5DF2\u7D93\u88AB\u63DB\u8D70"],["chat","\u767D\u5929","\u4E00\u8D77\u8A0E\u8AD6\uFF0C\u53EF\u4EE5\u8AAA\u8B0A"],["tap","\u6295\u7968","\u9EDE\u51FA\u73FE\u5728\u7684\u72FC\u4EBA"]];var dd=(n,e,t)=>`<li>${$n(n)}<div><b>${e}</b><span>${t}</span></div></li>`;function pd({mount:n,roles:e=nr,moons:t=Object.keys(Cn),onClose:i=()=>{}}){let s=document.createElement("div");s.className="ev-book",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-label","\u5716\u793A\u8AAA\u660E"),s.innerHTML=`<button type="button" class="ev-btn ev-close" aria-label="\u95DC\u9589">${$n("close")}</button><div class="ev-book-in">
    <h2>\u600E\u9EBC\u73A9</h2><ol>${fd.map(l=>dd(...l)).join("")}</ol>
    <h2>\u89D2\u8272</h2><div class="ev-roles"></div>
    <h2>\u6708\u4EAE</h2><ul>${t.map(l=>dd(l,Cn[l].name,Cn[l].line)).join("")}</ul>
    <h2>\u6309\u9215</h2><ul>${Object.entries(Aa).map(([l,u])=>dd(l,...u)).join("")}</ul></div>`;let r=[...new Set(e)].filter(l=>ut[l]).map(l=>Ea(l,{discreet:!1}));s.querySelector(".ev-roles").append(...r.map(l=>l.el));let o=document.activeElement,a=()=>{document.removeEventListener("keydown",c),r.forEach(l=>l.destroy()),s.remove(),o?.focus?.(),i()},c=l=>{l.key==="Escape"&&a()};return document.addEventListener("keydown",c),s.querySelector(".ev-close").addEventListener("click",a),n.append(s),s.querySelector(".ev-close").focus(),{close:a}}var Lw='<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/><circle class="fill" cx="50" cy="50" r="46" pathLength="100"/></svg>',Dw=28,Nw=1e3,Ow=new Set(["peace"]);function Ca({layer:n,anchorOf:e,onCommit:t,onChange:i=()=>{}}){let s=document.createElement("div");s.className="ev-layer",n.append(s);let r=new Map,o=[],a=null,c=0,l=0,u=null,h=()=>{for(let[T,M]of r)M.setAttribute("aria-pressed",String(o.includes(T)));i([...o])},f=T=>{let M=document.createElement("i");M.className="spark",M.addEventListener("animationend",()=>M.remove()),T.append(M)},d=T=>{T.classList.remove("shake"),T.offsetWidth,T.classList.add("shake")},m=T=>{if(a&&(f(r.get(T)),!a.done)){if(a.decoys.has(T)){d(r.get(T));return}if(a.live){if(o[0]===T)return;o=[T],h(),t([T]);return}o.includes(T)?o=o.filter(M=>M!==T):o.length<a.count?o.push(T):o=[...o.slice(0,-1),T],l=o.length===a.count?performance.now():0,h()}},v=T=>{a.done=!0,l=0,t(T)},g=T=>{c=requestAnimationFrame(g);let M=a.done||a.live?1:l?Math.max(0,Math.min(1,(T-l)/Nw)):0;for(let[p,y]of r){if(y.classList.contains("ev-btn"))continue;let w=e(p);if(y.hidden=!w,w){let S=Math.max(Dw,w.r);y.style.width=y.style.height=`${S*2}px`,y.style.transform=`translate(${w.x-S}px, ${w.y-S}px)`}y.querySelector(".fill").style.strokeDashoffset=o.includes(p)?100-100*M:100}l&&M>=1&&v([...o])},_=(T,M)=>{let p=document.createElement("button");return p.type="button",p.className="ev-btn",p.innerHTML=`${$n(T)}<small>${Aa[T][0]}</small>`,p.addEventListener("click",M),p};function x(){cancelAnimationFrame(c);let T=o.length;c=l=0,a=u=null,o=[],r=new Map,s.replaceChildren(),T&&i([])}function A({targets:T,count:M=1,canSkip:p=!1,live:y=!1,done:w=!1,selected:S=[],decoys:R=[],text:I="",labelOf:k=String}){x(),a={count:M,live:y,done:w,decoys:new Set(R.filter(D=>!T.includes(D)))},o=[...S];let L=document.createElement("div");L.className="ev-dock";for(let D of[...T,...a.decoys].sort()){let G;Ow.has(D)?(G=_(D,()=>m(D)),L.append(G)):(G=document.createElement("button"),G.type="button",G.className="ev-target",G.innerHTML=Lw,G.setAttribute("aria-label",k(D)),a.decoys.has(D)&&G.setAttribute("aria-disabled","true"),G.addEventListener("click",()=>m(D)),s.append(G)),G.dataset.target=D,r.set(D,G)}if(p){let D=_("sleep",()=>{a.done||(o=[],h(),D.setAttribute("aria-pressed","true"),v([]))});L.append(D)}if(I){let D=document.createElement("p");D.className="ev-say",D.textContent=I,D.setAttribute("role","status"),L.prepend(D)}L.childElementCount&&s.append(L),h(),c=requestAnimationFrame(g)}function b({prompt:T,turn:M,live:p=!1,labelOf:y,selected:w,decoys:S=[],text:R}){if(!T){a&&x();return}let I=`${M}|${T.targets.join()}|${S.join()}`;if(I===u){T.done&&!p&&(a.done=!0,l=0);return}A({targets:T.targets,count:T.max,canSkip:T.canSkip,done:!!T.done&&!p,live:p,labelOf:y,selected:w,decoys:S,text:R}),u=I}return{show:A,update:b,hide:x,destroy(){x(),s.remove()},get active(){return!!a&&!a.done}}}var Uw='<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="halo" cx="50" cy="50" r="46"/><circle class="rim" cx="50" cy="50" r="46"/></svg>';function Ra({layer:n,anchorOf:e,onOpen:t=()=>{},onClose:i=()=>{}}){let s=document.createElement("button");s.type="button",s.className="ev-target hold",s.innerHTML=`${Uw}<small class="ev-tag" aria-hidden="true">\u6309\u4F4F\u770B</small>`,s.hidden=!0,n.append(s);let r=null,o=0,a=0,c=()=>{!a&&r!=null&&(a=performance.now(),s.setAttribute("aria-pressed","true"),t(r))},l=()=>{if(a){let m=performance.now()-a;a=0,s.setAttribute("aria-pressed","false"),i(m)}},u=()=>{o=requestAnimationFrame(u);let m=e(r);s.hidden=!m,m&&(s.style.width=s.style.height=`${m.r*2}px`,s.style.transform=`translate(${m.x-m.r}px, ${m.y-m.r}px)`)},h=m=>m.key===" "||m.key==="Enter",f=()=>{document.hidden&&l()};s.addEventListener("pointerdown",m=>{s.setPointerCapture(m.pointerId),c()});for(let m of["pointerup","pointercancel","lostpointercapture","blur"])s.addEventListener(m,l);s.addEventListener("keydown",m=>{h(m)&&(m.preventDefault(),c())}),s.addEventListener("keyup",m=>{h(m)&&l()}),s.addEventListener("contextmenu",m=>m.preventDefault()),document.addEventListener("visibilitychange",f),window.addEventListener("blur",l);let d=()=>{l(),cancelAnimationFrame(o),o=0,r=null,s.hidden=!0};return{show(m,v="\u6309\u4F4F\u770B"){r!==m&&(d(),r=m,s.setAttribute("aria-label",v),o=requestAnimationFrame(u))},hide:d,destroy(){d(),document.removeEventListener("visibilitychange",f),window.removeEventListener("blur",l),s.remove()}}}var Xg="eclipse-village.learned";function Pa({layer:n,anchorOf:e,idleMs:t=6e3,storage:i=Fw()}){let s=new Set;try{s=new Set(JSON.parse(i.getItem(Xg))||[])}catch{}let r=document.createElement("div");r.innerHTML=$n("tap"),r.hidden=!0,n.append(r);let o=null,a=0,c=0,l=()=>{try{i.setItem(Xg,JSON.stringify([...s]))}catch{}},u=()=>{if(o.at instanceof Element){let _=o.at.getBoundingClientRect(),x=n.getBoundingClientRect();return o.at.isConnected?{x:_.left-x.left+_.width*.86,y:_.top-x.top+_.height*.6}:null}let g=[o.at].flat();return e(g[Math.floor(performance.now()/1300)%g.length])},h=()=>{a=requestAnimationFrame(h);let g=u();r.hidden=!g,g&&(r.style.transform=`translate(${g.x-28}px, ${g.y-5}px)`)},f=()=>{r.className=`ev-hand ${o.gesture}`,a||(a=requestAnimationFrame(h))},d=()=>{cancelAnimationFrame(a),a=0,r.hidden=!0},m=()=>{clearTimeout(c),o&&(c=setTimeout(f,s.has(o.key)?t:350))},v={hint(g,_,x="tap"){o&&o.key===g&&String(o.at)===String(_)||(d(),o={key:g,at:_,gesture:x},m())},done(g){s.add(g),l(),o?.key===g&&v.clear()},nudge(){o&&(d(),clearTimeout(c),c=setTimeout(f,t))},clear(){clearTimeout(c),d(),o=null},knows:g=>s.has(g),reset(){s.clear(),l()},destroy(){v.clear(),r.remove()}};return v}function Fw(){try{return globalThis.localStorage??qg()}catch{return qg()}}function qg(){let n={};return{getItem:e=>n[e]??null,setItem:(e,t)=>{n[e]=t}}}var Bw=()=>({getItem:()=>null,setItem(){}});function md({mount:n,onDone:e=()=>{}}){let t=document.createElement("div");t.className="ev-practice",t.innerHTML=`<svg class="stage" aria-hidden="true"></svg><div class="ev-dots" aria-hidden="true">${"<i></i>".repeat(4)}</div>
    <button type="button" class="ev-btn ev-close" aria-label="\u8DF3\u904E\u6559\u5B78">${$n("close")}</button><div class="ev-layer"></div><div class="ev-dock"><p class="ev-say" role="status"></p></div>`,n.append(t);let i=t.querySelector("svg.stage"),s=[...t.querySelectorAll(".ev-dots i")],r=t.querySelector(".ev-layer"),o=t.querySelector(".ev-dock"),a=t.querySelector(".ev-say"),c=Pu(i),l=matchMedia("(prefers-reduced-motion: reduce)").matches,u=!1,h=0,f=0,d=0,m=1,v={mode:"card",mine:0,met:0,day:0,seen:null,wolf:null,xray:0,swap:0,fallen:null,fall:0,show:0,win:0,lift:0},g={a:()=>[f*.5-_(),d*.36],b:()=>[f*.5+_(),d*.36],me:()=>[f*.5,d*.72]},_=()=>Math.min(f*.27,190),x=Q=>{let[ie,Ee]=g[Q]();return[ie,Ee+58*m]},A=Q=>{if(Q==="card")return{x:f/2,y:d*.46,r:100*m};if(Q==="seen"){let[X,ae]=x(v.seen);return{x:X,y:ae,r:44*m}}let[ie,Ee]=g[Q]();return{x:ie,y:Ee-2*m,r:58*m}},b=null,T=Ca({layer:r,anchorOf:A,onCommit:Q=>y?.(Q[0]),onChange:()=>b?.nudge()});b=Pa({layer:r,anchorOf:A,storage:Bw(),idleMs:3500});let M=null,p=Ra({layer:r,anchorOf:A,onOpen:()=>M?.(!0),onClose:Q=>M?.(!1,Q)}),y=null;function w(Q){h=requestAnimationFrame(w),f=t.clientWidth,d=t.clientHeight,m=Math.min(1.7,Math.max(.85,Math.min(f/390,d/620)*1.15)),i.setAttribute("viewBox",`0 0 ${f} ${d}`);let ie=l?0:Math.sin(Q/700)*2;c.icon("moon","calm",f*.5,xi(Math.max(56,d*.14),-60,v.day),{size:58*m,c:"accent"}),c.icon("sun","sun",f*.5,xi(d+60,Math.max(56,d*.14),v.day),{size:66*m,c:"accent",o:v.day});for(let mt of["a","b"]){let[De,st]=g[mt](),pt=v.wolf===mt,je=pt&&v.show>.5;c.person(mt,De,st+ie*(mt==="a"?1:-1),{s:1.55*m,o:v.met,c:je?"wolf":"person",fall:v.fallen===mt?v.fall:0,eyes:v.day>.5?"open":"closed"})}let Ee=v.seen||"a",X=Ee==="a"?"b":"a",ae=no(x(Ee),x(X),v.swap,40*m),fe=no(x(X),x(Ee),v.swap,40*m);c.card("c1",ae[0],ae[1]-v.lift*78*m,{face:"werewolf",c:"wolf",flip:Math.max(v.xray,v.show),s:(1.35+v.lift*1.1)*m,o:v.met,glow:v.swap>0&&v.swap<1?1:0}),c.card("c2",...fe,{face:"villager",c:"village",flip:v.show,s:1.35*m,o:v.met});let[me,ge]=g.me();c.person("me",me,ge,{s:1.9*m,c:"village",o:v.met*(1-v.win)});let Ue=v.met;c.card("mine",xi(f/2,me+62*m,Ue),xi(d*.46-v.mine*64*m,ge+16*m,Ue),{face:"seer",flip:v.mine,s:xi(4.6,1.45,Ue)*m,o:1-v.win}),c.icon("star","star",f/2,d*.4,{size:100*m*(.4+.6*v.win),c:"accent",o:v.win})}let S=()=>{if(u)throw Yg},R=Q=>new Promise(ie=>setTimeout(ie,Q)).then(S),I=(Q,ie,Ee=500)=>new Promise(X=>{let ae=v[Q],fe=performance.now(),me=l?1:Ee,ge=()=>{if(u)return X();let Ue=Math.min(1,(performance.now()-fe)/me);v[Q]=xi(ae,ie,Ze(Ue,0,1)),Ue<1?requestAnimationFrame(ge):X()};ge()}).then(S),k=Q=>{a.textContent=Q},L=Q=>s.forEach((ie,Ee)=>ie.classList.toggle("on",Ee<=Q)),D=async(Q,ie,Ee=!1)=>{let X=new Promise(fe=>{y=fe});T.show({targets:["a","b"],live:Ee,labelOf:fe=>fe==="a"?"\u5DE6\u908A\u7684\u4EBA":"\u53F3\u908A\u7684\u4EBA"}),b.hint(Q,ie);let ae=await X;return S(),T.hide(),b.done(Q),ae},G=(Q,ie,Ee,X)=>new Promise(ae=>{let fe=0,me=()=>{u||(v[Q]+=Math.sign(fe-v[Q])*Math.min(Math.abs(fe-v[Q]),l?1:.07),Q==="xray"&&(v.lift=v.xray),v[Q]!==fe&&requestAnimationFrame(me))};M=(ge,Ue)=>{fe=ge?1:0,requestAnimationFrame(me),ge?(b.clear(),k(X)):Ue>500?(p.hide(),M=null,setTimeout(ae,350)):b.hint(`hold-${Q}`,ie,"hold")},p.show(ie,Ee),b.hint(`hold-${Q}`,ie,"hold")}).then(S),O=(Q,ie,Ee="")=>new Promise(X=>{let ae=document.createElement("button");ae.type="button",ae.className=`ev-btn primary ${Ee}`,ae.innerHTML=`${$n(Q)}<small>${ie}</small>`,o.append(ae),b.hint(Q,ae),ae.addEventListener("click",()=>{b.clear(),ae.remove(),X()},{once:!0})}).then(S);async function Z(){L(0),k("\u6309\u4F4F\u724C\uFF0C\u770B\u4F60\u662F\u8AB0"),await G("mine","card","\u6309\u4F4F\u770B\u4F60\u7684\u724C",`\u4F60\u662F${ut.seer.name}\uFF1A${ut.seer.line}`),await I("met",1,700),L(1),k("\u591C\u665A\u5230\u4E86\uFF0C\u9EDE\u4E00\u500B\u4EBA"),v.seen=v.wolf=await D("pick",["a","b"]),k("\u6309\u4F4F\uFF0C\u770B\u4ED6\u662F\u8AB0"),await G("xray","seen","\u6309\u4F4F\u770B\u4ED6\u7684\u724C","\u4ED6\u662F\u72FC\u4EBA"),L(2),await I("xray",1,350),await R(300),k("\u724C\u88AB\u63DB\u4E86\uFF0C\u72FC\u4EBA\u8B8A\u6210\u5225\u4EBA"),await V(),await R(600),await I("xray",0,350),L(3),t.classList.add("day"),await I("day",1,900);for(let Q=!0;;Q=!1){k("\u5929\u4EAE\u6295\u7968\uFF0C\u9EDE\u51FA\u72FC\u4EBA");let ie=await D("vote",Q?["a","b"]:v.wolf,!0);if(v.fallen=ie,await I("fall",1,450),await I("show",1,450),await R(700),ie===v.wolf)break;k("\u4E0D\u662F\u4ED6\uFF0C\u518D\u770B\u4E00\u6B21\u63DB\u724C"),await R(700),v.fallen=null,v.fall=0,await I("show",0,300),v.wolf=v.seen,v.swap=0,await I("xray",1,300),await R(400),await V(),await R(400),await I("xray",0,300)}k("\u6293\u5230\u72FC\u4EBA\uFF0C\u4F60\u8D0F\u4E86"),await I("win",1,500),await O("play","\u958B\u59CB\u73A9"),J(!0)}async function V(){await I("swap",1,1300),v.wolf=v.seen==="a"?"b":"a"}function J(Q){u||(u=!0,cancelAnimationFrame(h),T.destroy(),p.destroy(),b.destroy(),t.remove(),e({finished:Q}))}return t.querySelector(".ev-close").addEventListener("click",()=>J(!1)),h=requestAnimationFrame(Q=>{w(Q),Z().catch(ie=>{if(ie!==Yg)throw ie})}),{close:()=>J(!1)}}var Yg=Symbol("stop");var n_,qn,Zg,gd=Object.is,Du=0,i_=[],Nu=[],rn=xt,jg=rn.__r,Jg=rn.diffed,Kg=rn.__c,Qg=rn.unmount;function Ou(n){var e=n_++;rn.__h&&rn.__h(qn,e,Du||n),Du=0;var t=qn.__H||(qn.__H={__:[],__h:[]});return t.__[e]||(t.__[e]={})}function hn(n){return Du=1,zw(r_,n)}function zw(n,e,t){var i,s=Ou(2);return s.t=n,s.__c||(s.__=[t?t(e):r_(void 0,e),function(r){var o=(s.__N||s.__)[0],a=s.t(o,r);gd(o,a)||(s.__N=[a,s.__[1]],s.__c.setState({}))}],s.__c=qn,qn.__f||(qn.__f=!0,qn.shouldComponentUpdate=(i=qn.shouldComponentUpdate,function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,u=this.props!=r;if(c.__.some(function(f){f.__N&&(l=!0,gd(f.__[0],f.__N[0])||(u=!0))}),i){var h=i.call(this,r,o,a);return l?h||u:h}return!l||u}))),s.__}function Yn(n,e){var t=Ou(3);!rn.__s&&vd(t.__H,e)&&(t.__P=!0,t.__=n,t.u=e,qn.__H.__h.push(t))}function xd(n,e){var t=Ou(4);!rn.__s&&vd(t.__H,e)&&(t.__P=!1,t.__=n,t.u=e,qn.__h.push(t))}function sr(n){return Du=5,Uu(function(){return{current:n}},[])}function Uu(n,e){var t=Ou(7);return vd(t.__H,e)&&(t.__=n(),t.__H=e),t.__}function s_(n){for(var e,t=[],i=function(){try{Ia(e)}catch(s){n?rn.__e(s,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw s},t.push(e))}};e=Nu.shift();)i();Nu=t}function Hw(){var n;do for(s_(1);n=i_.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Ia),e.__h.some(_d),e.__h=[]}catch(t){e.__h=[],rn.__e(t,n.__v)}}while(Nu.length)}rn.__k=s_,rn.__r=function(n){jg&&jg(n);var e=n.__c,t=e.__H;t&&(qn==e?e.__h=[]:(t.__h.some(Ia),t.__h.some(_d)),t.__h=[],t.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),qn=e,n_=0},rn.diffed=function(n){Jg&&Jg(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&t_(i_.push(e)),e.__H.__.some(function(t){t.u&&(t.__H=t.u)})),qn=null},rn.__c=function(n,e){e.some(function(t){try{t.__h.some(Ia),t.__h=t.__h.filter(function(i){return!i.__||_d(i)})}catch(i){t.__h=[function(){throw i}]}}),Kg&&Kg(n,e)},rn.unmount=function(n){Qg&&Qg(n);var e,t,i=n.__c;i&&i.__H&&(i.__H.__.some(function(s){try{if(s.__P&&s.__c){if(t===void 0){for(t=n.__;t&&(!t.__c||!t.__c.__P);)t=t.__;t=t&&t.__c}s.__P=t,t_(Nu.push(s))}else Ia(s)}catch(r){e=r}}),i.__H=void 0,e&&rn.__e(e,i.__v))};var e_=typeof requestAnimationFrame=="function";function Vw(n){var e=function(){clearTimeout(t),e_&&cancelAnimationFrame(i),setTimeout(n)},t=setTimeout(e,35),i=e_&&requestAnimationFrame(e)}function t_(n){n!=1&&Zg==rn.requestAnimationFrame||((Zg=rn.requestAnimationFrame)||Vw)(Hw)}function Ia(n){var e=n.__c;typeof e=="function"&&(n.__c=void 0,e())}function _d(n){n.__c=n.__()}function vd(n,e){return!n||n.length!=e.length||e.some(function(t,i){return!gd(t,n[i])})}function r_(n,e){return typeof e=="function"?e(n):e}var a_=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var o=e[r++],a=e[r]?(e[0]|=o?1:2,t[e[r++]]):e[++r];o===3?i[0]=a:o===4?i[1]=Object.assign(i[1]||{},a):o===5?(i[1]=i[1]||{})[e[++r]]=a:o===6?i[1][e[++r]]+=a+"":o?(s=n.apply(a,a_(n,a,t,["",null])),i.push(s),a[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(a)}return i},o_=new Map;function c_(n){var e=o_.get(this);return e||(e=new Map,o_.set(this,e)),(e=a_(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,o="",a="",c=[0],l=function(f){r===1&&(f||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,f,o):r===3&&(f||o)?(c.push(3,f,o),r=2):r===2&&o==="..."&&f?c.push(4,f,0):r===2&&o&&!f?c.push(5,0,!0,o):r>=5&&((o||!f&&r===5)&&(c.push(r,0,o,s),r=6),f&&(c.push(r,f,0,s),r=6)),o=""},u=0;u<t.length;u++){u&&(r===1&&l(),l(u));for(var h=0;h<t[u].length;h++)i=t[u][h],r===1?i==="<"?(l(),c=[c],r=3):o+=i:r===4?o==="--"&&i===">"?(r=1,o=""):o=i+o[0]:a?i===a?a="":o+=i:i==='"'||i==="'"?a=i:i===">"?(l(),r=1):r&&(i==="="?(r=5,s=o,o=""):i==="/"&&(r<5||t[u][h+1]===">")?(l(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(l(),r=2):o+=i),r===3&&o==="!--"&&(r=4,c=c[0])}return l(),c})(n)),e),arguments,[])).length>1?e:e[0]}var re=c_.bind(cm),yi=n=>ut[n]?.name??"",l_={voice:'<path d="M12 27v10M22 18v28M32 11v42M42 20v24M52 27v10" stroke="currentColor" stroke-width="6.5" stroke-linecap="round"/>',bot:'<rect x="14" y="22" width="36" height="28" rx="12" fill="currentColor"/><path d="M32 22v-9" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="11" r="5" fill="currentColor"/><circle cx="25" cy="35" r="4.5" fill="var(--ev-cut)"/><circle cx="39" cy="35" r="4.5" fill="var(--ev-cut)"/>',camera:'<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/>',cameraOff:'<rect x="8" y="18" width="34" height="29" rx="9" fill="currentColor"/><path d="M45 29l9-6c2-1 4 0 4 2v16c0 2-2 3-4 2l-9-6z" fill="currentColor"/><path d="M12 10l42 45" stroke="var(--ev-cut)" stroke-width="11" stroke-linecap="round"/><path d="M12 10l42 45" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',flip:'<path d="M14 30a18 18 0 0 1 32-9m4-9v11H39M50 34a18 18 0 0 1-32 9m-4 9V41h11" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',plus:'<path d="M32 14v36M14 32h36" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',fire:'<path d="M33 6c3 11 17 16 17 32a18 18 0 0 1-36 0c0-8 5-12 7-19 4 2 6 5 7 9 5-6 6-14 5-22z" fill="currentColor"/><path d="M32 53a9 9 0 0 1-9-9c0-6 6-8 8-14 5 4 10 8 10 14a9 9 0 0 1-9 9z" fill="var(--ev-cut)"/>',house:'<path d="M7 32L29 11c2-2 4-2 6 0l22 21c2 2 1 5-2 5h-4v13c0 3-2 5-5 5H18c-3 0-5-2-5-5V37H9c-3 0-4-3-2-5z" fill="currentColor"/><path d="M26 55V43a6 6 0 0 1 12 0v12z" fill="var(--ev-cut)"/>',door:'<path d="M15 55V26a17 17 0 0 1 34 0v29z" fill="currentColor"/><circle cx="41" cy="37" r="3.5" fill="var(--ev-cut)"/><path d="M24 32h8m-3-6l6 6-6 6" stroke="var(--ev-cut)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',send:'<path d="M10 30L52 11c2-1 4 1 3 3L39 54c-1 3-4 3-5 0l-6-15-17-5c-3-1-3-3-1-4z" fill="currentColor"/>',table:'<ellipse cx="32" cy="35" rx="15" ry="9" fill="currentColor"/><circle cx="32" cy="14" r="6.5" fill="currentColor"/><circle cx="10" cy="29" r="6.5" fill="currentColor"/><circle cx="54" cy="29" r="6.5" fill="currentColor"/><circle cx="19" cy="52" r="6.5" fill="currentColor"/><circle cx="45" cy="52" r="6.5" fill="currentColor"/>',apart:'<circle cx="13" cy="24" r="8" fill="currentColor"/><circle cx="51" cy="24" r="8" fill="currentColor"/><path d="M3 50c0-9 4-14 10-14s10 5 10 14zM41 50c0-9 4-14 10-14s10 5 10 14z" fill="currentColor"/><path d="M27 23c3-4 7-4 10 0M25 15c4-6 10-6 14 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',gear:'<path d="M32 9v46M12 20.500l40 23M52 20.500l-40 23" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><circle cx="32" cy="32" r="16" fill="currentColor"/><circle cx="32" cy="32" r="7" fill="var(--ev-cut)"/>',point:'<path d="M22 57V34l-5-6c-3-4 2-8 5-5l5 5V11c0-6 8-6 8 0v15l12 4c4 1 6 4 5 8l-3 13c-1 4-3 6-7 6z" fill="currentColor"/>',dice:'<rect x="11" y="11" width="42" height="42" rx="12" fill="currentColor"/><circle cx="23" cy="23" r="4.500" fill="var(--ev-cut)"/><circle cx="41" cy="41" r="4.500" fill="var(--ev-cut)"/><circle cx="32" cy="32" r="4.500" fill="var(--ev-cut)"/>',swap:'<path d="M12 23h36m-9-10l10 10-10 10M52 43H16m9-10L15 43l10 10" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'},Gw=n=>l_[n]?`<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">${l_[n]}</svg>`:$n(n)||"",dt=({name:n})=>re`<i class="ic" aria-hidden="true" dangerouslySetInnerHTML=${{__html:Gw(n)}} />`;function Tt({name:n,label:e,show:t,size:i="",on:s,class:r="",guide:o,...a}){return re`<button type="button" class=${`rb ${i} ${s?"on":""} ${r}`} aria-label=${e} aria-pressed=${s===void 0?void 0:String(!!s)} data-guide=${o} ...${a}>
    <span class="rb-face"><${dt} name=${n} /></span>${t&&re`<span class="rb-label">${e}</span>`}
  </button>`}function ws({role:n,full:e=!1,class:t=""}){let[i,s]=hn({});if(!n)return re`<span class=${`face unknown ${t}`}>?</span>`;let r=e?ba.roleImage(n):ba.roleFace(n);return re`<span class=${`face ${e?"full":""} ${t}`} title=${yi(n)}>
    ${i[r]?re`<${dt} name=${n} />`:re`<img src=${r} alt=${yi(n)} draggable="false" onError=${()=>s(o=>({...o,[r]:!0}))} />`}
  </span>`}var io=function(n,e){let s=n,r=ka[e],o=null,a=0,c=null,l=[],u={},h=function(p,y){a=s*4+17,o=(function(w){let S=new Array(w);for(let R=0;R<w;R+=1){S[R]=new Array(w);for(let I=0;I<w;I+=1)S[R][I]=null}return S})(a),f(0,0),f(a-7,0),f(0,a-7),v(),m(),_(p,y),s>=7&&g(p),c==null&&(c=b(s,r,l)),x(c,y)},f=function(p,y){for(let w=-1;w<=7;w+=1)if(!(p+w<=-1||a<=p+w))for(let S=-1;S<=7;S+=1)y+S<=-1||a<=y+S||(0<=w&&w<=6&&(S==0||S==6)||0<=S&&S<=6&&(w==0||w==6)||2<=w&&w<=4&&2<=S&&S<=4?o[p+w][y+S]=!0:o[p+w][y+S]=!1)},d=function(){let p=0,y=0;for(let w=0;w<8;w+=1){h(!0,w);let S=Es.getLostPoint(u);(w==0||p>S)&&(p=S,y=w)}return y},m=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},v=function(){let p=Es.getPatternPosition(s);for(let y=0;y<p.length;y+=1)for(let w=0;w<p.length;w+=1){let S=p[y],R=p[w];if(o[S][R]==null)for(let I=-2;I<=2;I+=1)for(let k=-2;k<=2;k+=1)I==-2||I==2||k==-2||k==2||I==0&&k==0?o[S+I][R+k]=!0:o[S+I][R+k]=!1}},g=function(p){let y=Es.getBCHTypeNumber(s);for(let w=0;w<18;w+=1){let S=!p&&(y>>w&1)==1;o[Math.floor(w/3)][w%3+a-8-3]=S}for(let w=0;w<18;w+=1){let S=!p&&(y>>w&1)==1;o[w%3+a-8-3][Math.floor(w/3)]=S}},_=function(p,y){let w=r<<3|y,S=Es.getBCHTypeInfo(w);for(let R=0;R<15;R+=1){let I=!p&&(S>>R&1)==1;R<6?o[R][8]=I:R<8?o[R+1][8]=I:o[a-15+R][8]=I}for(let R=0;R<15;R+=1){let I=!p&&(S>>R&1)==1;R<8?o[8][a-R-1]=I:R<9?o[8][15-R-1+1]=I:o[8][15-R-1]=I}o[a-8][8]=!p},x=function(p,y){let w=-1,S=a-1,R=7,I=0,k=Es.getMaskFunction(y);for(let L=a-1;L>0;L-=2)for(L==6&&(L-=1);;){for(let D=0;D<2;D+=1)if(o[S][L-D]==null){let G=!1;I<p.length&&(G=(p[I]>>>R&1)==1),k(S,L-D)&&(G=!G),o[S][L-D]=G,R-=1,R==-1&&(I+=1,R=7)}if(S+=w,S<0||a<=S){S-=w,w=-w;break}}},A=function(p,y){let w=0,S=0,R=0,I=new Array(y.length),k=new Array(y.length);for(let O=0;O<y.length;O+=1){let Z=y[O].dataCount,V=y[O].totalCount-Z;S=Math.max(S,Z),R=Math.max(R,V),I[O]=new Array(Z);for(let Ee=0;Ee<I[O].length;Ee+=1)I[O][Ee]=255&p.getBuffer()[Ee+w];w+=Z;let J=Es.getErrorCorrectPolynomial(V),ie=La(I[O],J.getLength()-1).mod(J);k[O]=new Array(J.getLength()-1);for(let Ee=0;Ee<k[O].length;Ee+=1){let X=Ee+ie.getLength()-k[O].length;k[O][Ee]=X>=0?ie.getAt(X):0}}let L=0;for(let O=0;O<y.length;O+=1)L+=y[O].totalCount;let D=new Array(L),G=0;for(let O=0;O<S;O+=1)for(let Z=0;Z<y.length;Z+=1)O<I[Z].length&&(D[G]=I[Z][O],G+=1);for(let O=0;O<R;O+=1)for(let Z=0;Z<y.length;Z+=1)O<k[Z].length&&(D[G]=k[Z][O],G+=1);return D},b=function(p,y,w){let S=u_.getRSBlocks(p,y),R=h_();for(let k=0;k<w.length;k+=1){let L=w[k];R.put(L.getMode(),4),R.put(L.getLength(),Es.getLengthInBits(L.getMode(),p)),L.write(R)}let I=0;for(let k=0;k<S.length;k+=1)I+=S[k].dataCount;if(R.getLengthInBits()>I*8)throw"code length overflow. ("+R.getLengthInBits()+">"+I*8+")";for(R.getLengthInBits()+4<=I*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=I*8||(R.put(236,8),R.getLengthInBits()>=I*8));)R.put(17,8);return A(R,S)};u.addData=function(p,y){y=y||"Byte";let w=null;switch(y){case"Numeric":w=Ww(p);break;case"Alphanumeric":w=$w(p);break;case"Byte":w=Xw(p);break;case"Kanji":w=qw(p);break;default:throw"mode:"+y}l.push(w),c=null},u.isDark=function(p,y){if(p<0||a<=p||y<0||a<=y)throw p+","+y;return o[p][y]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let p=1;for(;p<40;p++){let y=u_.getRSBlocks(p,r),w=h_();for(let R=0;R<l.length;R++){let I=l[R];w.put(I.getMode(),4),w.put(I.getLength(),Es.getLengthInBits(I.getMode(),p)),I.write(w)}let S=0;for(let R=0;R<y.length;R++)S+=y[R].dataCount;if(w.getLengthInBits()<=S*8)break}s=p}h(!1,d())},u.createTableTag=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let w="";w+='<table style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: "+y+"px;",w+='">',w+="<tbody>";for(let S=0;S<u.getModuleCount();S+=1){w+="<tr>";for(let R=0;R<u.getModuleCount();R+=1)w+='<td style="',w+=" border-width: 0px; border-style: none;",w+=" border-collapse: collapse;",w+=" padding: 0px; margin: 0px;",w+=" width: "+p+"px;",w+=" height: "+p+"px;",w+=" background-color: ",w+=u.isDark(S,R)?"#000000":"#ffffff",w+=";",w+='"/>';w+="</tr>"}return w+="</tbody>",w+="</table>",w},u.createSvgTag=function(p,y,w,S){let R={};typeof arguments[0]=="object"&&(R=arguments[0],p=R.cellSize,y=R.margin,w=R.alt,S=R.title),p=p||2,y=typeof y>"u"?p*4:y,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let I=u.getModuleCount()*p+y*2,k,L,D,G,O="",Z;for(Z="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=R.scalable?"":' width="'+I+'px" height="'+I+'px"',O+=' viewBox="0 0 '+I+" "+I+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=S.text||w.text?' role="img" aria-labelledby="'+T([S.id,w.id].join(" ").trim())+'"':"",O+=">",O+=S.text?'<title id="'+T(S.id)+'">'+T(S.text)+"</title>":"",O+=w.text?'<description id="'+T(w.id)+'">'+T(w.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',D=0;D<u.getModuleCount();D+=1)for(G=D*p+y,k=0;k<u.getModuleCount();k+=1)u.isDark(D,k)&&(L=k*p+y,O+="M"+L+","+G+Z);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},u.createDataURL=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let w=u.getModuleCount()*p+y*2,S=y,R=w-y;return Jw(w,w,function(I,k){if(S<=I&&I<R&&S<=k&&k<R){let L=Math.floor((I-S)/p),D=Math.floor((k-S)/p);return u.isDark(D,L)?0:1}else return 1})},u.createImgTag=function(p,y,w){p=p||2,y=typeof y>"u"?p*4:y;let S=u.getModuleCount()*p+y*2,R="";return R+="<img",R+=' src="',R+=u.createDataURL(p,y),R+='"',R+=' width="',R+=S,R+='"',R+=' height="',R+=S,R+='"',w&&(R+=' alt="',R+=T(w),R+='"'),R+="/>",R};let T=function(p){let y="";for(let w=0;w<p.length;w+=1){let S=p.charAt(w);switch(S){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=S;break}}return y},M=function(p){p=typeof p>"u"?2:p;let w=u.getModuleCount()*1+p*2,S=p,R=w-p,I,k,L,D,G,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},V="";for(I=0;I<w;I+=2){for(L=Math.floor((I-S)/1),D=Math.floor((I+1-S)/1),k=0;k<w;k+=1)G="\u2588",S<=k&&k<R&&S<=I&&I<R&&u.isDark(L,Math.floor((k-S)/1))&&(G=" "),S<=k&&k<R&&S<=I+1&&I+1<R&&u.isDark(D,Math.floor((k-S)/1))?G+=" ":G+="\u2588",V+=p<1&&I+1>=R?Z[G]:O[G];V+=`
`}return w%2&&p>0?V.substring(0,V.length-w-1)+Array(w+1).join("\u2580"):V.substring(0,V.length-1)};return u.createASCII=function(p,y){if(p=p||1,p<2)return M(y);p-=1,y=typeof y>"u"?p*2:y;let w=u.getModuleCount()*p+y*2,S=y,R=w-y,I,k,L,D,G=Array(p+1).join("\u2588\u2588"),O=Array(p+1).join("  "),Z="",V="";for(I=0;I<w;I+=1){for(L=Math.floor((I-S)/p),V="",k=0;k<w;k+=1)D=1,S<=k&&k<R&&S<=I&&I<R&&u.isDark(L,Math.floor((k-S)/p))&&(D=0),V+=D?G:O;for(L=0;L<p;L+=1)Z+=V+`
`}return Z.substring(0,Z.length-1)},u.renderTo2dContext=function(p,y){y=y||2;let w=u.getModuleCount();for(let S=0;S<w;S++)for(let R=0;R<w;R++)p.fillStyle=u.isDark(S,R)?"black":"white",p.fillRect(R*y,S*y,y,y)},u};io.stringToBytes=function(n){let e=[];for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);e.push(i&255)}return e};io.createStringToBytes=function(n,e){let t=(function(){let s=Zw(n),r=function(){let c=s.read();if(c==-1)throw"eof";return c},o=0,a={};for(;;){let c=s.read();if(c==-1)break;let l=r(),u=r(),h=r(),f=String.fromCharCode(c<<8|l),d=u<<8|h;a[f]=d,o+=1}if(o!=e)throw o+" != "+e;return a})(),i=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let c=t[s.charAt(o)];typeof c=="number"?(c&255)==c?r.push(c):(r.push(c>>>8),r.push(c&255)):r.push(i)}}return r}};var vn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ka={L:1,M:0,Q:3,H:2},Ts={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Es=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,i=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^i},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return n[o-1]},s.getMaskFunction=function(o){switch(o){case Ts.PATTERN000:return function(a,c){return(a+c)%2==0};case Ts.PATTERN001:return function(a,c){return a%2==0};case Ts.PATTERN010:return function(a,c){return c%3==0};case Ts.PATTERN011:return function(a,c){return(a+c)%3==0};case Ts.PATTERN100:return function(a,c){return(Math.floor(a/2)+Math.floor(c/3))%2==0};case Ts.PATTERN101:return function(a,c){return a*c%2+a*c%3==0};case Ts.PATTERN110:return function(a,c){return(a*c%2+a*c%3)%2==0};case Ts.PATTERN111:return function(a,c){return(a*c%3+(a+c)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=La([1],0);for(let c=0;c<o;c+=1)a=a.multiply(La([1,As.gexp(c)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case vn.MODE_NUMBER:return 10;case vn.MODE_ALPHA_NUM:return 9;case vn.MODE_8BIT_BYTE:return 8;case vn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case vn.MODE_NUMBER:return 12;case vn.MODE_ALPHA_NUM:return 11;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case vn.MODE_NUMBER:return 14;case vn.MODE_ALPHA_NUM:return 13;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),c=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1){let d=0,m=o.isDark(h,f);for(let v=-1;v<=1;v+=1)if(!(h+v<0||a<=h+v))for(let g=-1;g<=1;g+=1)f+g<0||a<=f+g||v==0&&g==0||m==o.isDark(h+v,f+g)&&(d+=1);d>5&&(c+=3+d-5)}for(let h=0;h<a-1;h+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(h,f)&&(d+=1),o.isDark(h+1,f)&&(d+=1),o.isDark(h,f+1)&&(d+=1),o.isDark(h+1,f+1)&&(d+=1),(d==0||d==4)&&(c+=3)}for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(h,f)&&!o.isDark(h,f+1)&&o.isDark(h,f+2)&&o.isDark(h,f+3)&&o.isDark(h,f+4)&&!o.isDark(h,f+5)&&o.isDark(h,f+6)&&(c+=40);for(let h=0;h<a;h+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,h)&&!o.isDark(f+1,h)&&o.isDark(f+2,h)&&o.isDark(f+3,h)&&o.isDark(f+4,h)&&!o.isDark(f+5,h)&&o.isDark(f+6,h)&&(c+=40);let l=0;for(let h=0;h<a;h+=1)for(let f=0;f<a;f+=1)o.isDark(f,h)&&(l+=1);let u=Math.abs(100*l/a/a-50)/5;return c+=u*10,c},s})(),As=(function(){let n=new Array(256),e=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)e[n[i]]=i;let t={};return t.glog=function(i){if(i<1)throw"glog("+i+")";return e[i]},t.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},t})(),La=function(n,e){if(typeof n.length>"u")throw n.length+"/"+e;let t=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+e);for(let o=0;o<n.length-s;o+=1)r[o]=n[o+s];return r})(),i={};return i.getAt=function(s){return t[s]},i.getLength=function(){return t.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let o=0;o<i.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=As.gexp(As.glog(i.getAt(o))+As.glog(s.getAt(a)));return La(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=As.glog(i.getAt(0))-As.glog(s.getAt(0)),o=new Array(i.getLength());for(let a=0;a<i.getLength();a+=1)o[a]=i.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=As.gexp(As.glog(s.getAt(a))+r);return La(o,0).mod(s)},i},u_=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},i=function(s,r){switch(r){case ka.L:return n[(s-1)*4+0];case ka.M:return n[(s-1)*4+1];case ka.Q:return n[(s-1)*4+2];case ka.H:return n[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=i(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,c=[];for(let l=0;l<a;l+=1){let u=o[l*3+0],h=o[l*3+1],f=o[l*3+2];for(let d=0;d<u;d+=1)c.push(e(h,f))}return c},t})(),h_=function(){let n=[],e=0,t={};return t.getBuffer=function(){return n},t.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},t.put=function(i,s){for(let r=0;r<s;r+=1)t.putBit((i>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(i){let s=Math.floor(e/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>e%8),e+=1},t},Ww=function(n){let e=vn.MODE_NUMBER,t=n,i={};i.getMode=function(){return e},i.getLength=function(o){return t.length},i.write=function(o){let a=t,c=0;for(;c+2<a.length;)o.put(s(a.substring(c,c+3)),10),c+=3;c<a.length&&(a.length-c==1?o.put(s(a.substring(c,c+1)),4):a.length-c==2&&o.put(s(a.substring(c,c+2)),7))};let s=function(o){let a=0;for(let c=0;c<o.length;c+=1)a=a*10+r(o.charAt(c));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return i},$w=function(n){let e=vn.MODE_ALPHA_NUM,t=n,i={};i.getMode=function(){return e},i.getLength=function(r){return t.length},i.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Xw=function(n){let e=vn.MODE_8BIT_BYTE,t=n,i=io.stringToBytes(n),s={};return s.getMode=function(){return e},s.getLength=function(r){return i.length},s.write=function(r){for(let o=0;o<i.length;o+=1)r.put(i[o],8)},s},qw=function(n){let e=vn.MODE_KANJI,t=n,i=io.stringToBytes;(function(o,a){let c=i(o);if(c.length!=2||(c[0]<<8|c[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,c=0;for(;c+1<a.length;){let l=(255&a[c])<<8|255&a[c+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(c+1)+"/"+l;l=(l>>>8&255)*192+(l&255),o.put(l,13),c+=2}if(c<a.length)throw"illegal char at "+(c+1)},r},f_=function(){let n=[],e={};return e.writeByte=function(t){n.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,i,s){i=i||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+i])},e.writeString=function(t){for(let i=0;i<t.length;i+=1)e.writeByte(t.charCodeAt(i))},e.toByteArray=function(){return n},e.toString=function(){let t="";t+="[";for(let i=0;i<n.length;i+=1)i>0&&(t+=","),t+=n[i];return t+="]",t},e},Yw=function(){let n=0,e=0,t=0,i="",s={},r=function(a){i+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(n=n<<8|a&255,e+=8,t+=1;e>=6;)r(n>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(n<<6-e),n=0,e=0),t%3!=0){let a=3-t%3;for(let c=0;c<a;c+=1)i+="="}},s.toString=function(){return i},s},Zw=function(n){let e=n,t=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let c=e.charAt(t);if(t+=1,c=="=")return s=0,-1;if(c.match(/^\s$/))continue;i=i<<6|o(c.charCodeAt(0)),s+=6}let a=i>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},jw=function(n,e){let t=n,i=e,s=new Array(n*e),r={};r.setPixel=function(l,u,h){s[u*t+l]=h},r.write=function(l){l.writeString("GIF87a"),l.writeShort(t),l.writeShort(i),l.writeByte(128),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(0),l.writeByte(255),l.writeByte(255),l.writeByte(255),l.writeString(","),l.writeShort(0),l.writeShort(0),l.writeShort(t),l.writeShort(i),l.writeByte(0);let u=2,h=a(u);l.writeByte(u);let f=0;for(;h.length-f>255;)l.writeByte(255),l.writeBytes(h,f,255),f+=255;l.writeByte(h.length-f),l.writeBytes(h,f,h.length-f),l.writeByte(0),l.writeString(";")};let o=function(l){let u=l,h=0,f=0,d={};return d.write=function(m,v){if(m>>>v)throw"length over";for(;h+v>=8;)u.writeByte(255&(m<<h|f)),v-=8-h,m>>>=8-h,f=0,h=0;f=m<<h|f,h=h+v},d.flush=function(){h>0&&u.writeByte(f)},d},a=function(l){let u=1<<l,h=(1<<l)+1,f=l+1,d=c();for(let x=0;x<u;x+=1)d.add(String.fromCharCode(x));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(h));let m=f_(),v=o(m);v.write(u,f);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let x=String.fromCharCode(s[g]);g+=1,d.contains(_+x)?_=_+x:(v.write(d.indexOf(_),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(_+x)),_=x)}return v.write(d.indexOf(_),f),v.write(h,f),v.flush(),m.toByteArray()},c=function(){let l={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;l[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return l[f]},h.contains=function(f){return typeof l[f]<"u"},h};return r},Jw=function(n,e,t){let i=jw(n,e);for(let a=0;a<e;a+=1)for(let c=0;c<n;c+=1)i.setPixel(c,a,t(c,a));let s=f_();i.write(s);let r=Yw(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},d_=io,dP=io.stringToBytes;var Kw={werewolf:["sniff","omen"],hushwolf:["hush","sniff"],minion:["sniff","omen"],seer:["see","suspect"],thief:["steal","suspect"],trickster:["swap","swap"],drunk:["sink","suspect"],insomniac:["suspect","omen"],twins:["suspect","omen"],hunter:["suspect","omen"],villager:["suspect","omen"],scapegoat:["suspect","omen"],bellringer:["suspect","omen"],alchemist:["compare","compare"],rooster:["crow","suspect"],mayor:["suspect","omen"]},rr=3,Qw=["werewolf","hushwolf"],p_=["seer","alchemist","bellringer","insomniac","twins","rooster"],eT={sink:["c"],peek:["c"],crow:["c"],see:["p","c"]},Ut=n=>Qw.includes(n),_t=n=>ut[n].team;function yd(n,e,t){return e===rr-1?"lantern":n==="werewolf"&&e===0&&t?"peek":Kw[n][e]}var m_=n=>eT[n]??["p"];var ii="peace";function g_(n,e,t){let i={},s=0;for(let[u,h]of Object.entries(n)){let f=e[u]==="mayor"?2:1;h===ii?s+=f:h&&(i[h]=(i[h]??0)+f)}let r=u=>Object.keys(i).filter(h=>i[h]===u),o=[...new Set(Object.values(i))].sort((u,h)=>h-u),a=o[0]??0,c=[];a>=2&&a>s&&(c=r(a),t==="blood"&&c.length===1&&o[1]>=2&&c.push(...r(o[1])));let l=[];for(let u of c){let h=n[u];e[u]==="hunter"&&h&&h!==ii&&!c.includes(h)&&(l.push({hunter:u,target:h}),c.push(h))}return{tally:i,peace:s,out:c,shots:l}}function __(n,e){let t=Object.keys(n),i=e.map(l=>n[l]),s=t.some(l=>Ut(n[l])),r=i.includes("scapegoat"),o=t.some(l=>n[l]==="minion"),a=[];r&&a.push("scapegoat"),s?i.some(Ut)?a.push("village"):r||a.push("wolf"):e.length===0||i.includes("minion")?a.push("village"):o&&!r&&a.push("wolf");let c=t.filter(l=>a.includes(_t(n[l]))&&(n[l]!=="scapegoat"||e.includes(l)));return{teams:a,winners:c}}var so=3,ro=12,Fu=3,tT=n=>n.trim().split(/\s+/).flatMap(e=>{let[t,i=1]=e.split("*");return Array(Number(i)).fill(t)}),Da=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,tT(t)])),nT=Da({3:"werewolf*2 seer thief hunter mayor",4:"werewolf*2 seer thief villager hunter mayor",5:"werewolf*2 seer thief villager*2 hunter mayor",6:"werewolf*2 seer thief trickster villager*2 hunter mayor",7:"werewolf*2 seer thief trickster villager*2 hunter mayor insomniac",8:"werewolf*3 scapegoat seer thief trickster villager*2 hunter insomniac",9:"werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat",10:"werewolf*3 seer thief trickster villager*3 hunter mayor insomniac scapegoat",11:"werewolf*3 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2",12:"werewolf*4 seer thief trickster villager*2 hunter mayor insomniac scapegoat twins*2"}),x_=Da({3:"werewolf*2 seer thief trickster villager",4:"werewolf*2 seer thief trickster villager insomniac",5:"werewolf*2 minion seer thief trickster insomniac drunk",6:"werewolf*2 minion seer thief trickster drunk insomniac hunter",7:"werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter",8:"werewolf*2 minion seer thief trickster drunk insomniac scapegoat hunter villager",9:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat twins*2",10:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2",11:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager",12:"werewolf*3 minion seer thief trickster drunk insomniac scapegoat hunter twins*2 villager*2"}),v_=Da({3:"werewolf hushwolf seer thief alchemist bellringer",4:"werewolf hushwolf seer thief trickster bellringer alchemist",5:"werewolf hushwolf scapegoat seer thief trickster bellringer alchemist",6:"werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster",7:"werewolf hushwolf scapegoat minion seer thief trickster alchemist rooster mayor",8:"werewolf hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor",9:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor",10:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer rooster mayor hunter",11:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor twins*2",12:"werewolf*2 hushwolf scapegoat minion seer thief trickster alchemist bellringer insomniac mayor hunter twins*2"}),iT=Da({3:"werewolf*2 thief trickster drunk insomniac",4:"werewolf*2 thief trickster drunk insomniac bellringer",5:"werewolf*2 thief trickster drunk insomniac bellringer seer",6:"werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat",7:"werewolf hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist",8:"werewolf hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist",9:"werewolf*2 hushwolf thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor",10:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor",11:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist twins*2",12:"werewolf*2 hushwolf minion thief trickster drunk insomniac bellringer seer scapegoat alchemist mayor twins*2"}),sT=Da({3:"werewolf*2 seer thief alchemist insomniac",4:"werewolf*2 seer thief alchemist insomniac hunter",5:"werewolf hushwolf minion seer thief alchemist insomniac hunter",6:"werewolf hushwolf minion seer thief alchemist insomniac hunter rooster",7:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster",8:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor",9:"werewolf*2 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager",10:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager",11:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor twins*2",12:"werewolf*3 hushwolf minion seer thief alchemist insomniac hunter rooster mayor villager twins*2"}),rT={calm:2,bright:2,mirror:2,swift:1,blood:2,twinfires:2},or="first",bi={first:{id:"first",name:"\u521D\u6708\u591C",line:"\u7B2C\u4E00\u6B21\u73A9\uFF0C\u5F9E\u9019\u88E1\u958B\u59CB",minPlayers:3,maxPlayers:12,decks:nT,moons:{calm:1},dayScale:1,simple:!0},eclipse:{id:"eclipse",name:"\u6708\u8755\u591C",line:"\u5168\u65B0\u89D2\u8272\uFF0C\u6BCF\u665A\u6708\u76F8\u90FD\u4E0D\u540C",minPlayers:3,maxPlayers:12,decks:v_,moons:rT,dayScale:1},classic:{id:"classic",name:"\u7D93\u5178\u591C",line:"\u6700\u7D14\u7CB9\u7684\u4E00\u591C\u63A8\u7406",minPlayers:3,maxPlayers:12,decks:x_,moons:{calm:1},dayScale:1},blitz:{id:"blitz",name:"\u9583\u96FB\u591C",line:"\u4E00\u5206\u9418\u6C7A\u52DD\u8CA0",minPlayers:3,maxPlayers:12,decks:x_,moons:{calm:1,bright:1},dayScale:.4},chaos:{id:"chaos",name:"\u63DB\u9B42\u591C",line:"\u5929\u4EAE\u6642\uFF0C\u4F60\u53EF\u80FD\u4E0D\u662F\u4F60",minPlayers:3,maxPlayers:12,decks:iT,moons:{mirror:1},dayScale:1},bloodfeast:{id:"bloodfeast",name:"\u8840\u6708\u5BB4",line:"\u591A\u4EBA\u5927\u4E82\u9B25\uFF0C\u4E00\u6B21\u5012\u4E0B\u5169\u500B",minPlayers:7,maxPlayers:12,decks:v_,moons:{blood:1},dayScale:1.1},vigil:{id:"vigil",name:"\u5408\u529B\u6293\u72FC",line:"\u771F\u4EBA\u5408\u4F5C\uFF0C\u63EA\u51FA\u96FB\u8166\u72FC",minPlayers:3,maxPlayers:12,decks:sT,moons:{calm:2,bright:1},dayScale:1,coop:!0,minBots:2}},si=1e3;function y_(n,e,t){let i=Math.min(300,75+20*t)*bi[n].dayScale*(e==="swift"?.6666666666666666:1),s=Math.round(Math.max(45,i));return{deal:6*si,open:4*si,tap:12*si,tapMin:4*si,vision:4*si,dawn:8*si,day:s*si,dayMin:10*si,vote:25*si,voteSettle:3*si,silence:Math.min(40,Math.round(s/3))*si,split:Math.min(60,Math.round(s/2))*si}}function bd(n,e){let t=bi[n]?.decks[e];if(!t)throw new Error(`\u6A21\u5F0F ${n} \u4E0D\u652F\u63F4 ${e} \u4EBA`);return[...t]}function Md(n,e){let t=Object.entries(bi[n].moons).filter(([i])=>Cn[i].minPlayers<=e);return t.length?Object.fromEntries(t):{calm:1}}function Sd(n,e){return!Array.isArray(n)||n.length!==e+Fu?`\u9700\u8981 ${e+Fu} \u5F35\u89D2\u8272`:n.some(t=>!Object.hasOwn(ut,t))?"\u6709\u4E0D\u8A8D\u8B58\u7684\u89D2\u8272":n.some(t=>Ut(t))?null:"\u81F3\u5C11\u8981\u6709\u4E00\u96BB\u72FC"}function wd(n){let e=()=>{n.rng=n.rng+1831565813>>>0;let o=n.rng;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296},t=o=>Math.floor(e()*o);return{next:e,int:t,pick:o=>o[t(o.length)],shuffle:o=>{let a=[...o];for(let c=a.length-1;c>0;c--){let l=t(c+1);[a[c],a[l]]=[a[l],a[c]]}return a},weighted:o=>{let a=Object.entries(o),c=e()*a.reduce((l,[,u])=>l+u,0);for(let[l,u]of a)if((c-=u)<0)return l;return a[a.length-1][0]}}}var oT=["\u7B2C\u4E00\u9846\u6708\u77F3","\u7B2C\u4E8C\u9846\u6708\u77F3","\u7B2C\u4E09\u9846\u6708\u77F3"];function Na(n,e){return n.startsWith("c:")?oT[Number(n.slice(2))]:e.find(t=>`p:${t.id}`===n)?.name??"\u67D0\u4EBA"}function b_({role:n,targets:e=[],result:t},i){let s=`\u6211\u662F${ut[n].name}`,r=e.map(l=>Na(l,i)),o=Array.isArray(t)?t:[t],a=o.map(l=>ut[l]?.name),c=a.length>0&&a.every(Boolean);switch(n){case"seer":if(r.length&&c)return`${s}\uFF0C${r.map((l,u)=>`${l}\u662F${a[u]??a[0]}`).join("\uFF0C")}\u3002`;break;case"thief":if(r.length&&c)return`${s}\uFF0C\u6211\u5077\u4E86${r[0]}\uFF0C\u62FF\u5230${a[0]}\u3002`;if(r.length)return`${s}\uFF0C\u6211\u5077\u4E86${r[0]}\u3002`;break;case"trickster":if(r.length===2)return`${s}\uFF0C\u6211\u5C0D\u8ABF\u4E86${r[0]}\u548C${r[1]}\u3002`;break;case"drunk":if(r.length)return`${s}\uFF0C\u6211\u63DB\u4E86${r[0]}\uFF0C\u4E0D\u77E5\u9053\u73FE\u5728\u662F\u8AB0\u3002`;break;case"alchemist":if(r.length===2&&t)return`${s}\uFF0C${r[0]}\u548C${r[1]}${t==="same"?"\u662F\u540C\u4E00\u908A":"\u4E0D\u540C\u908A"}\u3002`;break;case"insomniac":if(c)return o[0]==="insomniac"?`${s}\uFF0C\u5929\u4EAE\u524D\u9084\u662F\u6211\u81EA\u5DF1\u3002`:`\u6211\u539F\u672C\u662F${ut[n].name}\uFF0C\u9192\u4F86\u8B8A\u6210${a[0]}\u3002`;break;case"bellringer":if(Number.isInteger(t))return t===0?`${s}\uFF0C\u6628\u665A\u6C92\u6709\u4EBA\u88AB\u63DB\u904E\u3002`:`${s}\uFF0C\u6628\u665A\u6709${t}\u500B\u4EBA\u88AB\u63DB\u904E\u3002`;break;case"twins":return r.length?`${s}\uFF0C${r[0]}\u662F\u6211\u7684\u53E6\u4E00\u534A\u3002`:`${s}\uFF0C\u53E6\u4E00\u534A\u4E0D\u5728\u5834\u4E0A\u3002`;case"rooster":if(r.length)return`${s}\uFF0C${r[0]}\u662F\u6211\u63ED\u958B\u7684\u3002`;break;default:}return`${s}\u3002`}var M_=n=>[...n].sort((e,t)=>t.name.length-e.name.length),aT=()=>M_([...Object.entries(ut).map(([n,e])=>({id:n,name:e.name})),{id:"werewolf",name:"\u72FC"}]);function cT(n,e,t){let i=[];for(let s of M_(e)){let r=s.name?n.indexOf(s.name):-1;r>=0&&s.id!==t&&i.push({at:r,id:s.id})}for(let s of n.matchAll(/(\d{1,2})\s*號/g)){let r=e[Number(s[1])-1];r&&r.id!==t&&!i.some(o=>o.id===r.id)&&i.push({at:s.index,id:r.id})}return i.sort((s,r)=>s.at-r.at).map(s=>s.id)}function lT(n){return aT().find(e=>n.includes(e.name))?.id??null}function Oa(n,e,t){let i={claim:null,accuse:null,trust:null,asked:[]};for(let s of n.split(/[，。,.!！；;\n]+/)){let r=/[?？嗎呢]/.test(s),o=cT(s,e,t);if(r){i.asked.push(...o);continue}let a=lT(s),c=/不是|不可能是|沒有/.test(s);if(/^我(就|才|真的)?是/.test(s.trim())&&a&&!o.length)i.claim=a;else if(o.length===1){let l=a&&_t(a)==="wolf";l&&c||!c&&/好人|相信|信任/.test(s)||a&&!l&&!c?i.trust=o[0]:(l&&!c||/懷疑|可疑|投|說謊|騙/.test(s))&&(i.accuse=o[0])}}return i}var uT={accuse:["\u6211\u89BA\u5F97{x}\u602A\u602A\u7684\u3002","{x}\uFF0C\u4F60\u5728\u7DCA\u5F35\u4EC0\u9EBC\uFF1F","\u6211\u6703\u76EF\u8457{x}\u3002","\u5927\u5BB6\u770B\u770B{x}\u5427\u3002","{x}\u8AAA\u7684\u8A71\u5C0D\u4E0D\u8D77\u4F86\u3002"],sure:["{x}\u5C31\u662F\u72FC\uFF0C\u76F8\u4FE1\u6211\uFF01","\u6295{x}\uFF0C\u6211\u5F88\u78BA\u5B9A\u3002","\u5225\u88AB{x}\u9A19\u4E86\uFF01"],peace:["\u6211\u89BA\u5F97\u72FC\u4E0D\u5728\u6211\u5011\u4E4B\u4E2D\u3002","\u4ECA\u5929\u4E5F\u8A31\u4E0D\u8A72\u6295\u4EFB\u4F55\u4EBA\u3002","\u5927\u5BB6\u5148\u51B7\u975C\uFF0C\u8AAA\u4E0D\u5B9A\u6C92\u6709\u72FC\u3002"],defend:["\u4E0D\u662F\u6211\uFF0C\u4F60\u770B\u932F\u4EBA\u4E86\u3002","\u4F60\u6025\u8457\u6307\u6211\uFF0C\u624D\u5947\u602A\u5427\u3002","\u6211\u8AAA\u7684\u90FD\u662F\u771F\u7684\u3002","\u6295\u6211\u5C31\u6B63\u4E2D\u72FC\u7684\u4E0B\u61F7\u3002"],answer:["\u6211\u77E5\u9053\u7684\u90FD\u8AAA\u4E86\u3002","\u6211\u4E5F\u9084\u5728\u60F3\u3002","\u5148\u807D\u807D\u5225\u4EBA\u600E\u9EBC\u8AAA\u3002"],goat:["\u55EF\u2026\u2026\u6211\u6628\u665A\u505A\u4E86\u4E00\u4EF6\u58DE\u4E8B\u3002","\u4F60\u5011\u6700\u597D\u5225\u554F\u6211\u3002","\u5982\u679C\u6211\u8AAA\u6211\u662F\u72FC\u5462\uFF1F"],whisper:["\u6211\u4FE1\u4F60\u3002\u4F60\u89BA\u5F97\u662F{x}\u55CE\uFF1F","\u5C0F\u5FC3{x}\u3002","\u7B49\u7B49\u4E00\u8D77\u6295{x}\uFF1F"]};function ar(n,e,t=""){return e.pick(uT[n]).replaceAll("{x}",t)}var hT=1e-5;function Td(n){let e={};for(let t of n.log)if(t.kind==="claim")e[t.from]={role:t.role,targets:t.targets??[],result:t.result};else if(t.kind==="say"&&t.text){let{claim:i}=Oa(t.text,n.players,t.from);i&&e[t.from]?.role!==i&&(e[t.from]={role:i,targets:[]})}return e}function S_(n){let e={};for(let t of n.log){if(t.kind!=="say"||!t.text)continue;let{accuse:i}=Oa(t.text,n.players,t.from);i&&(e[t.from]=i)}for(let t of n.players)t.point&&(e[t.id]=t.point);return e}function fT(n,e,t,i){let s={...n},r=(a,c)=>{!(a in s)||!(c in s)||([s[a],s[c]]=[s[c],s[a]])},o={};for(let a of["thief","trickster","drunk"]){let c=t?.role===a?[[i,t]]:[];for(let[l,u]of Object.entries(e))l!==i&&u.role===a&&n[`p:${l}`]===a&&c.push([l,u]);for(let[l,u]of c){let[h,f]=u.targets;a==="trickster"?h&&f&&(r(h,f),o[h]=o[f]=!0):h&&(r(`p:${l}`,h),o[`p:${l}`]=o[h]=!0)}}return{now:s,moved:Object.keys(o).filter(a=>a.startsWith("p:")).length}}function dT(n,e,t,i){let{role:s,targets:r,result:o}=e,a=Array.isArray(o)?o:[o];switch(s){case"seer":return o==null||r.every((c,l)=>t[c]===(a[l]??a[0]));case"thief":return o==null||t[r[0]]===a[0];case"alchemist":return o==null||r.length<2||_t(t[r[0]])===_t(t[r[1]])==(o==="same");case"twins":return!r.length||t[r[0]]==="twins";case"insomniac":return o==null||i.now[`p:${n}`]===a[0]||"soft";case"bellringer":return o==null||i.moved===o||"soft";default:return!0}}function pT(n,e,t,i,s,r,o){let a=1;for(let[c,l]of Object.entries(t)){if(c===s)continue;let u=n[`p:${c}`],h=l.role===u;if(_t(u)==="wolf")a*=h?.01:.9/o;else if(_t(u)==="scapegoat")a*=Ut(l.role)?.1:.9/o;else if(!h)a*=.12/o;else{let f=dT(c,l,n,r);a*=f===!0?.85:f==="soft"?.3:.03}}for(let c of i)c(n,r)||(a*=hT);return a}function mT(n){let e=[],t=n.players.filter(i=>i.id!==n.me.id).map(i=>`p:${i.id}`);for(let i of n.reveals)i.kind==="pack"||i.kind==="masters"?e.push(s=>t.every(r=>Ut(s[r])===i.targets.includes(r))):i.kind==="partner"?e.push(s=>t.every(r=>s[r]==="twins"===i.targets.includes(r))):i.kind==="compare"?e.push(s=>_t(s[i.targets[0]])===_t(s[i.targets[1]])==(i.value==="same")):i.kind==="self"&&e.push((s,r)=>r.now[i.targets[0]]===i.role||i.role!==n.me.initial);return e}function oo(n,e,{mine:t=!0,steps:i=1500}={}){let s=n.me.id,r=[...n.players.map(p=>`p:${p.id}`),...n.pool.map(p=>p.target)],o=Td(n),a={},c=null;if(t){a[`p:${s}`]=n.me.initial;for(let p of n.reveals)["see","steal","peek","pack"].includes(p.kind)&&Object.assign(a,p.roles);n.me.truth&&(c=n.me.truth)}let l=t?mT(n):[],u=n.reveals.filter(p=>p.kind==="crow");for(let p of u)l.push((y,w)=>w.now[p.targets[0]]===p.role||p.role==="drunk"&&y[p.targets[0]]!=="drunk");let h=[...n.deck];for(let p of Object.values(a)){let y=h.indexOf(p);y>=0&&h.splice(y,1)}let f=r.filter(p=>!(p in a)),d=new Set(n.deck).size,m={...a};e.shuffle(h).forEach((p,y)=>{f[y]&&(m[f[y]]=p)});let v=()=>{let p=fT(m,o,c,s);return{after:p,w:pT(m,n,o,l,s,p,d)}},g=v(),_={},x={},A={},b=0,T=0,M=Math.floor(i/4);for(let p=0;p<i;p++){if(f.length>1){let w=e.pick(f),S=e.pick(f);if(m[w]!==m[S]){[m[w],m[S]]=[m[S],m[w]];let R=v();e.next()<R.w/g.w?g=R:[m[w],m[S]]=[m[S],m[w]]}}if(p<M)continue;T++;let y=!1;for(let w of n.players){let S=g.after.now[`p:${w.id}`];Ut(S)&&(_[w.id]=(_[w.id]??0)+1,y=!0),S==="scapegoat"&&(x[w.id]=(x[w.id]??0)+1),w.id===s&&(A[_t(S)]=(A[_t(S)]??0)+1)}y||b++}for(let p of[_,x,A])for(let y of Object.keys(p))p[y]/=T;return{wolf:_,goat:x,self:A,clear:b/T,claims:o}}var ao=1e3,cr=n=>`p:${n}`,T_=(n,e,t)=>e+n.next()*(t-e);function E_(n){return Math.min(1/0,...Object.values(n.bots??{}).flatMap(e=>e.plan.map(t=>t.at)))}function Rd(n,e,t,i){n.bots??={};for(let s of n.players){if(i&&!i.includes(s.id))continue;if(!s.isBot){delete n.bots[s.id];continue}let r=n.bots[s.id]??={plan:[],replies:0};n.phase==="deal"&&(r.replies=0,r.story=null),r.plan=[];let o=(c,l,u)=>r.plan.push({what:c,at:t+T_(e,l,u)}),a=n.endsAt===null?0:n.endsAt-t;n.phase==="night"&&n.step.kind==="tap"&&o("tap",1.5*ao,Math.min(6*ao,a*.6)),n.phase==="day"&&(o("claim",a*.05,a*.4),o("accuse",a*.45,a*.7),o("accuse",a*.75,a*.92),e.next()<.35&&o("whisper",a*.4,a*.8)),n.phase==="vote"&&o("vote",2*ao,Math.min(12*ao,a*.7)),r.plan.sort((c,l)=>c.at-l.at)}}function A_(n,e,t,i,s){let r=!1,o=Math.min(t,n.endsAt??t);for(let[a,c]of Object.entries(n.bots??{})){if(!c.plan.length||c.plan[0].at>o)continue;let{what:l,at:u,...h}=c.plan.shift();r=!0;let f={view:s(n,a,u),rng:e,bot:c,id:a,do:d=>i(a,d,u),detail:h};C_[l](f)==="later"&&(c.plan.push({what:l,...h,at:u+5*ao}),c.plan.sort((d,m)=>d.at-m.at))}return r}function zu(n,e,t,i){if(n.phase!=="day"||!t.text)return;let s=n.players.find(a=>a.id===t.from);if(!s||s.isBot)return;let{accuse:r,asked:o}=Oa(t.text,n.players,t.from);for(let a of n.players){if(!a.isBot||t.hears&&!t.hears.includes(a.id)||t.to&&t.to!==a.id)continue;let c=n.bots[a.id],l=r===a.id?"defend":o.includes(a.id)||t.to===a.id?"answer":null;!l||c.replies>=3||(c.replies++,c.plan.push({what:"reply",kind:l,to:t.to?t.from:null,at:i+T_(e,2,5)*ao}),c.plan.sort((u,h)=>u.at-h.at))}}var Ad=n=>n.players.filter(e=>e.id!==n.me.id),w_=(n,e)=>Na(cr(e),n.players);function Bu(n,e){if(n.me.initial==="drunk"&&n.me.role==="drunk")return"village";let t=Object.entries(e.self).sort((i,s)=>s[1]-i[1])[0];return t[1]>.6?t[0]:_t(n.me.role)}var C_={tap({view:n,rng:e,do:t}){let{ability:i,targets:s}=n.prompt;t({type:"pick",targets:[gT(n,i,s,e)]})},claim({view:n,rng:e,bot:t,do:i}){if(!n.comms.canText)return"later";let s=oo(n,e,{steps:600}),r=Bu(n,s);t.story=r==="village"?n.me.truth:_T(n,r,s,e),r==="scapegoat"&&e.next()<.6&&i({type:"say",text:ar("goat",e)}),i(t.story)},accuse({view:n,rng:e,do:t}){let i=oo(n,e),s=Bu(n,i),r=Ed(n,s,i,e),o=r?i.wolf[r]??0:0,a=n.comms.canText;if(!r||s==="village"&&o<.3){a&&s==="village"&&i.clear>.5&&t({type:"say",text:ar("peace",e)});return}n.players.find(c=>c.id===n.me.id).point!==r&&t({type:"point",target:cr(r)}),a&&e.next()<.6&&t({type:"say",text:ar(o>.75?"sure":"accuse",e,w_(n,r))})},whisper({view:n,rng:e,do:t}){if(!n.comms.whispersLeft||!n.comms.audience.length)return;let i=oo(n,e,{steps:800}),s=Ed(n,Bu(n,i),i,e),r=n.comms.audience.filter(a=>a!==s);if(!s||!r.length)return;let o=r.sort((a,c)=>(i.wolf[a]??0)-(i.wolf[c]??0))[0];t({type:"whisper",to:o,text:ar("whisper",e,w_(n,s))})},reply({view:n,rng:e,bot:t,detail:i,do:s}){if(!n.comms.canText)return;if(i.to&&n.comms.whispersLeft&&n.comms.audience.includes(i.to)){s({type:"whisper",to:i.to,text:ar("answer",e)});return}Td(n)[n.me.id]?s({type:"say",text:ar(i.kind,e)}):(C_.claim({view:n,rng:e,bot:t,do:s}),t.plan=t.plan.filter(o=>o.what!=="claim"))},vote({view:n,rng:e,do:t}){let i=oo(n,e,{steps:2500}),s=Bu(n,i),r=Ed(n,s,i,e),o=s==="village"&&(!r||i.clear>.5);t({type:"pick",targets:[o?ii:r?cr(r):ii]})}};function gT(n,e,t,i){let s=n.reveals.filter(c=>c.kind==="pack"||c.kind==="masters").flatMap(c=>c.targets),r=t.filter(c=>!s.includes(c)),o=t.filter(c=>c.startsWith("c:")),a=t.filter(c=>c.startsWith("p:"));if(e==="see")return i.pick(i.next()<.7||!o.length?a:o);if(["sniff","hush","omen","lantern"].includes(e)&&r.length)return i.pick(r);if(e==="suspect"){let c=t.filter(u=>{let h=n.players.find(f=>cr(f.id)===u)?.known;return!h||Ut(h)}),l=c.filter(u=>Ut(n.players.find(h=>cr(h.id)===u).known??"villager"));return i.pick(l.length?l:c.length?c:t)}return i.pick(t)}function Ed(n,e,t,i){let s=S_(n),r={};for(let[u,h]of Object.entries(s))u!==n.me.id&&(r[h]=(r[h]??0)+(1-(t.wolf[u]??0)));let o=n.players.length,a=Ad(n).map(u=>u.id),c;if(e==="village")c=u=>(t.wolf[u]??0)-.8*(t.goat[u]??0)+.5*(r[u]??0)/o;else if(e==="wolf"){let u=oo(n,i,{mine:!1,steps:800});c=h=>(u.wolf[h]??0)+(r[h]??0)/o-3*(t.wolf[h]??0)-(t.goat[h]??0)}else c=()=>i.next();let l=a.map(u=>[c(u)+i.next()*.04,u]).sort((u,h)=>h[0]-u[0]);return e==="wolf"&&(t.wolf[l[0][1]]??0)>.9?null:l[0][1]}function _T(n,e,t,i){let s=n.me;if(e==="wolf"&&_t(s.initial)==="village"&&s.truth){let h={...s.truth};return s.initial==="thief"&&(h.result=Cd(n,i)),s.initial==="insomniac"&&(h.result="insomniac"),h}let r={};for(let h of Object.values(t.claims))r[h.role]=(r[h.role]??0)+1;let o={};for(let h of n.deck)o[h]=(o[h]??0)+1;let a=n.pool.map(h=>h.known).filter(h=>h&&_t(h)==="village"),c=Object.keys(o).filter(h=>_t(h)==="village"&&!["twins","rooster"].includes(h)&&(r[h]??0)<o[h]),l=c.filter(h=>a.includes(h)),u=l.length?i.pick(l):c.length?i.pick(c):i.pick(n.deck.filter(h=>_t(h)==="village"));return{type:"claim",role:u,...xT(n,u,t,i)}}function Cd(n,e){let t=n.deck.filter(i=>_t(i)==="village"&&!["twins","rooster","thief"].includes(i));return t.length?e.pick(t):"villager"}function xT(n,e,t,i){let s=i.shuffle(Ad(n).filter(o=>(t.wolf[o.id]??0)<.8).map(o=>cr(o.id))),r=s.length?s:Ad(n).map(o=>cr(o.id));switch(e){case"seer":{let o=n.pool.find(u=>u.known);if(o&&i.next()<.5)return{targets:[o.target],result:o.known};let a=r[0],c=t.claims[a.slice(2)]?.role,l=i.next()<.45;return{targets:[a],result:l?n.deck.find(Ut):c&&_t(c)==="village"?c:Cd(n,i)}}case"thief":{let o=t.claims[r[0].slice(2)]?.role;return{targets:[r[0]],result:o&&_t(o)==="village"?o:Cd(n,i)}}case"trickster":return r.length>1?{targets:r.slice(0,2)}:{targets:[]};case"drunk":return{targets:[i.pick(n.pool).target]};case"insomniac":return{targets:[],result:"insomniac"};case"bellringer":return{targets:[],result:i.int(3)};case"alchemist":return r.length>1?{targets:r.slice(0,2),result:i.pick(["same","different"])}:{targets:[]};default:return{targets:[]}}}var k_=1,vT=200,yT=400,ss=["c:0","c:1","c:2"],bT={village:2,wolf:3,scapegoat:4},MT=["day","vote","result"],Ft=n=>({ok:!1,error:n}),is={ok:!0},rt=n=>`p:${n}`,co=n=>n.slice(2);function kd({players:n,mode:e=or,moon:t="random",seed:i=1,deck:s,scores:r={}}){if(!Object.hasOwn(bi,e))throw new Error(`\u6C92\u6709\u9019\u500B\u6A21\u5F0F\uFF1A${e}`);let o=n.length;if(o<so||o>ro)throw new Error(`\u9700\u8981 ${so} \u5230 ${ro} \u4EBA`);if(new Set(n.map(h=>h.id)).size!==o)throw new Error("\u73A9\u5BB6\u4EE3\u865F\u91CD\u8907");let a=s?[...s]:bd(e,o),c=Sd(a,o);if(c)throw new Error(c);if(t!=="random"&&!Object.hasOwn(Cn,t))throw new Error(`\u6C92\u6709\u9019\u500B\u6708\u76F8\uFF1A${t}`);let l={v:k_,rng:i>>>0,mode:e,deck:a,scores:{...r},phase:"lobby"},u=wd(l);return t==="random"?l.moon=u.weighted(Md(e,o)):l.moon=Cn[t].minPlayers<=o?t:"calm",l.players=n.map(({id:h,name:f,isBot:d})=>({id:h,name:f,isBot:!!d})),L_(l)}function Ld(n){let e=typeof n=="string"?JSON.parse(n):structuredClone(n);if(e?.v!==k_)throw new Error("\u5B58\u6A94\u7248\u672C\u4E0D\u7B26");return L_(e)}function L_(n){let e=wd(n),t={start(i){ST(n,e,i)},act(i,s,r){return t.tick(r),P_(n,e,i,s,r)},tick(i){let s=!1;for(let r=0;r<500;r++){let o=A_(n,e,i,(c,l,u)=>P_(n,e,c,l,u),I_),a=ET(n,e,i);if(!o&&!a)break;s=!0}return s},viewFor:(i,s)=>I_(n,i,s),setBot(i,s,r){let o=Dd(n,i);!o||o.isBot===!!s||(o.isBot=!!s,n.phase!=="lobby"&&Rd(n,e,r,[i]))},nextWake(){return Math.min(n.endsAt??1/0,E_(n))},serialize:()=>JSON.stringify(n)};return t}var Dd=(n,e)=>n.players.find(t=>t.id===e),Rs=(n,e)=>Object.fromEntries(n.players.map(t=>[t.id,e(t)]));function Cs(n,e,t,i,s,r=null){n.phase=t,n.step=r,n.since=i,n.endsAt=s===null?null:i+s,n.done={},Rd(n,e,i)}function ST(n,e,t){n.times=y_(n.mode,n.moon,n.players.length);let i=wT(n,e);n.dealt=i,n.now=structuredClone(i),n.role=Rs(n,s=>i[rt(s.id)]),n.taps=Rs(n,()=>[]),n.known=Rs(n,()=>({})),n.reveals=Rs(n,()=>[]),n.shown={},n.lanterns={},n.point={},n.ready={},n.votes={},n.whispered={},n.log=[],n.nextLog=1,n.swaps=[],n.silenced=[],n.fires=null,n.result=null,Cs(n,e,"deal",t,n.times.deal)}function wT(n,e){let t=[...n.players.map(s=>rt(s.id)),...ss],i=e.shuffle(n.deck);return bi[n.mode].coop&&n.players.some(s=>s.isBot)&&(i=TT(n,e)),Object.fromEntries(t.map((s,r)=>[s,i[r]]))}function TT(n,e){let t=e.shuffle(n.deck.filter(u=>_t(u)==="village")),i=e.shuffle(n.deck.filter(Ut)),s=n.players.filter(u=>!u.isBot);if(t.length<s.length)return e.shuffle(n.deck);let r=t.slice(0,s.length),o=i[0],a=e.shuffle([...t.slice(s.length),...i.slice(1),...n.deck.filter(u=>!Ut(u)&&_t(u)!=="village")]),c=n.players.filter(u=>u.isBot),l=e.shuffle([o,...a.splice(0,c.length-1)]);return[...n.players.map(u=>u.isBot?l.pop():r.pop()),...a]}function ET(n,e,t){if(n.phase==="lobby"||n.phase==="result"||!AT(n,t))return!1;let i=Math.min(t,n.endsAt),s=n.times,r=n.step;switch(n.phase){case"deal":CT(n),Cs(n,e,"night",i,s.open,{index:0,total:rr,kind:"open"});break;case"night":if(r.kind==="tap")PT(n,e,r.index),Cs(n,e,"night",i,s.vision,{...r,kind:"vision"});else{let o=r.kind==="open"?0:r.index+1;o<rr?Cs(n,e,"night",i,s.tap,{index:o,total:rr,kind:"tap"}):(kT(n,e,i),Cs(n,e,"dawn",i,s.dawn))}break;case"dawn":LT(n,e,i),Cs(n,e,"day",i,s.day);break;case"day":n.fires=null,n.silenced=[],Cs(n,e,"vote",i,s.vote);break;case"vote":UT(n),Cs(n,e,"result",i,null);break;default:throw new Error(`\u672A\u77E5\u968E\u6BB5\uFF1A${n.phase}`)}return!0}function AT(n,e){if(e>=n.endsAt)return!0;let t=i=>n.players.every(s=>s.id in i);if(n.phase==="night"&&n.step.kind==="tap")return t(n.done)&&e>=n.since+n.times.tapMin;if(n.phase==="vote")return t(n.done)&&e>=n.touched+n.times.voteSettle;if(n.phase==="day"){let i=n.players.filter(s=>!s.isBot);return i.length>0&&i.every(s=>n.ready[s.id])&&e>=n.since+n.times.dayMin}return!1}var D_=n=>n.players.filter(e=>Ut(n.dealt[rt(e.id)])).map(e=>e.id),N_=(n,e)=>{let t=D_(n);return t.length===1&&t[0]===e};function Zn(n,e,t){let s={step:n.step?.kind==="tap"?n.step.index+1:n.phase==="night"?rr+1:0,targets:[],...t};if(s.roles){Object.assign(n.known[e],s.roles);let r=Object.values(s.roles);r.length===1&&([s.role]=r)}n.reveals[e].push(s)}function CT(n){let e=D_(n),t=i=>Object.fromEntries(i.map(s=>[rt(s),n.dealt[rt(s)]]));for(let{id:i}of n.players){let s=n.dealt[rt(i)],r=e.filter(a=>a!==i),o=n.players.filter(a=>a.id!==i&&n.dealt[rt(a.id)]==="twins").map(a=>a.id);Ut(s)?Zn(n,i,{kind:"pack",targets:r.map(rt),roles:t(r)}):s==="minion"?Zn(n,i,{kind:"masters",targets:e.map(rt),roles:t(e)}):s==="twins"?Zn(n,i,{kind:"partner",targets:o.map(rt),roles:t(o)}):Zn(n,i,{kind:"calm"})}}var Ba=(n,e)=>yd(n.dealt[rt(e)],n.step.index,N_(n,e));function RT(n,e){let t=m_(Ba(n,e)),i=Ba(n,e)==="swap"||Ba(n,e)==="compare"?n.taps[e].filter(Boolean):[];return[...t.includes("p")?n.players.filter(s=>s.id!==e).map(s=>rt(s.id)):[],...t.includes("c")?ss:[]].filter(s=>!i.includes(s))}function PT(n,e,t){for(let{id:i}of n.players){i in n.done||(n.taps[i][t]=null);let s=Ba(n,i),r=n.taps[i][t],o=a=>Object.fromEntries(a.map(c=>[c,n.dealt[c]]));if(s==="sink"&&!r&&(n.taps[i][t]=e.pick(ss)),s==="lantern"&&r&&(n.lanterns[co(r)]=(n.lanterns[co(r)]??0)+1),r&&s==="see"){let a=r.startsWith("c:")?[r,ss[(ss.indexOf(r)+1)%Fu]]:[r];Zn(n,i,{kind:"see",targets:a,roles:o(a)})}else if(r&&s==="peek")Zn(n,i,{kind:"peek",targets:[r],roles:o([r])});else if(r&&s==="steal")Zn(n,i,{kind:"steal",targets:[r],roles:o([r])}),n.role[i]=n.dealt[r],n.known[i][r]="thief";else if(s==="compare"&&t===1&&r&&n.taps[i][0]){let a=[n.taps[i][0],r];Zn(n,i,{kind:"compare",targets:a,value:_t(n.dealt[a[0]])===_t(n.dealt[a[1]])?"same":"different"})}else Zn(n,i,{kind:"calm"})}}function IT(n,e,t,i){[n.now[t],n.now[i]]=[n.now[i],n.now[t]],n.swaps.push({by:e,a:t,b:i})}var Ua=(n,e)=>n.players.filter(t=>n.dealt[rt(t.id)]===e).map(t=>t.id);function kT(n,e,t){let i=Object.fromEntries(Object.keys(n.dealt).map(a=>[a,a])),s=(a,c,l)=>{IT(n,a,c,l),[i[c],i[l]]=[i[l],i[c]]};for(let a of Ua(n,"thief"))n.taps[a][0]&&s(a,rt(a),n.taps[a][0]);for(let a of Ua(n,"trickster"))n.taps[a][0]&&n.taps[a][1]&&s(a,n.taps[a][0],n.taps[a][1]);for(let a of Ua(n,"drunk"))s(a,rt(a),n.taps[a][0]);let r=n.players.filter(a=>i[rt(a.id)]!==rt(a.id)).length;for(let{id:a}of n.players){let c=n.dealt[rt(a)];c==="insomniac"?(n.role[a]=n.now[rt(a)],Zn(n,a,{kind:"self",targets:[rt(a)],role:n.role[a]})):c==="bellringer"?Zn(n,a,{kind:"bells",value:r}):Zn(n,a,{kind:"calm"})}let o=a=>{if(!n.shown[a]){n.shown[a]=n.now[a];for(let{id:c}of n.players)Zn(n,c,{kind:"crow",targets:[a],roles:{[a]:n.now[a]}});DT(n,t,`${Na(a,n.players)}\u4EAE\u4E86\uFF1A${ut[n.now[a]].name}`)}};for(let a of Ua(n,"rooster"))n.taps[a][0]&&o(n.taps[a][0]);if(n.moon==="bright"&&o(e.pick(ss.filter(a=>!n.shown[a]))),n.moon==="mirror"){let[a,c]=e.shuffle(n.players);s("moon",rt(a.id),rt(c.id))}for(let a of Ua(n,"hushwolf"))n.taps[a][0]&&n.silenced.push(co(n.taps[a][0]))}function LT(n,e,t){if(n.silencedUntil=t+n.times.silence,n.moon==="twinfires"){let i=e.shuffle(n.players);n.fires=Object.fromEntries(i.map((s,r)=>[s.id,r%2])),n.splitUntil=t+n.times.split}}var Vu=(n,e,t)=>n.phase==="day"&&n.fires&&t<n.splitUntil?n.fires[e]:null,O_=(n,e,t)=>n.phase==="dawn"&&n.silenced.includes(e)||n.phase==="day"&&n.silenced.includes(e)&&t<n.silencedUntil,lr=(n,e,t)=>MT.includes(n.phase)&&!O_(n,e,t);function Gu(n,e,t){let i=Vu(n,e,t);return n.players.filter(s=>s.id!==e&&Vu(n,s.id,t)===i).map(s=>s.id)}function Fa(n,e,t,i){return n.log.push({id:n.nextLog++,at:e,...t,...i?{hears:i}:{}}),n.log.length>yT&&n.log.shift(),n.log[n.log.length-1]}var DT=(n,e,t)=>Fa(n,e,{from:null,kind:"system",text:t});function Hu(n,e,t){return Vu(n,e,t)===null?null:[e,...Gu(n,e,t)]}var R_=n=>typeof n=="string"?n.trim().slice(0,vT):"";function P_(n,e,t,i,s){if(!Dd(n,t))return Ft("no-player");let r=Object.hasOwn(Pd,i?.type??"")?Pd[i.type]:null;return r?r(n,t,i,s,e):Ft("bad-action")}function NT(n){return Array.isArray(n.targets)&&n.targets.length===1?n.targets[0]:null}var Pd={pick(n,e,t,i){let s=NT(t);if(n.phase==="day")return s?Pd.point(n,e,{target:s}):Ft("bad-target");let r=Id(n,e);return!r||r.max===0?Ft("not-now"):r.done&&n.phase!=="vote"?Ft("done"):r.targets.includes(s)?(n.phase==="vote"?n.votes[e]=s===ii?ii:co(s):n.taps[e][n.step.index]=s,n.done[e]=!0,n.touched=i,is):Ft("bad-target")},skip(n,e,t,i){let s=Id(n,e);return!s?.canSkip||s.done&&n.phase!=="vote"?Ft("not-now"):(n.phase==="vote"?n.votes[e]=ii:n.taps[e][n.step.index]=null,n.done[e]=!0,n.touched=i,is)},ready(n,e){return n.phase!=="day"?Ft("not-now"):(n.ready[e]=!n.ready[e],is)},point(n,e,{target:t}){return n.phase!=="day"?Ft("not-now"):t==null?(delete n.point[e],is):n.players.some(i=>i.id!==e&&rt(i.id)===t)?(n.point[e]===t?delete n.point[e]:n.point[e]=t,is):Ft("bad-target")},say(n,e,t,i,s){if(!lr(n,e,i))return Ft("silenced");let r=R_(t.text);if(!r)return Ft("empty");let o=Fa(n,i,{from:e,kind:"say",text:r},Hu(n,e,i));return zu(n,s,o,i),is},claim(n,e,t,i,s){if(!lr(n,e,i))return Ft("silenced");let r=OT(n,t);if(!r)return Ft("bad-claim");let o=Fa(n,i,{from:e,kind:"claim",...r,text:b_(r,n.players)},Hu(n,e,i));return zu(n,s,o,i),is},whisper(n,e,t,i,s){if(n.phase!=="day"||!lr(n,e,i))return Ft("not-now");if(n.whispered[e])return Ft("used");if(!Gu(n,e,i).includes(t.to))return Ft("bad-target");let r=R_(t.text);if(!r)return Ft("empty");n.whispered[e]=!0;let o=Fa(n,i,{from:e,kind:"whisper",to:t.to,text:r},Hu(n,e,i));return zu(n,s,o,i),is},clip(n,e,t,i){if(!lr(n,e,i))return Ft("silenced");if(typeof t.clipId!="string"||!t.clipId||t.clipId.length>80)return Ft("bad-clip");let s=Math.min(15e3,Math.max(0,Number(t.ms)||0)),r={from:e,kind:"clip",clipId:t.clipId,ms:s};if(t.to!==void 0&&t.to!==null){if(n.phase!=="day"||n.whispered[e])return Ft("used");if(!Gu(n,e,i).includes(t.to))return Ft("bad-target");n.whispered[e]=!0,r.to=t.to}return Fa(n,i,r,Hu(n,e,i)),is}};function OT(n,{role:e,target:t,targets:i=t?[t]:[],result:s}){if(!n.deck.includes(e))return null;let r=[...n.players.map(c=>rt(c.id)),...ss];if(!Array.isArray(i)||i.length>2||i.some(c=>!r.includes(c)))return null;let o=c=>typeof c=="string"&&Object.hasOwn(ut,c);return s==null||s==="same"||s==="different"||o(s)||Number.isInteger(s)&&s>=0&&s<=n.players.length||Array.isArray(s)&&s.length>0&&s.length<=2&&s.every(o)?{role:e,targets:[...i],...i.length?{target:i[0]}:{},...s!=null?{result:s}:{}}:null}function UT(n){let e=Rs(n,h=>n.now[rt(h.id)]),t=Rs(n,h=>n.votes[h.id]??null),{tally:i,peace:s,out:r,shots:o}=g_(t,e,n.moon),{teams:a,winners:c}=__(e,r),l=Rs(n,()=>0);for(let h of c)l[h]+=bT[_t(e[h])];let u={};for(let{id:h}of n.players)for(let f=0;f<rr;f++){let d=yd(n.dealt[rt(h)],f,N_(n,h)),m=n.taps[h][f];if(!m||!["suspect","sniff","omen"].includes(d))continue;let v=d==="suspect"?Ut(n.dealt[m]):d==="sniff"?p_.includes(n.dealt[m]):r.includes(co(m));(u[h]??=[]).push({kind:d,target:m,hit:v}),v&&(l[h]+=1)}for(let[h,f]of Object.entries(l))n.scores[h]=(n.scores[h]??0)+f;n.result={winners:a,winnerIds:c,out:r,votes:t,tally:i,peace:s,shots:o,final:e,initial:Rs(n,h=>n.dealt[rt(h.id)]),pool:ss.map(h=>n.now[h]),swaps:n.swaps,hunches:u,gained:l,scores:{...n.scores},awards:FT(n,{final:e,votes:t,tally:i,out:r,winners:c,hunches:u})}}function FT(n,{final:e,votes:t,tally:i,out:s,winners:r,hunches:o}){let a=[],c=(u,h,f)=>{f&&a.push({id:u,name:h,player:f})},l=u=>{let h=n.players.map(f=>[u(f.id),f.id]).sort((f,d)=>d[0]-f[0]);return h[0][0]>0&&h[0][0]>h[1][0]?h[0][1]:null};return c("oracle","\u76F4\u89BA\u6700\u6E96",l(u=>(o[u]??[]).filter(h=>h.hit).length)),c("target","\u773E\u77E2\u4E4B\u7684",l(u=>i[u]??0)),c("liar","\u6700\u4F73\u6F14\u6280",l(u=>Ut(e[u])&&r.includes(u)&&!i[u]?1:0)),c("hawk","\u4E00\u7968\u547D\u4E2D",l(u=>Ut(e[t[u]]??"villager")&&s.includes(t[u])&&!Ut(e[u])?1:0)),c("dizzy","\u63DB\u4E86\u53C8\u63DB",l(u=>n.swaps.filter(h=>h.a===rt(u)||h.b===rt(u)).length-1)),a}function Id(n,e){let t=e in n.done,i=n.players.filter(r=>r.id!==e).map(r=>rt(r.id)),s={ability:"look",targets:[],min:0,max:0,canSkip:!1,done:!1,picked:[]};switch(n.phase){case"deal":case"dawn":return s;case"night":{if(n.step.kind!=="tap")return s;let r=n.taps[e][n.step.index];return{ability:Ba(n,e),targets:RT(n,e),min:1,max:1,canSkip:!0,done:t,picked:r?[r]:[]}}case"day":return{ability:"point",targets:i,min:1,max:1,canSkip:!1,done:!1,picked:n.point[e]?[n.point[e]]:[]};case"vote":{let r=n.votes[e];return{ability:"vote",targets:[...i,ii],min:1,max:1,canSkip:!0,done:t,picked:r?[r===ii?ii:rt(r)]:[]}}default:return null}}function BT(n,e){let t=n.dealt[rt(e)],i={type:"claim",role:t,targets:[]},[s,r]=n.taps[e],o=c=>n.reveals[e].find(l=>l.kind===c),a=c=>{c&&(i.targets=c.targets,i.result=c.targets.map(l=>c.roles[l]))};if(t==="seer")a(o("see"));else if(t==="thief")a(o("steal"));else if(t==="trickster"&&s&&r)i.targets=[s,r];else if((t==="drunk"||t==="rooster")&&s)i.targets=[s];else if(t==="twins")i.targets=o("partner")?.targets??[];else if(t==="insomniac")i.result=o("self")?.role;else if(t==="bellringer")i.result=o("bells")?.value;else if(t==="alchemist"){let c=o("compare");c&&(i.targets=c.targets,i.result=c.value)}return i.result===void 0&&delete i.result,i}function zT(n,e){let t=[];for(let{hears:i,...s}of n.log)if(!(i&&!i.includes(e)&&!s.to))if(s.to&&s.to!==e&&s.from!==e){let{text:r,clipId:o,ms:a,...c}=s;t.push(c)}else t.push(s);return t}function I_(n,e,t){if(!Dd(n,e)||n.phase==="lobby")return null;let i=zT(n,e),s={};for(let l of i)l.kind==="claim"&&(s[l.from]=l.role);let r=n.phase==="result",o=["dawn","day","vote","result"].includes(n.phase),a={...n.known[e],...n.shown},c=l=>O_(n,l,t);return structuredClone({phase:n.phase,now:t,since:n.since,endsAt:n.endsAt,step:n.step,mode:n.mode,moon:n.moon,me:{id:e,role:n.role[e],initial:n.dealt[rt(e)],team:_t(n.role[e]),truth:o?BT(n,e):null},deck:n.deck,players:n.players.map(l=>({id:l.id,name:l.name,isBot:l.isBot,known:a[rt(l.id)]??null,claim:s[l.id]??null,silenced:c(l.id),silencedUntil:c(l.id)?n.silencedUntil??null:null,ready:!!n.ready[l.id],voted:n.phase==="vote"&&l.id in n.done,fire:Vu(n,l.id,t),lanterns:o?n.lanterns[l.id]??0:null,point:n.point[l.id]?co(n.point[l.id]):null})),pool:ss.map(l=>({target:l,known:a[l]??null,open:l in n.shown})),prompt:Id(n,e),reveals:n.reveals[e],comms:{canText:lr(n,e,t),canVoice:lr(n,e,t),audience:lr(n,e,t)?Gu(n,e,t):[],whispersLeft:n.phase==="day"&&!n.whispered[e]?1:0},log:i,result:r?n.result:null})}function B_(n){let{state:e}=n,t=e.view?.phase??(e.room?"lobby":"home"),[i,s]=hn(null);Yn(()=>s(o=>o==="roles"?o:null),[t]),Yn(()=>n.scene.setCalm(!!i),[i]);let r={...n,phase:t,sheet:i,setSheet:s};return re`
    ${e.room&&re`<${qT} ...${r} />`}
    ${t==="home"&&re`<${VT} ...${r} />`}
    ${t==="lobby"&&re`<${GT} ...${r} />`}
    ${e.view&&re`<${JT} ...${r} />`}
    ${i==="chat"&&re`<${aE} ...${r} />`}
    ${e.net?.error&&re`<${HT} text=${e.net.error} />`}
    ${e.net?.status==="connecting"&&re`<div class="wait" role="status" aria-label="連線中"><i></i></div>`}`}function HT({text:n}){let[e,t]=hn(!0);return Yn(()=>{t(!0);let i=setTimeout(()=>t(!1),5e3);return()=>clearTimeout(i)},[n]),e&&re`<div class="toast" role="alert">${n}</div>`}function VT({state:n,dispatch:e}){let t=n.inviteCode,[i,s]=hn(n.profile?.name??""),[r,o]=hn(!1),[a,c]=hn(""),l=i.trim()||"\u6751\u6C11",u=h=>h&&e({type:"join",name:l,code:h.trim().toUpperCase()});return re`<div class="home">
    <h1 class="logo" aria-label="月蝕村">${[..."\u6708\u8755\u6751"].map((h,f)=>re`<span style=${`--i:${f}`}>${h}</span>`)}</h1>
    <div class="home-foot">
      ${r?re`<form class="code-in" onSubmit=${h=>{h.preventDefault(),u(a)}}>
            <button type="button" class="mini" aria-label="返回" onClick=${()=>o(!1)}><${dt} name="close" /></button>
            <input autofocus value=${a} onInput=${h=>c(h.target.value)} placeholder="房號" aria-label="房號" autocapitalize="characters" autocomplete="off" spellcheck=${!1} maxlength="12" />
            <button class="mini go" aria-label="進村"><${dt} name="door" /></button>
          </form>`:re`<label class="name-in"><${dt} name="person" /><input value=${i} onInput=${h=>s(h.target.value)} placeholder="你的名字" aria-label="你的名字" maxlength="8" autocomplete="nickname" /></label>
          <div class="row">
            ${t?re`<${Tt} name="door" label="進村" show size="xl" class="main" guide="join" onClick=${()=>u(t)} />`:re`<${Tt} name="play" label="自己玩" show size="lg" guide="solo" onClick=${()=>e({type:"solo",name:l})} />
                <${Tt} name="fire" label="開房間" show size="xl" class="main" guide="create" onClick=${()=>e({type:"create",name:l})} />
                <${Tt} name="door" label="加入" show size="lg" guide="join" onClick=${()=>o(!0)} />`}
          </div>`}
    </div>
    <${Tt} name="help" label="怎麼玩" show class="corner" size="sm" guide="guide" onClick=${()=>e({type:"guide"})} />
  </div>`}function GT({state:n,dispatch:e,sheet:t,setSheet:i,scene:s}){let{room:r}=n,o=r.hostId===r.me,a=r.players.length>=3,c=async()=>{if(matchMedia("(pointer: coarse)").matches&&navigator.share&&!r.together)try{await navigator.share({title:"\u6708\u8755\u6751",url:r.invite});return}catch(l){if(l.name==="AbortError")return}i("invite")};return re`
    <div class="top">
      <${Tt} name="close" label="離開" show size="sm" onClick=${()=>e({type:"leave"})} />
      ${r.code&&re`<button type="button" class="code" onClick=${()=>i("invite")} aria-label=${`\u623F\u865F ${r.code}\uFF0C\u958B\u555F\u9080\u8ACB`}>${r.code}</button>`}
      ${o?re`<${Tt} name="gear" label="設定" show size="sm" onClick=${()=>i("setup")} />`:re`<span class="gap"></span>`}
    </div>
    <div class="dock">
      <${Tt} name="invite" label="邀請" show guide="invite" onClick=${c} />
      ${o?a?re`<${Tt} name="play" label="開始" show size="xl" class="main pulse" guide="start" onClick=${()=>e({type:"start"})} />`:re`<${Tt} name="bot" label="加電腦" show size="xl" class="main" onClick=${()=>e({type:"addBot"})} />`:re`<${Tt} name="chat" label="說話" show size="xl" guide="chat" onClick=${()=>i("chat")} />`}
      ${o&&a?re`<${Tt} name="bot" label="加電腦" show onClick=${()=>e({type:"addBot"})} />`:re`<${Wu} state=${n} dispatch=${e} show />`}
    </div>
    <div class="side">
      ${o&&re`<${Tt} name="chat" label="文字聊天" show size="sm" guide="chat" onClick=${()=>i("chat")} />`}
      ${o&&a&&re`<${Wu} state=${n} dispatch=${e} size="sm" show />`}
      <${H_} state=${n} dispatch=${e} />
      <${z_} scene=${s} />
    </div>
    ${t==="invite"&&re`<${WT} room=${r} close=${()=>i(null)} />`}
    ${t==="setup"&&re`<${XT} room=${r} dispatch=${e} close=${()=>i(null)} />`}`}function z_({scene:n}){let[e,t]=hn(!1);return Yn(()=>n.onFrame(()=>t(n.shot==="walk")),[n]),e&&re`<${Tt} name="fire" label="回到營火" show size="sm" class="warm" onClick=${()=>n.setShot("ring")} />`}function Wu({state:n,dispatch:e,size:t="",show:i,off:s}){let{mic:r,denied:o}=n.voice;return re`<${Tt} name=${r&&!s?"mic":"micOff"} label=${o?"\u9EA5\u514B\u98A8\u88AB\u64CB\u4F4F\u4E86":"\u901A\u8A71"} show=${i} size=${t} on=${r&&!s} class=${o?"denied":""} disabled=${s}
    guide="mic" style=${`--lv:${n.voice.levels[n.view?.me.id??n.room.me]??0}`} onClick=${()=>e({type:"mic",on:!r})} />`}function H_({state:n,dispatch:e}){let t=n.video;return!t||!n.room?.code?null:re`<${Tt} name=${t.active?"camera":"cameraOff"} label="鏡頭" show size="sm" on=${t.active} class=${t.denied?"denied":""} guide="camera" onClick=${()=>e({type:"camera",on:!t.active})} />
    ${t.active&&matchMedia("(pointer: coarse)").matches&&re`<${Tt} name="flip" label="切換前後鏡頭" show size="sm" onClick=${()=>e({type:"flipCamera"})} />`}`}function Ps({label:n,close:e,children:t,class:i=""}){return Yn(()=>{let s=r=>r.key==="Escape"&&e();return addEventListener("keydown",s),()=>removeEventListener("keydown",s)},[]),re`<div class="shade" onClick=${e}></div>
    <section class=${`sheet ${i}`} role="dialog" aria-label=${n}>
      <button type="button" class="mini x" aria-label="關閉" onClick=${e}><${dt} name="close" /></button>${t}
    </section>`}function WT({room:n,close:e}){let[t,i]=hn(!1),s=Uu(()=>{let o=d_(0,"M");return o.addData(n.invite),o.make(),o.createSvgTag({cellSize:4,margin:0,scalable:!0})},[n.invite]),r=async()=>{try{await navigator.clipboard.writeText(n.invite),i(!0),setTimeout(()=>i(!1),1800)}catch{}};return re`<${Ps} label="邀請朋友" close=${e} class="invite">
    <div class="qr" role="img" aria-label="掃描加入" dangerouslySetInnerHTML=${{__html:s}}></div>
    <strong class="big-code">${n.code}</strong>
    <${Tt} name=${t?"check":"invite"} label=${t?"\u5DF2\u8907\u88FD":"\u8907\u88FD\u9023\u7D50"} show class="main" onClick=${r} />
  </${Ps}>`}function $T({room:n,dispatch:e,back:t}){let[i,s]=hn(n.roleNames??{}),r=()=>e({type:"roleNames",names:i});return re`<div class="names">
    ${nr.map(o=>re`<label><${dt} name=${o} /><input value=${i[o]??""} placeholder=${ad(o)} maxlength=${rd} autocomplete="off" aria-label=${`${ad(o)}\u7684\u7A31\u547C`} onInput=${a=>s({...i,[o]:a.target.value})} onBlur=${r} /></label>`)}
  </div>
  <${Tt} name="check" label="完成" show class="main center" onClick=${()=>{r(),t()}} />`}function XT({room:n,dispatch:e,close:t}){let[i,s]=hn(!1),r=n.players.length,o=c=>e({type:"settings",mode:n.mode,moon:n.moon,together:n.together,...c}),a=Object.entries(bi).filter(([,c])=>r>=c.minPlayers&&r<=c.maxPlayers);return i?re`<${Ps} label="角色稱呼" close=${t} class="setup"><${$T} room=${n} dispatch=${e} back=${()=>s(!1)} /></${Ps}>`:re`<${Ps} label="設定" close=${t} class="setup">
    <div class="pair">
      ${[[!0,"table","\u540C\u684C"],[!1,"apart","\u9060\u7AEF"]].map(([c,l,u])=>re`<button type="button" class=${`tile ${!!n.together===c?"on":""}`} aria-pressed=${!!n.together===c} onClick=${()=>o({together:c})}><${dt} name=${l} /><b>${u}</b></button>`)}
    </div>
    ${a.length>0&&re`<div class="tiles">
      ${a.map(([c,l],u)=>{let h=n.mode?n.mode===c:u===0;return re`<button type="button" class=${`tile wide ${h?"on":""}`} aria-pressed=${h} onClick=${()=>o({mode:c})}><b>${l.name}</b><small>${l.line}</small></button>`})}
    </div>`}
    <div class="moons">
      ${["random",...Object.keys(Cn)].map(c=>{let l=Cn[c];return re`<button type="button" class=${`tile ${n.moon===c?"on":""}`} aria-pressed=${n.moon===c} disabled=${l&&r<l.minPlayers} onClick=${()=>o({moon:c})}><${dt} name=${l?c:"dice"} /><b>${l?.name??"\u96A8\u6A5F"}</b></button>`})}
    </div>
    <button type="button" class="tile row-tile" onClick=${()=>s(!0)}><${dt} name="person" /><b>改角色稱呼</b></button>
  </${Ps}>`}function qT({state:n,scene:e,act:t,phase:i,seen:s}){let r=n.view,o=r?.players??n.room.players,a=r?.me.id??n.room.me,c=n.room.hostId,l=sr();xd(()=>{let m=()=>{for(let v of l.current?.children??[]){let g=e.headOf(v.dataset.id);if(v.style.visibility=g&&!e.flying?"visible":"hidden",!g)continue;let _=Math.max(.72,Math.min(1.15,g.r/30)),x=v.firstElementChild.offsetWidth/2*_+4,A=Math.max(x,Math.min(innerWidth-x,g.x));v.style.transform=`translate(${A}px, ${g.y}px)`,v.style.zIndex=Math.round(g.y),v.style.setProperty("--s",_)}};return m(),e.onFrame(m)},[e]);let u=r?.log??n.lobbyLog,h=r?.comms?.audience,[,f]=hn(0);Yn(()=>{let m=setInterval(()=>f(v=>v+1),1e3);return()=>clearInterval(m)},[]);let d=ZT(r,t);return re`<div class="tags" ref=${l}>${o.map(m=>{let v=u.findLast?.(b=>b.from===m.id&&["say","clip",void 0].includes(b.kind)),g=v&&performance.now()-(s.get(v.id)??0)<4200+(v.text?.length??0)*90,_=m.id===a?n.video?.self:n.video?.streams?.[m.id],x=h&&m.id!==a&&i==="day"&&!h.includes(m.id),A=(n.voice.levels[m.id]??0)>.12;return re`<div class=${`tag ${m.id===a?"me":""} ${x?"far":""} ${A?"talk":""} ${m.connected===!1?"lost":""}`} data-id=${m.id} key=${m.id}>
      <div class="stack">
        ${g&&i!=="result"&&re`<div class="bub">${v.kind==="clip"?re`<${dt} name="mic" />`:v.text}</div>`}
        ${_&&i!=="night"&&re`<${YT} stream=${_} />`}
        ${i==="result"&&re`<div class="fate"><${ws} role=${d[m.id]} key=${d[m.id]} class=${t>=3?`team-${ut[d[m.id]]?.team}`:""} />${d[m.id]&&re`<i class="cap">${yi(d[m.id])}</i>`}${t>=3&&r.result.scores?.[m.id]?re`<em><${dt} name="star" />${r.result.scores[m.id]}</em>`:null}</div>`}
        ${i!=="result"&&(m.claim||m.lanterns>0||m.silenced)?re`<div class="marks">
          ${m.claim&&re`<span class="mark claim">${yi(m.claim)}</span>`}
          ${m.lanterns>0&&re`<span class="mark lamp"><${dt} name="lantern" />${m.lanterns}</span>`}
          ${m.silenced&&re`<span class="mark"><${dt} name="micOff" /></span>`}
        </div>`:null}
        <div class="nm" style=${`--c:${e.colorOf(m.id)}`}>${m.name}${m.id===c&&i==="lobby"?re`<${dt} name="fire" />`:null}${i==="vote"&&m.voted||i==="day"&&m.ready?re`<${dt} name="check" />`:null}</div>
      </div>
    </div>`})}${i==="result"&&t>=3&&(r.result.pool??[]).map((m,v)=>re`<div class="tag" data-id=${`c:${v}`} key=${`c:${v}`}><div class="stack"><div class="fate small"><${ws} role=${m} /></div></div></div>`)}</div>
  ${r&&re`<${jT} v=${r} act=${t} scene=${e} />`}`}function YT({stream:n}){let e=sr();return Yn(()=>{e.current&&e.current.srcObject!==n&&(e.current.srcObject=n,e.current.play?.().catch(()=>{}))},[n]),re`<video class="cast" ref=${e} muted playsinline autoplay></video>`}function ZT(n,e){let[t,i]=hn(0),s=n?.phase==="result"?n.result:null,r=Uu(()=>{if(!s)return[{}];let o={};for(let[l,u]of Object.entries(s.final))o[`p:${l}`]=u;(s.pool??[]).forEach((l,u)=>{o[`c:${u}`]=l});let a=l=>/^[pc]:/.test(l)?l:`p:${l}`,c=[{...o}];for(let l of[...s.swaps??[]].reverse()){let u=a(l.a),h=a(l.b);[o[u],o[h]]=[o[h],o[u]],c.unshift({...o})}return c.map(l=>Object.fromEntries(Object.entries(l).filter(([u])=>u[0]==="p").map(([u,h])=>[u.slice(2),h])))},[s&&JSON.stringify([s.final,s.swaps])]);return Yn(()=>{if(!s||e<2){i(0);return}if(e>=3){i(r.length-1);return}let o=setInterval(()=>i(a=>Math.min(r.length-1,a+1)),1100);return()=>clearInterval(o)},[e,r]),!s||e<2?{}:r[Math.min(t,r.length-1)]}function jT({v:n,act:e,scene:t}){let i=sr(),s=n.phase==="result"&&e<3?Object.entries(n.result.votes??{}):n.phase==="day"?n.players.filter(r=>r.point).map(r=>[r.id,r.point]):[];return xd(()=>t.onFrame(()=>{for(let r of i.current?.children??[]){let o=t.anchorOf(`p:${r.dataset.a}`),a=r.dataset.b==="peace"?t.anchorOf("peace"):t.anchorOf(`p:${r.dataset.b}`);if(!o||!a||t.flying){r.setAttribute("d","");continue}let c=a.x-o.x,l=a.y-o.y,u=Math.hypot(c,l)||1,h=Math.min(.4,a.r*.9/u),f=a.x-c*h,d=a.y-l*h;r.setAttribute("d",`M${o.x} ${o.y} Q${(o.x+f)/2-l*.16} ${(o.y+d)/2+c*.16-14} ${f} ${d}`)}}),[t]),re`<svg class="lines" aria-hidden="true"><defs><marker id="ev-tip" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M1 1L9 5L1 9z" /></marker></defs>
    <g ref=${i}>${s.map(([r,o])=>{let a=String(Array.isArray(o)?o[0]:o).replace(/^p:/,"");return re`<path key=${r} data-a=${r} data-b=${a} style=${`stroke:${t.colorOf(r)}`} marker-end="url(#ev-tip)" />`})}</g></svg>`}function JT(n){let{state:e,dispatch:t,send:i,phase:s,setSheet:r,act:o,peeking:a,scene:c}=n,l=e.view,u=l.players.find(f=>f.id===l.me.id)??{},h=l.comms&&!l.comms.canVoice;return re`
    <div class="top">
      <${Tt} name="close" label="離開" show size="sm" onClick=${()=>{(s==="result"||QT())&&t({type:"leave"})}} />
      ${s!=="result"&&re`<${eE} v=${l} />`}
      <${Tt} name="help" label="說明" show size="sm" onClick=${()=>r("roles")} />
    </div>
    ${s!=="result"&&re`<p class="guide-line" role="status">${KT(l)}</p>`}
    ${s==="day"&&re`<div class="dock">
      <${Tt} name="chat" label="打字" show guide="chat" disabled=${l.comms&&!l.comms.canText} onClick=${()=>r("chat")} />
      ${e.room.code?re`<${Wu} state=${e} dispatch=${t} size="xl" show off=${h} />`:re`<${F_} state=${e} dispatch=${t} size="xl" show off=${h} />`}
      <${Tt} name="check" label="投票" show on=${!!u.ready} class="yes" guide="ready" onClick=${()=>i({type:"ready"})} />
    </div>
    <div class="side">
      ${e.room.code&&re`<${F_} state=${e} dispatch=${t} size="sm" show off=${h} />`}
      <${H_} state=${e} dispatch=${t} /><${z_} scene=${c} />
    </div>`}
    ${s==="result"&&re`<${oE} ...${n} />`}
    ${a&&re`<${iE} v=${l} nameOf=${n.nameOf} scene=${c} />`}
    ${n.sheet==="roles"&&re`<${rE} v=${l} over=${n.over} scene=${c} close=${()=>r(null)} />`}`}function KT(n){let e=n.step?.kind;return n.phase==="deal"?"\u6309\u4F4F\u81EA\u5DF1\uFF0C\u770B\u4F60\u7684\u8EAB\u5206":n.phase==="night"?e==="open"?"\u5929\u9ED1\u4E86\uFF0C\u6309\u4F4F\u81EA\u5DF1\u770B\u770B":e==="vision"?"\u6309\u4F4F\u81EA\u5DF1\uFF0C\u770B\u7D50\u679C":n.prompt?.done?"\u9078\u597D\u4E86\uFF0C\u7B49\u5927\u5BB6":n.step.index===n.step.total-1?"\u9EDE\u4E00\u500B\u4EBA\uFF0C\u9001\u4ED6\u4E00\u76DE\u71C8":"\u6309\u4F4F\u81EA\u5DF1\u770B\u4EFB\u52D9\uFF0C\u518D\u9EDE\u4E00\u500B":n.phase==="dawn"?"\u5929\u4EAE\u4E86\uFF0C\u770B\u8AB0\u6536\u5230\u71C8":n.phase==="day"?"\u8AB0\u662F\u72FC\uFF1F\u9EDE\u4E00\u500B\u4EBA\u6307\u4ED6":"\u9EDE\u4E00\u500B\u4EBA\uFF0C\u6295\u4ED6\u51FA\u53BB"}var U_=0;function QT(){let n=Date.now(),e=n-U_<2500;if(U_=n,!e){let t=document.querySelector(".ev-ui .top .rb");t?.classList.add("sure"),setTimeout(()=>t?.classList.remove("sure"),2500)}return e}function eE({v:n}){let[,e]=hn(0),t=sr({}),i=`${n.phase}:${n.step?.index}:${n.step?.kind}`;t.current.key!==i&&(t.current={key:i,total:Math.max(1,n.endsAt-n.now)}),t.current.vn!==n.now&&(t.current.vn=n.now,t.current.at=performance.now()),Yn(()=>{let c=setInterval(()=>e(l=>l+1),200);return()=>clearInterval(c)},[]);let s=n.endsAt?Math.max(0,n.endsAt-n.now-(performance.now()-t.current.at)):0,r=Math.max(0,Math.min(1,s/t.current.total)),o=Math.ceil(s/1e3),a={deal:"eye",night:"sleep",dawn:"sun",day:"chat",vote:"tap"}[n.phase];return re`<div class=${`clock ${n.phase==="day"&&o<=10?"soon":""}`} role="timer" aria-label=${`\u5269\u4E0B ${o} \u79D2`}>
    <svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="ev-disc"><circle cx="32" cy="32" r="27" /></clipPath></defs>
      <circle cx="32" cy="32" r="30" class="edge" /><circle cx="32" cy="32" r="27" class="lit" />
      <g clip-path="url(#ev-disc)"><circle cx=${32+56*r} cy=${32-10*r} r="28.5" class="dark" /></g></svg>
    <b>${o}</b>
    ${n.phase==="night"&&n.step?re`<span class="steps">${Array.from({length:n.step.total},(c,l)=>re`<i class=${l<n.step.index||l===n.step.index&&n.step.kind!=="open"?"on":""}></i>`)}</span>`:re`<span class="now"><${dt} name=${a} />${n.moon&&n.moon!=="calm"&&Cn[n.moon]?re`<${dt} name=${n.moon} /><small>${Cn[n.moon].name}</small>`:null}</span>`}
  </div>`}function F_({state:n,dispatch:e,size:t,show:i,off:s}){let r=n.recording,o=c=>{s||(c.currentTarget.setPointerCapture?.(c.pointerId),e({type:"clipStart"}))},a=()=>e({type:"clipStop"});return re`<${Tt} name="voice" label=${r?"\u653E\u958B\u9001\u51FA":"\u6309\u4F4F\u9304\u97F3"} show=${i} size=${t} on=${r} disabled=${s} class="rec" guide="clip" onPointerDown=${o} onPointerUp=${a} onPointerCancel=${a} onContextMenu=${c=>c.preventDefault()} />`}function tE({role:n}){let e=sr();return Yn(()=>{let t=Ea(n,{caption:!1});return e.current.replaceChildren(t.el??t),t.play?.(),()=>t.destroy?.()},[n]),re`<div class="demo" ref=${e}></div>`}var V_=(n,e,t)=>re`<span class="who" style=${`--c:${n.startsWith("p:")?t.colorOf(n):"var(--ev-person)"}`}>${n.startsWith("p:")?e(n):re`<${dt} name="bright" />`}</span>`,nE={see:["seer","\u770B\u7A7F\u4ED6"],steal:["thief","\u5077\u4ED6\u7684\u8EAB\u5206"],swap:["trickster","\u5C0D\u8ABF\u5169\u500B\u4EBA"],compare:["alchemist","\u6BD4\u5C0D\u5169\u500B\u4EBA"],sink:["drunk","\u63DB\u4E00\u9846\u6708\u77F3"],hush:["hushwolf","\u8B93\u4ED6\u9589\u5634"],peek:["eye","\u5077\u770B\u6708\u77F3"],crow:["rooster","\u5929\u4EAE\u7FFB\u958B\u5B83"],suspect:["werewolf","\u8AB0\u662F\u72FC\uFF1F"],sniff:["eye","\u8AB0\u77E5\u9053\u6700\u591A\uFF1F"],omen:["sleep","\u8AB0\u6703\u51FA\u5C40\uFF1F"],lantern:["lantern","\u9001\u4ED6\u4E00\u76DE\u71C8"]};function iE({v:n,nameOf:e,scene:t}){let i=n.me.role,s=n.step?.kind,r=s==="tap"&&nE[n.prompt?.ability],o=n.reveals?.findLast?.(l=>l.kind!=="crow"),a=n.players.filter(l=>l.known&&l.id!==n.me.id).slice(0,5),c;return r?c=re`<${dt} name=${r[0]} /><b>${r[1]}</b>`:o&&o.kind!=="calm"&&(s||n.phase==="dawn")?c=re`<${sE} r=${o} nameOf=${e} scene=${t} />`:(s==="vision"||n.phase==="dawn")&&(c=re`<${dt} name="calm" /><b>一夜無事</b>`),re`<div class="peek">
    ${c?re`<div class="news">${c}</div>`:re`<${ws} role=${i} full class="hero" />
      <div class="peek-side"><b>${yi(i)}</b><${tE} role=${i} /><small>${ut[i].line}</small></div>`}
    ${!c&&a.length>0&&re`<div class="known">${a.map(l=>re`<span>${V_(`p:${l.id}`,e,t)}<${ws} role=${l.known} /></span>`)}</div>`}
  </div>`}function sE({r:n,nameOf:e,scene:t}){let i=s=>n.roles?.[s]??(n.targets.length===1?n.role:null);return re`
    ${n.kind==="bells"&&re`<span class="tally"><${dt} name="swap" /><b class="num">${n.value}</b></span>`}
    ${n.targets?.length>0&&re`<div class="news-row">${n.targets.map(s=>re`<span class="news-one">${i(s)&&re`<${ws} role=${i(s)} /><b>${yi(i(s))}</b>`}${V_(s,e,t)}</span>`)}</div>`}
    ${n.kind==="compare"&&re`<${dt} name=${n.value==="same"?"check":"close"} /><b>${n.value==="same"?"\u540C\u4E00\u908A":"\u4E0D\u540C\u908A"}</b>`}
    ${n.kind==="steal"&&re`<${dt} name="swap" />`}`}function rE({v:n,over:e,scene:t,close:i}){return Yn(()=>{t.setCalm(!0);let s=!0,r=pd({mount:e,roles:n.deck,onClose(){s=!1,i()}});return()=>{s&&r.close()}},[]),null}function oE({state:n,dispatch:e,act:t}){let i=n.view.result,s=i.winners,r=i.winnerIds?i.winnerIds.includes(n.view.me.id):s.includes(ut[i.final[n.view.me.id]]?.team),o=!n.room.code||n.room.hostId===n.room.me;return t<3?null:re`<div class=${`win team-${s[0]??"none"}`} role="status">
      <span class="win-face"><${dt} name=${{village:"villager",wolf:"werewolf",scapegoat:"scapegoat"}[s[0]]??"peace"} /></span>
      <b>${s.length?`${s.map(a=>a==="scapegoat"?yi(a):Iu[a].name).join("\u3001")}\u8D0F\u4E86`:"\u6C92\u6709\u4EBA\u8D0F"}</b>
      ${r&&re`<i class="rays" aria-hidden="true"></i>`}
    </div>
    <div class="dock">${o?re`<${Tt} name="replay" label="再玩一次" show size="xl" class="main pulse" guide="again" onClick=${()=>e({type:"again"})} />`:re`<${Wu} state=${n} dispatch=${e} show size="xl" />`}</div>`}function aE({state:n,dispatch:e,send:t,setSheet:i,scene:s}){let r=n.view,o=r?.log??n.lobbyLog,a=r?.me.id??n.room.me,c=r?.players??n.room.players,l=x=>c.find(A=>A.id===x)?.name??"",[u,h]=hn(""),[f,d]=hn(null),m=sr();Yn(()=>{m.current?.scrollIntoView({block:"end"})},[o.length]);let v=x=>{x.preventDefault();let A=u.trim();A&&(e(f?{type:"whisper",to:f,text:A}:{type:"chat",text:A}),h(""),d(null))},g=r?.me.truth,_=r?[...new Set(r.deck)]:[];return re`<${Ps} label="對話" close=${()=>i(null)} class="chat">
    <div class="log" aria-live="polite">
      ${o.map(x=>re`<div key=${x.id} class=${`line ${x.from===a?"mine":""} ${x.kind??"say"}`} style=${`--c:${s.colorOf(x.from??"")??"var(--ev-person)"}`}>
        ${x.from&&re`<span class="by">${l(x.from)}</span>`}
        <span class="txt">${x.kind==="whisper"?re`<${dt} name="whisper" />${l(x.to)} ${x.text??""}`:x.kind==="clip"?re`<button type="button" class="clip" onClick=${()=>e({type:"playClip",clipId:x.clipId})}><${dt} name="play" />${Math.ceil((x.ms??1e3)/1e3)}″</button>`:x.kind==="claim"?re`<${ws} role=${x.role} />${yi(x.role)}`:x.text}</span>
      </div>`)}<span ref=${m}></span>
    </div>
    ${r&&r.phase==="day"&&re`<div class="claims" role="group" aria-label="說自己是">
      ${g?.role&&re`<button type="button" class="dk true" aria-label="說實話" onClick=${()=>t({...g,type:"claim"})}><${dt} name="chat" /><i class="cap">說實話</i></button>`}
      ${_.map(x=>re`<button type="button" class="dk" aria-label=${`\u6211\u662F${yi(x)}`} onClick=${()=>t({type:"claim",role:x})}><${ws} role=${x} /><i class="cap">${yi(x)}</i></button>`)}
    </div>`}
    ${r&&r.phase==="day"&&r.comms?.whispersLeft>0&&re`<div class="tos" role="group" aria-label="說悄悄話"><${dt} name="whisper" />
      ${c.filter(x=>x.id!==a).map(x=>re`<button type="button" class=${`who ${f===x.id?"on":""}`} aria-pressed=${f===x.id} style=${`--c:${s.colorOf(x.id)}`} onClick=${()=>d(f===x.id?null:x.id)}>${x.name}</button>`)}</div>`}
    <form class="say-in" onSubmit=${v}><input value=${u} onInput=${x=>h(x.target.value)} maxlength="120" aria-label="訊息" placeholder=${f?`\u6084\u6084\u544A\u8A34${l(f)}`:""} enterkeyhint="send" autocomplete="off" />
      <button class="mini go" aria-label="送出"><${dt} name="send" /></button></form>
  </${Ps}>`}var cE={deal:"dusk",night:"night",dawn:"dawn",day:"day",vote:"vote",result:"dawn"};function G_({root:n,dispatch:e}){n.classList.add("ev-ui"),n.innerHTML='<div class="hud"></div><div class="touch"></div><div class="over"></div>';let[t,i,s]=n.children,r=document.getElementById("scene")??document.body.insertBefore(document.createElement("canvas"),n),o=new URLSearchParams(location.search),a=zg({canvas:r,quality:o.get("quality")??"auto"}),c=null,l={},u=!1,h=null,f=[],d=0,m=[],v=L=>e({type:"act",action:L}),g=L=>a.anchorOf(L),_=Ca({layer:i,anchorOf:g,onCommit(L){A.done("pick"),v(L.length?{type:"pick",targets:L}:{type:"skip"})},onChange(L){f=L,T()}}),x=Ra({layer:i,anchorOf:g,onOpen(){u=!0,h=l.step,I()},onClose(L){u=!1,L>350&&(A.done("peek"),A.done("task")),I()}}),A=Pa({layer:i,anchorOf:g}),b=L=>{if(L==="peace")return"\u4ECA\u5929\u4E0D\u6295\u4EFB\u4F55\u4EBA";if(L?.startsWith("c:"))return`\u6708\u77F3 ${+L.slice(2)+1}`;let D=L?.replace(/^p:/,"");return(c?.view?.players??c?.room?.players??[]).find(G=>G.id===D)?.name??""};a.onTap(L=>{let D=c?.view;if(D?.phase!=="day"||!L?.startsWith("p:"))return!1;let G=L.slice(2);return G===D.me.id?!1:(v({type:"point",target:G}),A.done("point"),!0)});function T(){let L=c?.view,D=L?.players??c?.room?.players??[],G=c?.voice?.levels??{},O=L?.phase==="night",Z=D.reduce((V,J)=>(G[J.id]??0)>(G[V]??.12)?J.id:V,null)??p();for(let V of D){let J=G[V.id]??(p()===V.id?.7:0);a.setPerson(V.id,{sleep:O&&!f.includes(`p:${V.id}`)?1:0,talk:J>.08?Math.min(1,J*1.5):0,pop:f.includes(`p:${V.id}`)?1:J>.12?.45:0,raise:V.point||L?.phase==="vote"&&V.voted||L?.phase==="result"&&d>=3&&M(V.id)?1:0,out:L?.result&&d>=1&&L.result.out.includes(V.id)?1:0}),a.lookAt(V.id,V.point??(Z!==V.id?Z:null))}}let M=L=>{let D=c.view.result;return D?.winnerIds?.includes(L)??D?.winners.includes(ut[D.final[L]]?.team)},p=()=>{let L=c?.view?.log?.at(-1)??c?.lobbyLog?.at(-1);return L&&L.from&&(L.kind??"say")==="say"&&performance.now()-(y.get(L.id)??0)<1200+(L.text?.length??0)*110?L.from:null},y=new Map;function w(L){m.forEach(clearTimeout),m=[],d=0;let D=L.result.swaps?.length??0,G=(O,Z)=>m.push(setTimeout(()=>{d=Z,S(L),T(),I()},O));G(1900,1),G(3700,2),G(5e3+Math.min(D,6)*1100,3)}function S(L){if(d>=3)for(let D of L.players)a.setRole(D.id,L.result.final[D.id],ut[L.result.final[D.id]]?.team)}function R(){let{room:L,view:D}=c,G=D?.players??L?.players??[],O=D?.phase??(L?"lobby":"home"),Z=O!==l.phase;for(let fe of D?.log??c.lobbyLog??[])y.has(fe.id)||y.set(fe.id,Z&&!l.phase?0:performance.now());L&&a.setPlayers(G,D?.me.id??L.me),Z&&(a.setSky(cE[O]??"dusk",!l.phase),O==="home"?(a.setShot("home"),a.setPlayers([],null)):a.shot==="home"&&a.setShot("ring"),a.setWalkable(O==="lobby"||O==="day"),O!=="day"&&O!=="lobby"&&a.shot==="walk"&&a.setShot("ring"),(O==="night"||O==="dawn")&&!a.flying&&a.glance(),l.phase==="result"&&G.forEach(fe=>a.setRole(fe.id,null)),O==="result"?w(D):(m.forEach(clearTimeout),d=0));let V=innerHeight,J=V<=500;a.setInset({top:(J?O==="result"?118:62:O==="result"?236:O==="lobby"?130:188)/V,bottom:(J?8:(O==="night"||O==="vote"?150:196)+(V<=700&&innerWidth<V&&(O==="day"||O==="lobby")?52:0))/V,side:J?.24:.05}),a.setStones(O==="night"||O==="result");let Q=O==="night"&&(D.step?.kind??"tap")==="tap"||O==="vote"?D.prompt:null,ie=`${O}:${D?.step?.index??0}`,Ee=Q&&O==="night"?[...G.filter(fe=>fe.id!==D.me.id).map(fe=>`p:${fe.id}`),"c:0","c:1","c:2"].filter(fe=>!Q.targets.includes(fe)):[];_.update({prompt:Q,turn:ie,live:O==="vote",labelOf:b,selected:Q?.picked,decoys:Ee});let X=D&&`p:${D.me.id}`;D&&O!=="result"&&!(Q?.targets??[]).includes(X)?x.show(X,"\u6309\u4F4F\u770B\u81EA\u5DF1\u7684\u8EAB\u5206"):(x.hide(),u=!1),O==="deal"||D?.step?.kind==="open"||D?.step?.kind==="vision"?A.hint("peek",X,"hold"):O==="night"&&Q&&!Q.done&&h!==ie&&!f.length?A.hint("task",X,"hold"):Q&&!Q.done?A.hint("pick",[...Q.targets,...Ee].filter(fe=>fe!=="peace").sort(),"tap"):O==="day"?A.hint("point",D.players.filter(fe=>fe.id!==D.me.id).map(fe=>`p:${fe.id}`),"tap"):A.clear(),n.dataset.phase=O,l={phase:O,step:ie}}function I(){c&&Lh(re`<${B_} state=${c} dispatch=${e} send=${v} scene=${a} act=${d} peeking=${u} nameOf=${b} seen=${y} over=${s} />`,t)}let k=setInterval(()=>{c&&T()},250);return{render(L){c=L,R(),T(),I()},anchorOf:g,setHighlight(L){f=L,T()},scene:a,destroy(){clearInterval(k),m.forEach(clearTimeout),_.destroy(),x.destroy(),A.destroy(),Lh(null,t),a.destroy()}}}var ri=class{#e=new Map;on(e,t){return this.#e.has(e)||this.#e.set(e,new Set),this.#e.get(e).add(t),()=>this.off(e,t)}off(e,t){this.#e.get(e)?.delete(t)}emit(e,t){for(let i of[...this.#e.get(e)??[]])try{i(t)}catch(s){console.error(`[net] "${e}" \u7684\u76E3\u807D\u51FD\u5F0F\u51FA\u932F`,s)}}},$u={"room-not-found":"\u627E\u4E0D\u5230\u9019\u500B\u623F\u9593\uFF0C\u8ACB\u78BA\u8A8D\u623F\u865F\uFF0C\u6216\u8ACB\u623F\u4E3B\u91CD\u65B0\u6574\u7406\u3002","signal-failed":"\u9023\u4E0D\u4E0A\u914D\u5C0D\u670D\u52D9\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","connect-failed":"\u627E\u5230\u623F\u9593\u4E86\uFF0C\u4F46\u7121\u6CD5\u548C\u623F\u4E3B\u5EFA\u7ACB\u9023\u7DDA\u3002\u8ACB\u63DB\u4E00\u500B\u7DB2\u8DEF\u518D\u8A66\u3002","code-taken":"\u9019\u500B\u623F\u9593\u6B63\u5728\u53E6\u4E00\u500B\u5206\u9801\u958B\u8457\u3002",full:"\u623F\u9593\u5DF2\u7D93\u6EFF\u4E86\u3002","in-progress":"\u9019\u4E00\u5C40\u5DF2\u7D93\u958B\u59CB\uFF0C\u8ACB\u7B49\u4E0B\u4E00\u5C40\u3002",version:"\u904A\u6232\u7248\u672C\u4E0D\u540C\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406\u7DB2\u9801\u3002",removed:"\u4F60\u5DF2\u7D93\u88AB\u79FB\u51FA\u9019\u500B\u623F\u9593\u3002",replaced:"\u4F60\u5728\u53E6\u4E00\u500B\u5206\u9801\u9032\u5165\u4E86\u540C\u4E00\u500B\u623F\u9593\u3002","host-left":"\u623F\u4E3B\u5DF2\u7D93\u95DC\u9589\u623F\u9593\u3002",left:"\u4F60\u5DF2\u7D93\u96E2\u958B\u623F\u9593\u3002",closed:"\u623F\u9593\u5DF2\u7D93\u95DC\u9589\u3002",silenced:"\u4F60\u73FE\u5728\u4E0D\u80FD\u8AAA\u8A71\u6216\u6253\u5B57\u3002","chat-off":"\u73FE\u5728\u4E0D\u80FD\u804A\u5929\u3002","whisper-off":"\u73FE\u5728\u4E0D\u80FD\u50B3\u5BC6\u8A9E\u3002","bad-target":"\u73FE\u5728\u4E0D\u80FD\u50B3\u7D66\u9019\u4F4D\u73A9\u5BB6\u3002","too-fast":"\u50B3\u5F97\u592A\u5FEB\u4E86\uFF0C\u8ACB\u7A0D\u7B49\u4E00\u4E0B\u3002","too-long":"\u5167\u5BB9\u592A\u9577\u4E86\u3002",empty:"\u6C92\u6709\u5167\u5BB9\u53EF\u4EE5\u50B3\u9001\u3002","host-error":"\u623F\u4E3B\u7AEF\u8655\u7406\u6642\u767C\u751F\u932F\u8AA4\u3002","mic-denied":"\u9EA5\u514B\u98A8\u6C92\u6709\u53D6\u5F97\u6388\u6B0A\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","mic-missing":"\u627E\u4E0D\u5230\u9EA5\u514B\u98A8\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","mic-failed":"\u9EA5\u514B\u98A8\u7121\u6CD5\u4F7F\u7528\u3002\u4F60\u4ECD\u7136\u53EF\u4EE5\u6536\u807D\u3002","camera-denied":"\u93E1\u982D\u6C92\u6709\u53D6\u5F97\u6388\u6B0A\u3002","camera-missing":"\u627E\u4E0D\u5230\u93E1\u982D\u3002","camera-failed":"\u93E1\u982D\u7121\u6CD5\u4F7F\u7528\uFF0C\u53EF\u80FD\u6B63\u88AB\u5176\u4ED6\u7A0B\u5F0F\u5360\u7528\u3002","camera-full":"\u540C\u6642\u958B\u93E1\u982D\u7684\u4EBA\u5DF2\u9054\u4E0A\u9650\u3002",unsupported:"\u9019\u500B\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u9304\u97F3\u3002"},yn=class extends Error{constructor(e){super($u[e]??e),this.name="NetError",this.code=e}},Xu=n=>new Promise(e=>setTimeout(e,n)),W_="ABCDEFGHJKMNPQRSTUVWXYZ23456789",$_=5;function jn(n,e="abcdefghijklmnopqrstuvwxyz0123456789"){let t="";for(;t.length<n;)for(let i of crypto.getRandomValues(new Uint8Array(n*2)))i<256-256%e.length&&t.length<n&&(t+=e[i%e.length]);return t}var X_=()=>jn($_,W_);function ur(n){let e=String(n??"").toUpperCase().replace(/[^A-Z0-9]/g,"");return e.length===$_&&[...e].every(t=>W_.includes(t))?e:null}function qu(n){return[...String(n??"").replace(/[\p{C}\s]+/gu," ").trim()].slice(0,12).join("")||"\u65C5\u4EBA"}function Nd(n){return String(n??"").replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]+/gu," ").trim()}function Od(n,e){if(!n||typeof n!="object"||Array.isArray(n))return null;let t=JSON.stringify(n);return t.length<=e?JSON.parse(t):null}function Ud(n,e){try{return JSON.parse(globalThis[n].getItem(e))}catch{return null}}function lo(n,e,t){try{return t==null?globalThis[n].removeItem(e):globalThis[n].setItem(e,JSON.stringify(t)),!0}catch{return!1}}var Yu=Object.freeze({voice:!0,video:!0,chat:!0,whisper:!0,silenced:[],groups:null});function Zu(n,e=Yu){let t={...e,...n},i=s=>Array.isArray(s)?s.map(String):[];return{voice:!!t.voice,video:!!t.video,chat:!!t.chat,whisper:!!t.whisper,silenced:i(t.silenced),groups:Array.isArray(t.groups)&&t.groups.length?t.groups.map(i):null}}function hr(n,e,t){return e===t||!n.groups||n.groups.some(i=>i.includes(e)&&i.includes(t))}function ju(n,e){return n.voice&&!n.silenced.includes(e)}function Ju(n,e,t){return n.video&&hr(n,e,t)}function Fd(n,e,t){return ju(n,e)&&hr(n,e,t)}var Bd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return lE(e).buffer}};function lE(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Vd(n){return new zd(n).unpack()}function Gd(n){let e=new Hd,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var zd=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Hd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Bd,this._textEncoder=new TextEncoder}};var Y_=!0,Z_=!0;function uo(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ui(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){za("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function j_(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Y_=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function J_(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Z_=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function za(){if(typeof window=="object"){if(Y_)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ho(n,e){Z_&&console.warn(n+" is deprecated, please use "+e+" instead.")}function K_(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(uo(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(uo(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(uo(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=uo(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function q_(n){return Object.prototype.toString.call(n)==="[object Object]"}function $d(n){return q_(n)?Object.keys(n).reduce(function(e,t){let i=q_(n[t]),s=i?$d(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Wd(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Wd(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Wd(n,n.get(s),t)})}))}function Xd(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Wd(n,a,s)})}),s}var eh={};sc(eh,{fixNegotiationNeeded:()=>Kd,shimAddTrackRemoveTrack:()=>Jd,shimAddTrackRemoveTrackWithNative:()=>ex,shimGetSendersWithDtmf:()=>Zd,shimGetUserMedia:()=>Ku,shimMediaStream:()=>qd,shimOnTrack:()=>Yd,shimPeerConnection:()=>Qu,shimSenderReceiverGetStats:()=>jd});var Q_=za;function Ku(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let d=f.find(m=>h.some(v=>m.label.toLowerCase().includes(v)));return!d&&f.length&&h.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=l.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),Q_("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Q_("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(r(h))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function qd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Yd(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ui(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Zd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function jd(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Xd(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ui(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Xd(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function ex(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Jd(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return ex(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[h.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new n.MediaStream([u]);this._streams[h.id]=v,this._reverseStreams[v.id]=h,this.addStream(v)}return this.getSenders().find(v=>v.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];h=h.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function o(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let d=l._reverseStreams[f],m=l._streams[d.id];h=h.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let v=r(this,m);f[0].apply(null,[v])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[l]=h[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(v=>u.track===v)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Qu(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Kd(n,e){e.version>102||Ui(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var ih={};sc(ih,{shimAddTransceiver:()=>rp,shimCreateAnswer:()=>cp,shimCreateOffer:()=>ap,shimGetDisplayMedia:()=>tx,shimGetParameters:()=>op,shimGetStats:()=>ep,shimGetUserMedia:()=>th,shimOnTrack:()=>Qd,shimPeerConnection:()=>nh,shimRTCDataChannel:()=>sp,shimReceiverGetStats:()=>np,shimRemoveStream:()=>ip,shimSenderGetStats:()=>tp});function th(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){ho("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function tx(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Qd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function nh(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function ep(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function tp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function np(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ui(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ip(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ho("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function sp(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function rp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function op(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ap(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function cp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var sh={};sc(sh,{shimAudioContext:()=>gp,shimCallbacksAPI:()=>hp,shimConstraints:()=>nx,shimCreateOfferLegacy:()=>mp,shimGetUserMedia:()=>fp,shimLocalStreamsAPI:()=>lp,shimRTCIceServerUrls:()=>dp,shimRemoteStreamsAPI:()=>up,shimTrackEventTransceiver:()=>pp});function lp(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function up(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function hp(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let a=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=a,a=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=a,a=function(c,l,u){let h=o.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=a}function fp(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(nx(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function nx(n){return n&&n.video!==void 0?Object.assign({},n,{video:$d(n.video)}):n}function dp(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ho("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function pp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function mp(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function gp(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var vp={};sc(vp,{removeExtmapAllowMixed:()=>ah,shimAddIceCandidateNullOrEmpty:()=>Wa,shimConnectionState:()=>oh,shimMaxMessageSize:()=>Va,shimParameterlessSetLocalDescription:()=>$a,shimRTCIceCandidate:()=>Ha,shimRTCIceCandidateRelayProtocol:()=>rh,shimSendThrowTypeError:()=>Ga});var fo=tm(xp());function Ha(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=fo.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ui(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function rh(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ui(n,"icecandidate",e=>{if(e.candidate){let t=fo.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Va(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=fo.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let u=fo.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=fo.default.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),u=r(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return o.apply(this,arguments)}}function Ga(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ui(n,"datachannel",s=>(t(s.channel,s.target),s))}function oh(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ah(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Wa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function $a(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var uE=tm(xp());function ix({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=za,i=K_(n),s={browserDetails:i,commonShim:vp,extractVersion:uo,disableLog:j_,disableWarnings:J_,sdp:uE};switch(i.browser){case"chrome":if(!eh||!Qu||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=eh,Wa(n,i),$a(n,i),Ku(n,i),qd(n,i),Qu(n,i),Yd(n,i),Jd(n,i),Zd(n,i),jd(n,i),Kd(n,i),Ha(n,i),rh(n,i),oh(n,i),Va(n,i),Ga(n,i),ah(n,i);break;case"firefox":if(!ih||!nh||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=ih,Wa(n,i),$a(n,i),th(n,i),nh(n,i),ep(n,i),Qd(n,i),ip(n,i),tp(n,i),np(n,i),sp(n,i),rp(n,i),op(n,i),ap(n,i),cp(n,i),Ha(n,i),oh(n,i),Va(n,i),Ga(n,i);break;case"safari":if(!sh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=sh,Wa(n,i),$a(n,i),dp(n,i),mp(n,i),hp(n,i),lp(n,i),up(n,i),pp(n,i),fp(n,i),gp(n,i),Ha(n,i),rh(n,i),Va(n,i),Ga(n,i),ah(n,i);break;default:t("Unsupported browser!");break}return s}var hE=ix({window:typeof window>"u"?void 0:window}),yp=hE;function dr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var lh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function fE(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var bp=yp.default||yp,Xa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return bp.browserDetails.browser}getVersion(){return bp.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=bp.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},dE=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),rx=()=>Math.random().toString(36).slice(2),sx={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Mp=class extends lh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=sx,this.browser=Xa.getBrowser(),this.browserVersion=Xa.getVersion(),this.pack=Gd,this.unpack=Vd,this.supports=(function(){let t={browser:Xa.isBrowserSupported(),webRTC:Xa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(sx),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Xa.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=dE,this.randomToken=rx}},Bn=new Mp,pE="PeerJS: ";var Sp=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[pE,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Le=new Sp,Pp={},mE=Object.prototype.hasOwnProperty,Rn="~";function Ya(){}Object.create&&(Ya.prototype=Object.create(null),new Ya().__proto__||(Rn=!1));function gE(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function ox(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new gE(t,i||n,s),o=Rn?Rn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function ch(n,e){--n._eventsCount===0?n._events=new Ya:delete n._events[e]}function Mn(){this._events=new Ya,this._eventsCount=0}Mn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)mE.call(t,i)&&e.push(Rn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Mn.prototype.listeners=function(e){var t=Rn?Rn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Mn.prototype.listenerCount=function(e){var t=Rn?Rn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Mn.prototype.emit=function(e,t,i,s,r,o){var a=Rn?Rn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,d;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,s);break;default:if(!u)for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c[h].fn.apply(c[h].context,u)}}return!0};Mn.prototype.on=function(e,t,i){return ox(this,e,t,i,!1)};Mn.prototype.once=function(e,t,i){return ox(this,e,t,i,!0)};Mn.prototype.removeListener=function(e,t,i,s){var r=Rn?Rn+e:e;if(!this._events[r])return this;if(!t)return ch(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&ch(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:ch(this,r)}return this};Mn.prototype.removeAllListeners=function(e){var t;return e?(t=Rn?Rn+e:e,this._events[t]&&ch(this,t)):(this._events=new Ya,this._eventsCount=0),this};Mn.prototype.off=Mn.prototype.removeListener;Mn.prototype.addListener=Mn.prototype.on;Mn.prefixed=Rn;Mn.EventEmitter=Mn;Pp=Mn;var pr={};dr(pr,"ConnectionType",()=>ks);dr(pr,"PeerErrorType",()=>Xt);dr(pr,"BaseConnectionErrorType",()=>wp);dr(pr,"DataConnectionErrorType",()=>Ip);dr(pr,"SerializationType",()=>gh);dr(pr,"SocketEventType",()=>Is);dr(pr,"ServerMessageType",()=>bn);var ks=(function(n){return n.Data="data",n.Media="media",n})({}),Xt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),wp=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Ip=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),gh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Is=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),bn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),ax="1.5.5",Tp=class extends Pp.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+ax),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Le.log("Server message received:",r)}catch{Le.log("Invalid server message",s.data);return}this.emit(Is.Message,r)},this._socket.onclose=s=>{this._disconnected||(Le.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Is.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Le.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Le.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:bn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Is.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},uh=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ks.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Le.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Le.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Le.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:bn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Le.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(wp.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Le.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(wp.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Le.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Le.log("Listening for data channel"),e.ondatachannel=o=>{Le.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Le.log("Listening for remote stream"),e.ontrack=o=>{Le.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===ks.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Le.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Le.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ks.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:bn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Xt.WebRTC,s),Le.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Xt.WebRTC,i),Le.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Le.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Le.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:bn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Xt.WebRTC,s),Le.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Xt.WebRTC,i),Le.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Le.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Le.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Xt.WebRTC,o),Le.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Le.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Le.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Xt.WebRTC,t),Le.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Le.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Le.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Le.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},hh=class extends Pp.EventEmitter{emitError(e,t){Le.error("Error:",t),this.emit("error",new Ep(`${e}`,t))}},Ep=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},fh=class extends hh{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},dh=class n extends fh{static#e=this.ID_PREFIX="mc_";get type(){return ks.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Bn.randomToken(),this._negotiator=new uh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Le.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case bn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case bn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Le.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Le.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Ap=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",ax),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Le.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Bn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Bn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Le.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ph=class n extends fh{static#e=this.ID_PREFIX="dc_";static#i=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ks.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+rx(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new uh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Le.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Le.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Le.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ip.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case bn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case bn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Le.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Za=class extends ph{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ph.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Le.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},qa=class extends Za{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new lh,this.serialization=gh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Vd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=fE(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Gd(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Le.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Cp=class extends Za{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=gh.None}},Rp=class extends Za{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Bn.chunkedMTU){this.emitError(Ip.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=gh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var mh=class n extends hh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Cp,json:Rp,binary:qa,"binary-utf8":qa,default:qa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Bn.CLOUD_HOST,port:Bn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Bn.randomToken(),config:Bn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Bn.CLOUD_HOST?this._options.secure=Bn.isSecure():this._options.host==Bn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Le.setLogFunction(this._options.logFunction),Le.logLevel=this._options.debug||0,this._api=new Ap(t),this._socket=this._createServerConnection(),!Bn.supports.audioVideo&&!Bn.supports.data){this._delayedAbort(Xt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Bn.validateId(i)){this._delayedAbort(Xt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Xt.ServerError,s))}_createServerConnection(){let e=new Tp(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Is.Message,t=>{this._handleMessage(t)}),e.on(Is.Error,t=>{this._abort(Xt.SocketError,t)}),e.on(Is.Disconnected,()=>{this.disconnected||(this.emitError(Xt.Network,"Lost connection to server."),this.disconnect())}),e.on(Is.Close,()=>{this.disconnected||this._abort(Xt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case bn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case bn.Error:this._abort(Xt.ServerError,i.msg);break;case bn.IdTaken:this._abort(Xt.UnavailableID,`ID "${this.id}" is taken`);break;case bn.InvalidKey:this._abort(Xt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case bn.Leave:Le.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case bn.Expire:this.emitError(Xt.PeerUnavailable,`Could not connect to peer ${s}`);break;case bn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Le.warn(`Offer received for existing Connection ID:${r}`)),i.type===ks.Media){let c=new dh(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===ks.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Le.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Le.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Le.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Xt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Le.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Xt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Le.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new dh(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Le.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Le.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Le.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Le.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Le.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Le.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Xt.ServerError,t))}};var ja=class extends ri{#e;#i;#n;#t=0;#o=!1;#r=!1;peer=null;online=!1;constructor(e,t){super(),this.#e=e,this.#i=t,this.wake=()=>{this.online||(this.#t=0,this.#s(0))},addEventListener("online",this.wake)}get id(){return this.online?this.peer.id:null}async open(e=12e3){this.#u();try{await this.waitOpen(e,!0)}catch(t){throw this.close(),t}return this}waitOpen(e,t=!1){return this.online?Promise.resolve():new Promise((i,s)=>{let r=[],o=(c,l)=>{clearTimeout(a),r.forEach(u=>u()),c(l)},a=setTimeout(()=>o(s,new yn("signal-failed")),e);r.push(this.on("open",()=>o(i))),t&&r.push(this.on("fatal",c=>o(s,new yn(c))))})}#u(){let e=new mh(this.#e(),{debug:0,...this.#i});this.peer=e;let t=s=>r=>{this.peer===e&&!this.#o&&s(r)};e.on("open",t(s=>{this.online=this.#r=!0,this.#t=0,this.emit("open",s)})),e.on("connection",t(s=>this.emit("connection",s))),e.on("call",t(s=>this.emit("call",s))),e.on("error",t(s=>{s.type==="peer-unavailable"?this.emit("peer-unavailable",s):this.#r||this.emit("fatal",s.type==="unavailable-id"?"code-taken":"signal-failed")}));let i=t(()=>{this.online&&(this.online=!1,this.emit("offline")),this.#r&&this.#s()});e.on("disconnected",i),e.on("close",i)}#s(e=Math.min(1e3*2**this.#t++,15e3)){clearTimeout(this.#n),this.#n=setTimeout(()=>{this.#o||this.online||!this.#r||(this.peer.destroyed?this.#u():this.peer.disconnected&&this.peer.reconnect())},e)}close(){this.#o=!0,this.online=!1,clearTimeout(this.#n),removeEventListener("online",this.wake),this.peer?.destroy()}};var _E="@sapphi-red/web-noise-suppressor/noise-gate",PI=class extends AudioWorkletNode{constructor(n,{openThreshold:e,closeThreshold:t=e,holdMs:i,maxChannels:s}){super(n,_E,{processorOptions:{openThreshold:e,closeThreshold:t,holdMs:i,maxChannels:s}})}};var xE="@sapphi-red/web-noise-suppressor/gtcrn",II=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,xE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var vE="@sapphi-red/web-noise-suppressor/rnnoise",cx=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,vE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var yE="@sapphi-red/web-noise-suppressor/speex",kI=class extends AudioWorkletNode{constructor(n,{maxChannels:e,wasmBinary:t}){super(n,yE,{processorOptions:{maxChannels:e,wasmBinary:t}})}destroy(){this.port.postMessage("destroy")}};var hx=()=>new URL("./assets/voice/",document.baseURI).href,_h,lx=new WeakSet;async function ux(n){let e=await fetch(hx()+n);if(!e.ok)throw new Error(`${n}: ${e.status}`);let t=await e.arrayBuffer();if(!WebAssembly.validate(t))throw new Error(`${n} \u7121\u6CD5\u5728\u9019\u500B\u700F\u89BD\u5668\u57F7\u884C`);return t}async function fx(n){if(lx.has(n))return!0;if(!n.audioWorklet||n.sampleRate!==48e3)return!1;try{return _h??=ux("rnnoise_simd.wasm").catch(()=>ux("rnnoise.wasm")),await Promise.all([_h,n.audioWorklet.addModule(`${hx()}rnnoise-worklet.js`)]),lx.add(n),!0}catch(e){return _h=void 0,console.warn("[net] AI \u53BB\u96DC\u97F3\u6C92\u6709\u8F09\u5165\uFF0C\u6539\u7528\u700F\u89BD\u5668\u5167\u5EFA\u7684\u8655\u7406",e),!1}}async function dx(n,e){let t=new cx(n,{maxChannels:1,wasmBinary:await _h}),i=n.createMediaStreamDestination();i.channelCount=1,t.connect(i);let s=!1;return{track:i.stream.getAudioTracks()[0],node:t,run(r){r!==s&&(s=r,r?e.connect(t):e.disconnect(t))},stop(){this.run(!1),t.disconnect(),t.destroy()}}}var bE=15e3,ME=15e3,SE=6e3,wE=n=>({audio:{echoCancellation:"all",noiseSuppression:!n,autoGainControl:!0,channelCount:1}});function kp(n){return n?.name==="NotAllowedError"||n?.name==="SecurityError"?"mic-denied":n?.name==="NotFoundError"||n?.name==="OverconstrainedError"?"mic-missing":"mic-failed"}var xh=class extends ri{joined=!1;muted=!1;deafened=!1;levels={};#e;#i=null;#n=null;#t=null;#o=null;#r=null;#u=null;#s=new Map;#l=new Map;#g=new Map;#h=new Set;#a=[];#c=null;#p=!1;#f={};#d=!1;#_=0;constructor(e){super(),this.#e=e}get hasMic(){return!!this.#i}get live(){return this.joined&&!!this.#i&&!this.muted&&ju(this.#e.comms,this.#e.id)}get cleaning(){return!!this.#n&&this.#t?.state==="running"}get peers(){return Object.fromEntries([...this.#s].map(([e,t])=>[e,t.state]))}attach(){this.#p=!0;let{signal:e}=this.#e;e.on("call",t=>{t.metadata?.kind!=="video"&&this.#T(t)}),e.on("open",()=>this.#v()),this.#e.on("players",()=>this.#v()),this.#e.on("comms",()=>this.#m())}async join({mic:e=!0}={}){if(!this.#p)return{ok:!1,error:"closed"};this.#y();let t=this.#_,i;if(e&&!this.#i)try{let s=this.#t,r=await fx(s),o=await navigator.mediaDevices.getUserMedia(wE(r));if(t!==this.#_)return o.getTracks().forEach(a=>a.stop()),{ok:!1,error:"left"};await this.#C(o,r)}catch(s){i=kp(s)}return t!==this.#_?{ok:!1,error:"left"}:(this.joined=!0,this.#a.length||(this.#a=[setInterval(()=>this.#v(),2e3),setInterval(()=>this.#P(),200)]),this.announce(),this.#m(),this.#v(),this.emit("state",this.#x()),{ok:!0,mic:this.hasMic,...i&&{error:i}})}leave(){this.#_++,this.#a.forEach(clearInterval),this.#a=[];for(let e of[...this.#s.keys()])this.#S(e);this.#l.clear(),this.#h.clear(),this.#i?.stop(),this.#n?.stop(),this.#n=this.#i=this.#r=this.#o=null,this.#t?.close().catch(()=>{}),this.#t=null,this.#c?.remove(),this.#c=null,this.levels={},this.joined&&(this.joined=!1,this.announce(),this.emit("state",this.#x()))}setMuted(e){this.muted=!!e,this.#m(),this.announce(),this.emit("state",this.#x())}setDeafened(e){this.deafened=!!e,this.#m(),this.emit("state",this.#x())}setVolume(e,t){this.#g.set(e,Math.min(1,Math.max(0,t))),this.#m()}resume(){this.#d=!1,this.#t?.resume().catch(()=>{});for(let e of this.#s.values())this.#E(e)}announce(){if(!this.#p||this.#e.status==="closed")return;let e=this.joined?this.#i?this.muted?"muted":"mic":"listen":null;(e||this.#e.me?.voice)&&this.#e.setVoiceState(e)}#x(){return{joined:this.joined,mic:this.hasMic,cleaning:this.cleaning,muted:this.muted,deafened:this.deafened,live:this.live}}#y(){if(this.#t){this.#t.resume().catch(()=>{});return}try{this.#t=new AudioContext({sampleRate:48e3,latencyHint:"interactive"})}catch{this.#t=new AudioContext}this.#t.onstatechange=()=>this.#m(),this.#t.resume().catch(()=>{}),this.#o=this.#t.createMediaStreamDestination().stream.getAudioTracks()[0],this.#c=document.createElement("div"),this.#c.hidden=!0,document.body.append(this.#c)}async#C(e,t){let i=e.getAudioTracks()[0];this.#i=i,this.#r=this.#t.createAnalyser(),this.#r.fftSize=512,this.#u=new Float32Array(this.#r.fftSize);let s=this.#t.createMediaStreamSource(e);if(t)try{let r=await dx(this.#t,s);if(this.#i!==i)return r.stop();this.#n=r,r.node.connect(this.#r)}catch(r){console.warn("[net] AI \u53BB\u96DC\u97F3\u555F\u52D5\u5931\u6557",r)}this.#n||s.connect(this.#r),i.addEventListener("ended",async()=>{this.#i===i&&(this.#n?.stop(),this.#n=this.#i=this.#r=null,this.#m(),await this.join())})}#v(){if(!this.joined)return;let{players:e,id:t,signal:i}=this.#e,s=new Map(e.filter(r=>r.id!==t&&!r.isBot).map(r=>[r.id,r]));for(let[r,o]of this.#s){let a=s.get(r);(!a||a.online&&(!a.voice||a.peerId!==o.peerId))&&this.#S(r)}for(let r of[...this.#h])this.#T(r);if(i.online)for(let[r,o]of s){if(!o.voice||!o.peerId||this.#s.has(r)||t>r||(this.#l.get(r)?.at??0)>Date.now())continue;let a=i.peer.call(o.peerId,this.#b(r));a&&this.#R(r,a)}}#T(e){let t=this.#e.players.find(i=>i.peerId===e.peer&&i.id!==this.#e.id);if(!this.joined||!t){this.#h.has(e)||(this.#h.add(e),setTimeout(()=>{this.#h.delete(e)&&e.close()},8e3));return}if(this.#h.delete(e),t.id>this.#e.id)return e.close();this.#S(t.id),e.answer(this.#b(t.id)),this.#R(t.id,e)}#b(e){return new MediaStream([this.#M(e)??this.#o])}#M(e){return this.live&&hr(this.#e.comms,this.#e.id,e)?this.cleaning?this.#n.track:this.#i:this.#o}#R(e,t){let i={id:e,call:t,peerId:t.peer,state:"connecting",audio:null};this.#s.set(e,i);let s=t.peerConnection,r=()=>{if(this.#s.get(e)!==i)return;this.#S(e);let a=(this.#l.get(e)?.tries??0)+1;this.#l.set(e,{tries:a,at:Date.now()+Math.min(1e3*2**a,bE)}),this.emit("peers",{...this.peers,...a>=3&&{[e]:"failed"}})};i.setup=setTimeout(r,ME),t.on("stream",a=>{if(this.#s.get(e)!==i||i.audio)return;let c=document.createElement("audio");c.autoplay=!0,c.setAttribute("playsinline",""),c.srcObject=a,this.#c.append(c),i.audio=c,this.#m(),this.#E(i)}),t.on("close",r),t.on("error",r);let o=()=>{let a=s.iceConnectionState;clearTimeout(i.drop),a==="connected"||a==="completed"?(clearTimeout(i.setup),this.#l.delete(e),i.state="connected",this.#m(),this.emit("peers",this.peers)):a==="failed"||a==="closed"?r():a==="disconnected"&&(i.drop=setTimeout(r,SE))};s?.addEventListener("iceconnectionstatechange",o),this.emit("peers",this.peers)}#S(e){let t=this.#s.get(e);t&&(this.#s.delete(e),clearTimeout(t.setup),clearTimeout(t.drop),t.audio&&(t.audio.srcObject=null,t.audio.remove()),t.call.close(),this.#w(e,0),this.emit("peers",this.peers))}#E(e){e.audio?.play().catch(t=>{t.name!=="NotAllowedError"||this.#d||(this.#d=!0,this.emit("blocked"))})}#m(){let{comms:e,id:t}=this.#e;this.#i&&(this.#i.enabled=this.live),this.#n&&(this.#n.track.enabled=this.live,this.#n.run(this.live));for(let[i,s]of this.#s){let r=s.call.peerConnection?.getSenders()[0],o=this.#M(i);if(r&&o&&r.track!==o&&r.replaceTrack(o).catch(()=>{}),s.audio){let a=this.#g.get(i)??1;s.audio.volume=a,s.audio.muted=this.deafened||a===0||!Fd(e,i,t)}}}#P(){if(this.#r){this.#r.getFloatTimeDomainData(this.#u);let e=0;for(let t of this.#u)e+=t*t;this.#w(this.#e.id,this.live?Math.sqrt(e/this.#u.length)*2:0)}for(let[e,t]of this.#s){let s=t.call.peerConnection?.getReceivers()[0]?.getSynchronizationSources?.()[0]?.audioLevel??0;this.#w(e,t.audio&&!t.audio.muted?s:0)}}#w(e,t){let i=Date.now(),s=Math.min(1,t);s>.02&&(this.#f[e]=i+350);let r=s>0&&i<(this.#f[e]??0),o=this.levels[e]??0,a=r?Math.max(.05,Math.round(s*100)/100):0;o!==a&&(this.levels={...this.levels,[e]:a},this.emit("speaking",this.levels))}};var Lp=8,gx=globalThis.matchMedia?.("(pointer: coarse)").matches??!1,TE=gx?500:1e3,px=gx?12:15,EE=15e3,vh=class extends ri{self=null;streams={};#e;#i="user";#n=new Map;#t=new Map;#o=new Map;#r=new Set;#u;#s=0;#l=!1;constructor(e){super(),this.#e=e,this.onVisible=()=>this.#h()}get active(){return!!this.self}attach(){this.#l=!0;let{signal:e}=this.#e;e.on("call",t=>{t.metadata?.kind==="video"&&this.#p(t)}),e.on("open",()=>this.#c()),this.#e.on("players",()=>this.#c()),this.#e.on("comms",()=>this.#c())}async start(){if(!this.#l)return{ok:!1,error:"closed"};if(this.self)return{ok:!0};let e=++this.#s;if(this.#e.players.filter(r=>r.camera&&r.id!==this.#e.id).length>=Lp)return{ok:!1,error:"camera-full"};let i;try{i=await this.#g()}catch(r){return{ok:!1,error:mx(r)}}if(e!==this.#s)return Ja(i),{ok:!1,error:"left"};let s=await this.#e.setCameraState(!0);return!s.ok||e!==this.#s?(Ja(i),{ok:!1,error:s.error??"left"}):(this.#a(i),this.#u=setInterval(()=>this.#c(),2e3),document.addEventListener("visibilitychange",this.onVisible),this.#c(),{ok:!0})}stop(){this.#s++,clearInterval(this.#u),document.removeEventListener("visibilitychange",this.onVisible);for(let e of[...this.#n.keys()])this.#d(this.#n,e);this.#o.clear(),this.self&&(Ja(this.self),this.self=null,this.#e.status!=="closed"&&this.#e.setCameraState(!1),this.emit("state",{active:!1}))}leave(){this.stop();for(let e of[...this.#t.keys()])this.#d(this.#t,e)}async flip(){if(!this.self)return{ok:!1,error:"closed"};let e=this.#s;this.#i=this.#i==="user"?"environment":"user",Ja(this.self);let t;try{t=await this.#g()}catch(s){return this.stop(),{ok:!1,error:mx(s)}}if(e!==this.#s)return Ja(t),{ok:!1,error:"left"};this.#a(t);let i=t.getVideoTracks()[0];for(let s of this.#n.values())s.call.peerConnection?.getSenders()[0]?.replaceTrack(i).catch(()=>{});return{ok:!0}}async announce(){if(!this.self)return;(await this.#e.setCameraState(!0)).error==="camera-full"&&this.stop()}#g(){return navigator.mediaDevices.getUserMedia({video:{width:{ideal:320},height:{ideal:240},frameRate:{ideal:px,max:20},facingMode:this.#i}})}#h(){this.self?.getVideoTracks().forEach(e=>{e.enabled=document.visibilityState==="visible"})}#a(e){this.self=e;let t=e.getVideoTracks()[0];t.contentHint="motion",t.addEventListener("ended",()=>{this.self===e&&this.stop()}),this.#h(),this.emit("state",{active:!0})}#c(){let{players:e,id:t,comms:i,signal:s}=this.#e,r=new Map(e.filter(a=>!a.isBot&&a.id!==t).map(a=>[a.id,a]));for(let[a,c]of this.#t){let l=r.get(a);(!l||!Ju(i,a,t)||l.online&&(!l.camera||l.peerId!==c.peerId))&&this.#d(this.#t,a)}for(let a of[...this.#r])this.#p(a);let o=a=>a&&Ju(i,t,a.id);for(let[a,c]of this.#n){let l=r.get(a);(!o(l)||l.online&&l.peerId!==c.peerId)&&this.#d(this.#n,a)}if(!(!this.self||!s.online)){for(let[a,c]of r){if(!o(c)||!c.online||!c.peerId||this.#n.has(a)||(this.#o.get(a)?.at??0)>Date.now())continue;let l=s.peer.call(c.peerId,this.self,{metadata:{kind:"video"}});l&&this.#f(this.#n,a,l)}this.#_()}}#p(e){let{players:t,id:i,comms:s}=this.#e,r=t.find(o=>o.peerId===e.peer&&o.id!==i);if(!r?.camera||!Ju(s,r.id,i)){this.#r.has(e)||(this.#r.add(e),setTimeout(()=>{this.#r.delete(e)&&e.close()},8e3));return}this.#r.delete(e),this.#d(this.#t,r.id),e.answer(),this.#f(this.#t,r.id,e),e.on("stream",o=>{this.#t.get(r.id)?.call===e&&(this.streams={...this.streams,[r.id]:o},this.emit("streams",this.streams))})}#f(e,t,i){let s={call:i,peerId:i.peer};e.set(t,s);let r=()=>{if(e.get(t)!==s||(this.#d(e,t),e!==this.#n))return;let a=(this.#o.get(t)?.tries??0)+1;this.#o.set(t,{tries:a,at:Date.now()+Math.min(1e3*2**a,EE)})};s.timer=setTimeout(r,15e3),i.on("close",r),i.on("error",r);let o=i.peerConnection;o?.addEventListener("iceconnectionstatechange",()=>{clearTimeout(s.timer);let a=o.iceConnectionState;a==="connected"||a==="completed"?(this.#o.delete(t),this.#_()):a==="failed"||a==="closed"?r():s.timer=setTimeout(r,a==="disconnected"?6e3:15e3)})}#d(e,t){let i=e.get(t);if(i&&(e.delete(t),clearTimeout(i.timer),i.call.close(),e===this.#t&&this.streams[t])){let{[t]:s,...r}=this.streams;this.streams=r,this.emit("streams",r)}}#_(){let e=this.#n.size;if(!e)return;let t=Math.round(Math.min(300,TE/e)),i=t>=200?1:t>=120?1.5:2;for(let s of this.#n.values()){let r=s.call.peerConnection?.getSenders()[0],o=r?.getParameters();!o?.encodings?.length||s.kbps===t||(Object.assign(o.encodings[0],{maxBitrate:t*1e3,maxFramerate:e>5?8:px,scaleResolutionDownBy:i}),s.kbps=t,r.setParameters(o).catch(()=>{s.kbps=0}))}}},Ja=n=>n.getTracks().forEach(e=>e.stop());function mx(n){return n?.name==="NotAllowedError"||n?.name==="SecurityError"?"camera-denied":n?.name==="NotFoundError"||n?.name==="OverconstrainedError"?"camera-missing":"camera-failed"}var Op=1,_x=12,xx=2e3,vx=8e3,AE=6e4,CE=12e4,RE=4e5,PE=3e5,IE=16e3,kE=12,yx=100,Mh="eclipse-village:session",bx=3*3600*1e3,Mx=["removed","version","in-progress","full"],LE=["\u963F\u79BE","\u5C0F\u6EFF","\u77F3\u982D","\u4E5D\u6708","\u8C46\u5B50","\u963F\u5D50","\u677E\u5B50","\u971C\u971C","\u8001\u9EA5","\u7C73\u7C92","\u963F\u71C8","\u9752\u82D4"],Dp=n=>`eclipse-village-${Op}-${n}`,Np=n=>`eclipse-village:seat:${n}`,DE=(n,e)=>new Promise(t=>{let i=setTimeout(t,n);e?.(()=>{clearTimeout(i),t()})}),yh=class{lastSeen=Date.now();dead=!1;constructor(e,t,i){this.conn=e,this.onDown=i,e.on("data",s=>{if(this.dead||typeof s!="string"||s.length>RE)return;this.lastSeen=Date.now();let r;try{r=JSON.parse(s)}catch{return}r&&typeof r=="object"&&t(r)}),e.on("close",()=>this.down()),e.on("error",()=>this.down())}send(e){if(this.dead||!this.conn.open)return!1;try{return this.conn.send(JSON.stringify(e)),!0}catch{return!1}}down(){if(!this.dead){this.dead=!0;try{this.conn.close()}catch{}this.onDown?.()}}},bh=class extends ri{code;id;signal;players=[];settings={};comms=Zu(Yu);view=null;locked=!1;messages=[];clips=new Map;status="connecting";error=null;#e;#i=Date.now();#n;constructor(){super(),this.voice=new xh(this),this.video=new vh(this),this.#e=setInterval(()=>{let e=Date.now(),t=e-this.#i>4e3;this.#i=e,this.tick(e,t)},1e3),this.onVisible=()=>{document.visibilityState==="visible"&&(this.#t(),this.wake())},this.onHide=()=>this.goodbye(),document.addEventListener("visibilitychange",this.onVisible),addEventListener("pagehide",this.onHide),this.#t()}get me(){return this.players.find(e=>e.id===this.id)??null}get hostId(){return this.players.find(e=>e.isHost)?.id??null}setStatus(e,t){this.status===e||this.status==="closed"||(this.status=e,this.error=t??null,this.emit("status",e))}sendAction(e){return this.request("action",e)}sendChat({text:e,to:t=null}){return this.request("chat",{text:e,to:t})}sendClip(e,{to:t=null}={}){let{clipId:i,mime:s,data:r,ms:o}=e;return this.request("clip",{clipId:i,mime:s,data:r,ms:o,to:t})}setProfile({name:e,profile:t}={}){return this.request("profile",{name:e,profile:t})}setVoiceState(e){return this.request("voice",{state:e})}setCameraState(e){return this.request("camera",{on:e})}applySettings(e){let t=e.together&&!this.settings.together;this.settings=e,t&&(this.voice.leave(),this.video.stop()),this.emit("settings",e)}addMessage(e){this.messages.some(t=>t.id===e.id)||(this.messages.push(e),this.messages.length>yx&&this.messages.shift(),this.emit("chat",e))}addClip(e,t=!1){this.clips.has(e.clipId)||(this.clips.set(e.clipId,e),this.clips.size>kE&&this.clips.delete(this.clips.keys().next().value),t||this.emit("clip",e))}async#t(){if(!(this.status==="closed"||document.visibilityState!=="visible"))try{let e=await navigator.wakeLock?.request("screen");this.status==="closed"?e?.release():this.#n=e}catch{}}close(e){if(this.status==="closed")return;let t=this.status!=="connecting";this.voice.leave(),this.video.leave(),this.setStatus("closed",e),clearInterval(this.#e),document.removeEventListener("visibilitychange",this.onVisible),removeEventListener("pagehide",this.onHide),this.#n?.release().catch(()=>{}),(t||Mx.includes(e))&&lo("sessionStorage",Mh,null),this.emit("closed",e==="left"?null:e),setTimeout(()=>this.signal?.close(),300)}},Ka=class n extends bh{isHost=!0;appState=null;#e=new Map;#i=new Set;#n=new Set;#t=[];#o=null;#r=null;#u=null;#s;static async create({name:e,profile:t,peerOptions:i,saved:s}={}){let r=new n;try{await r.#l({name:e,profile:t,peerOptions:i,saved:s})}catch(o){throw r.close(o.code),o}return r}async#l({name:e,profile:t,peerOptions:i,saved:s}){if(s){Object.assign(this,{code:s.code,id:s.id,settings:s.settings,locked:s.locked,comms:Zu(s.comms),appState:s.appState});for(let o of s.seats)this.#e.set(o.id,{...o,link:null,voice:null,seen:new Map,offlineAt:o.isBot?null:Date.now()});this.#n=new Set(s.removed),this.#t=s.messages,this.messages=this.#t.map(o=>this.#b(o,this.id)),this.#e.get(this.id).offlineAt=null}else this.id=jn(8),this.#g({id:this.id,name:e,profile:t,token:jn(24)});let r=Date.now()+(s?45e3:0);for(let o=0;;o++){s||(this.code=X_());let a=Dp(this.code);this.signal=new ja(()=>a,i);try{await this.signal.open();break}catch(c){if(!(c.code==="code-taken"&&(s?Date.now()<r:o<5)))throw c;s&&await Xu(1500)}}this.signal.on("connection",o=>this.#p(o)),this.signal.on("open",()=>this.#a()),this.voice.attach(),this.video.attach(),this.setStatus("connected"),this.#a()}#g({id:e=jn(8),name:t,profile:i,token:s=null,isBot:r=!1}){let o=new Set([...this.#e.values()].map(u=>u.name)),a=qu(t),c=a;for(let u=2;o.has(c);u++)c=`${a}${u}`;let l={id:e,name:c,profile:Od(i,500)??{},token:s,isBot:r,link:null,voice:null,offlineAt:null,seen:new Map};return this.#e.set(e,l),l}#h(e){return e.isBot||e.id===this.id||!!e.link}#a(){this.players=[...this.#e.values()].map(e=>({id:e.id,name:e.name,profile:e.profile,isBot:e.isBot,isHost:e.id===this.id,online:this.#h(e),voice:this.#h(e)?e.voice:null,camera:this.#h(e)&&!!e.camera,peerId:e.isBot?null:e.id===this.id?Dp(this.code):e.link?.conn.peer??null})),this.#c({t:"players",players:this.players,locked:this.locked}),this.emit("players",this.players),this.#A()}#c(e,t){for(let i of this.#e.values())i.link&&i.id!==t&&i.link.send(e)}#p(e){let t=null,i=new yh(e,s=>{s.t==="ping"?i.send({t:"pong",at:s.at,now:Date.now()}):s.t==="hello"&&!t?t=this.#d(i,s):t?.link===i&&this.#_(t,s)},()=>{this.#i.delete(i),t?.link===i&&(t.link=null,t.voice=null,t.camera=!1,t.offlineAt=Date.now(),this.#e.has(t.id)&&this.#a())});this.#i.add(i)}#f(e,t){return e.send({t:"refuse",error:t}),setTimeout(()=>e.down(),500),null}#d(e,t){if(t.v!==Op)return this.#f(e,"version");let i=typeof t.token=="string"&&t.token.length>=16&&t.token.length<=64?t.token:null;if(!i)return this.#f(e,"version");if(this.#n.has(i)||this.#n.has(t.seat))return this.#f(e,"removed");let s=[...this.#e.values()].find(o=>o.token===i&&o.id!==this.id);if(!s&&t.seat&&(s=[...this.#e.values()].find(o=>o.token===t.seat&&o.id!==this.id),s?.link&&Date.now()-s.link.lastSeen<xx+1500&&(s=null),s&&(s.token=i)),!s){if(this.locked)return this.#f(e,"in-progress");if(this.#e.size>=_x)return this.#f(e,"full");s=this.#g({name:t.name,profile:t.profile,token:i})}let r=s.link;s.link=e,s.offlineAt=null,s.voice=null,s.camera=!1,r&&(r.tab!==t.tab&&r.send({t:"bye",reason:"replaced"}),setTimeout(()=>r.down(),500)),e.tab=t.tab,e.lastView=null,e.send({t:"welcome",id:s.id,now:Date.now(),settings:this.settings,comms:this.comms,messages:this.#t.filter(o=>this.#T(o,s.id)).map(o=>this.#b(o,s.id))}),this.#a();for(let o of this.clips.values())o.audience.includes(s.id)&&e.send({t:"clip",clip:this.#E(o)});return this.#m(s),s}async#_(e,t){if(t.t==="gone")return e.link.down();if(t.t==="leave")return this.#P(e);if(t.t!=="req"||typeof t.seq!="string")return;e.seen.has(t.seq)||(e.seen.set(t.seq,this.#x(e,t.kind,t.body)),e.seen.size>60&&e.seen.delete(e.seen.keys().next().value));let i=await e.seen.get(t.seq);e.link?.send({t:"res",seq:t.seq,result:i})}request(e,t){return this.status==="closed"?Promise.resolve({ok:!1,error:"closed"}):this.#x(this.#e.get(this.id),e,JSON.parse(JSON.stringify(t??null)))}async#x(e,t,i){if(!i||typeof i!="object")return{ok:!1,error:"empty"};if(t==="action")return this.#y(e.id,i);if(t==="chat")return this.#R(e,i);if(t==="clip")return this.#S(e,i);if(t==="voice")return e.voice=["mic","muted","listen"].includes(i.state)?i.state:null,this.#a(),{ok:!0};if(t==="camera"){let s=[...this.#e.values()].filter(r=>r!==e&&r.camera).length;return i.on&&s>=Lp?{ok:!1,error:"camera-full"}:(e.camera=!!i.on,this.#a(),{ok:!0})}if(t==="profile"){if(i.name!=null&&!this.locked){let s=qu(i.name),r=s;for(let o=2;[...this.#e.values()].some(a=>a!==e&&a.name===r);o++)r=`${s}${o}`;e.name=r}return i.profile&&(e.profile=Od({...e.profile,...i.profile},500)??e.profile),this.#a(),{ok:!0}}return{ok:!1,error:"bad-target"}}async#y(e,t){if(!this.#o)return{ok:!1,error:"closed"};try{let i=await this.#o(e,t);return i&&typeof i=="object"?{...i,ok:i.ok!==!1}:{ok:i!==!1}}catch(i){return console.error("[net] \u8655\u7406\u73A9\u5BB6\u52D5\u4F5C\u6642\u51FA\u932F",i),{ok:!1,error:"host-error"}}}#C(e,t){if(this.comms.silenced.includes(e.id))return"silenced";if(t!=null){if(!this.#e.get(t)||t===e.id||!hr(this.comms,e.id,t))return"bad-target";if(!this.comms.whisper)return"whisper-off"}else if(!this.comms.chat)return"chat-off";let i=Date.now();return e.recent=(e.recent??[]).filter(s=>i-s<5e3),e.recent.length>=6?"too-fast":(e.recent.push(i),null)}#v(e,t){return t!=null?[e,t]:[...this.#e.keys()].filter(i=>hr(this.comms,e,i))}#T(e,t){return!e.audience||e.to!=null||e.audience.includes(t)}#b({audience:e,...t},i){if(t.to==null||e.includes(i))return t;let{text:s,...r}=t;return{...r,hidden:!0}}#M(e){this.#t.push(e),this.#t.length>yx&&this.#t.shift();for(let t of this.#e.values()){if(!this.#T(e,t.id))continue;let i=this.#b(e,t.id);t.id===this.id?this.addMessage(i):t.link?.send({t:"chat",msg:i})}this.#A()}#R(e,{text:t,to:i=null}){let s=Nd(t);if(!s)return{ok:!1,error:"empty"};if([...s].length>200)return{ok:!1,error:"too-long"};let r=this.#C(e,i);return r?{ok:!1,error:r}:(this.#M({id:jn(10),at:Date.now(),from:e.id,kind:i==null?"say":"whisper",text:s,to:i,audience:i==null&&!this.comms.groups?null:this.#v(e.id,i)}),{ok:!0})}async#S(e,{clipId:t,mime:i,data:s,ms:r,to:o=null}){if(typeof t!="string"||!/^[a-z0-9]{8,32}$/.test(t)||this.clips.has(t)||typeof i!="string"||!/^audio\/[\w.+-]+(;[ \w.="+-]*)?$/.test(i)||typeof s!="string"||!s||!(r>0))return{ok:!1,error:"empty"};if(s.length>PE||r>IE)return{ok:!1,error:"too-long"};let a=this.#C(e,o);if(a)return{ok:!1,error:a};let c=this.#v(e.id,o);if(this.locked&&this.#o){let u=await this.#y(e.id,{type:"clip",clipId:t,ms:r,...o!=null&&{to:o}});if(!u.ok)return u}let l={clipId:t,from:e.id,to:o,mime:i,data:s,ms:Math.round(r),at:Date.now(),audience:c};this.addClip(l,!c.includes(this.id));for(let u of c)this.#e.get(u)?.link?.send({t:"clip",clip:this.#E(l)});return this.locked||this.#M({id:t,at:l.at,from:e.id,kind:"clip",clipId:t,ms:l.ms,to:o,audience:this.comms.groups||o!=null?c:null}),{ok:!0}}#E({audience:e,...t}){return t}onAction(e){this.#o=e}setViewProvider(e){this.#r=e,this.pushViews()}pushViews(){for(let e of this.#e.values())(e.link||e.id===this.id)&&this.#m(e)}#m(e){if(!this.#r)return;let t;try{t=this.#r(e.id)??null}catch(s){console.error("[net] \u7522\u751F\u73A9\u5BB6\u756B\u9762\u6642\u51FA\u932F",s);return}let i=JSON.stringify(t&&{...t,now:0});if(e.id===this.id){if(i===this.#u)return;this.#u=i,this.view=JSON.parse(JSON.stringify(t)),this.emit("view",this.view)}else e.link&&i!==e.link.lastView&&e.link.send({t:"view",view:t})&&(e.link.lastView=i)}setSettings(e){this.applySettings(JSON.parse(JSON.stringify({...this.settings,...e}))),this.#c({t:"settings",settings:this.settings}),this.#A()}setComms(e){let t=Zu(e,Yu);JSON.stringify(t)!==JSON.stringify(this.comms)&&(this.comms=t,this.#c({t:"comms",comms:t}),this.emit("comms",t),this.#A())}setLocked(e){this.locked=!!e,this.#a()}addBot({name:e,profile:t}={}){if(this.#e.size>=_x)return null;let i=new Set([...this.#e.values()].map(r=>r.name)),s=this.#g({isBot:!0,name:e??LE.find(r=>!i.has(r)),profile:t});return this.#a(),this.players.find(r=>r.id===s.id)}removePlayer(e){let t=this.#e.get(e);!t||e===this.id||(t.token&&this.#n.add(t.token),t.link?.send({t:"bye",reason:"removed"}),this.#w(t))}#P(e){this.locked?e.link?.down():this.#w(e)}#w(e){this.#e.delete(e.id);let t=e.link;e.link=null,setTimeout(()=>t?.down(),500),this.#a()}postChat({from:e,text:t}){this.#M({id:jn(10),at:Date.now(),from:e,kind:e?"say":"system",text:Nd(t),to:null,audience:e&&this.comms.groups?this.#v(e,null):null})}saveState(e){this.appState=e,this.#A()}#A(){this.#s||this.status!=="connected"||(this.#s=setTimeout(()=>{this.#s=null,this.#I()},200))}#I(){this.status==="connected"&&lo("sessionStorage",Mh,{role:"host",at:Date.now(),code:this.code,id:this.id,settings:this.settings,comms:this.comms,locked:this.locked,appState:this.appState,removed:[...this.#n],messages:this.#t.filter(e=>e.kind!=="clip"),seats:[...this.#e.values()].map(({id:e,name:t,profile:i,token:s,isBot:r})=>({id:e,name:t,profile:i,token:s,isBot:r}))})}now(){return Date.now()}tick(e,t){let i=!1;for(let s of this.#i)t?s.lastSeen=e:e-s.lastSeen>vx&&s.down();for(let s of this.#e.values())!this.locked&&s.offlineAt&&!t&&e-s.offlineAt>AE&&(this.#e.delete(s.id),i=!0);i&&this.#a()}wake(){this.signal?.wake()}retry(){this.wake()}goodbye(){this.#I(),this.#c({t:"gone"})}leave(){this.#c({t:"bye",reason:"host-left"}),this.close("left")}},Qa=class n extends bh{isHost=!1;#e=null;#i;#n;#t;#o;#r=0;#u=1/0;#s=0;#l=new Map;#g=0;#h=jn(6);#a=jn(8);#c=!1;#p=null;static async join({code:e,name:t,profile:i,peerOptions:s,token:r,tab:o,seat:a}={}){let c=ur(e);if(!c)throw new yn("room-not-found");let l=new n;l.code=c,l.#i=r??jn(24),l.#n=a,o&&(l.#a=o),l.#t=qu(t),l.#o=i,l.signal=new ja(()=>`ev-${jn(20)}`,s);try{await l.signal.open(),await l.#f(15e3)}catch(u){throw l.close(u.code),u}return l.voice.attach(),l.video.attach(),l}#f(e){return new Promise((t,i)=>{let s=this.signal.peer.connect(Dp(this.code),{reliable:!0});if(!s)return i(new yn("signal-failed"));let r=!1,o=new yh(s,u=>{if(u.t==="refuse")return l(new yn(u.error));if(u.t==="welcome"&&!r)return this.#d(o,u),l();this.#e===o&&this.#_(u)},()=>{l(new yn("connect-failed")),this.#e===o&&this.#x()}),a=this.signal.on("peer-unavailable",()=>l(new yn("room-not-found"))),c=setTimeout(()=>l(new yn("connect-failed")),e),l=u=>{r||(r=!0,clearTimeout(c),a(),u?(i(u),o.down()):t())};s.on("open",()=>o.send({t:"hello",v:Op,name:this.#t,profile:this.#o,token:this.#i,seat:this.#n,tab:this.#a}))})}#d(e,t){this.#e=e,this.id=t.id,this.applySettings(t.settings),this.comms=t.comms,this.#r=t.now-Date.now(),this.#u=1/0,this.#s=0;let i={role:"guest",at:Date.now(),code:this.code,name:this.#t,profile:this.#o,token:this.#i,tab:this.#a};lo("sessionStorage",Mh,i),lo("localStorage",Np(this.code),{at:i.at,token:this.#i}),this.setStatus("connected"),this.emit("comms",this.comms);for(let s of t.messages)this.addMessage(s);for(let s of this.#l.values())e.send(s.msg);this.voice.announce(),this.video.announce()}#_(e){if(e.t==="pong"){let t=Date.now(),i=t-e.at;i<=this.#u&&(this.#u=i,this.#r=e.now+i/2-t)}else e.t==="players"?(this.players=e.players,this.locked=e.locked,this.emit("players",this.players)):e.t==="view"?(this.view=e.view,this.emit("view",this.view)):e.t==="chat"?this.addMessage(e.msg):e.t==="clip"?this.addClip(e.clip):e.t==="comms"?(this.comms=e.comms,this.emit("comms",this.comms)):e.t==="settings"?this.applySettings(e.settings):e.t==="res"?(this.#l.get(e.seq)?.resolve(e.result),this.#l.delete(e.seq)):e.t==="gone"?this.#e.down():e.t==="bye"&&this.close(e.reason)}request(e,t){return this.status==="closed"?Promise.resolve({ok:!1,error:"closed"}):new Promise(i=>{let s=`${this.#h}-${++this.#g}`,r={t:"req",seq:s,kind:e,body:t};this.#l.set(s,{msg:r,resolve:i}),this.#e?.send(r)})}#x(){this.#e=null;for(let[e,t]of this.#l)["voice","camera"].includes(t.msg.kind)&&(t.resolve({ok:!1,error:"connect-failed"}),this.#l.delete(e));this.status!=="closed"&&(this.setStatus("reconnecting"),this.#y())}async#y(){if(this.#c)return;this.#c=!0;let e=Date.now();for(let t=0;this.status!=="closed"&&!this.#e;t++){if(Date.now()-e>CE){this.setStatus("lost","connect-failed");break}if(t&&await DE(Math.min(500*2**t,5e3),i=>{this.#p=i}),this.status==="closed")break;try{if(await this.signal.waitOpen(8e3),this.status==="closed")break;await this.#f(9e3)}catch(i){Mx.includes(i.code)&&this.close(i.code)}}this.#c=!1}now(){return Math.round(Date.now()+this.#r)}tick(e,t){let i=this.#e;if(i){if(t)i.lastSeen=e;else if(e-i.lastSeen>vx)return i.down();(e-this.#s>=xx||t)&&(this.#s=e,i.send({t:"ping",at:e}))}}wake(){this.signal?.wake(),this.#p?.(),this.tick(Date.now(),!0)}retry(){if(this.status!=="lost")return this.wake();this.setStatus("reconnecting"),this.signal.wake(),this.#y()}goodbye(){this.#e?.send({t:"gone"})}close(e){if(this.status==="closed")return;super.close(e),this.#p?.();for(let i of this.#l.values())i.resolve({ok:!1,error:"closed"});this.#l.clear(),["left","removed","host-left"].includes(e)&&lo("localStorage",Np(this.code),null);let t=this.#e;this.#e=null,setTimeout(()=>t?.down(),300)}leave(){this.#e?.send({t:"leave"}),this.close("left")}};function Sx(){let n=Ud("sessionStorage",Mh);return n&&Date.now()-n.at<bx?n:null}function wx(n){let e=Ud("localStorage",Np(n));return e&&Date.now()-e.at<bx?e.token:null}var Tx=15e3,NE=["audio/mp4;codecs=mp4a.40.2","audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus"];function OE(n){return new Promise((e,t)=>{let i=new FileReader;i.onload=()=>e(i.result.slice(i.result.indexOf(",")+1)),i.onerror=()=>t(i.error),i.readAsDataURL(n)})}function Sh(){let n=new ri,e=null,t=null,i=r=>{clearTimeout(r.timer),r.stream?.getTracks().forEach(o=>o.stop())};function s(){t?.()}return{on:n.on.bind(n),get recording(){return!!e},async start(){if(e)return;let r=globalThis.MediaRecorder&&NE.find(a=>MediaRecorder.isTypeSupported(a));if(!r)throw new yn("unsupported");s();let o=e={chunks:[]};try{if(o.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:"all",noiseSuppression:!0}}),e!==o)return i(o);o.recorder=new MediaRecorder(o.stream,{mimeType:r,audioBitsPerSecond:32e3})}catch(a){throw e===o&&(e=null),i(o),new yn(kp(a))}o.done=new Promise(a=>{o.recorder.onstop=a}),o.recorder.ondataavailable=a=>{a.data.size&&o.chunks.push(a.data)},o.recorder.start(),o.startedAt=performance.now(),o.timer=setTimeout(()=>{o.ms=Tx,o.recorder.state!=="inactive"&&o.recorder.stop(),n.emit("limit")},Tx)},async stop(){let r=e;if(e=null,!r?.recorder)return null;let o=r.ms??Math.round(performance.now()-r.startedAt);if(r.recorder.state!=="inactive"&&r.recorder.stop(),await r.done,i(r),o<500||!r.chunks.length)return null;let a=r.recorder.mimeType||r.chunks[0].type;return{clipId:jn(12),mime:a,data:await OE(new Blob(r.chunks,{type:a})),ms:o}},cancel(){let r=e;e=null,r&&(r.recorder&&r.recorder.state!=="inactive"&&r.recorder.stop(),i(r))},play(r){s();let o=Uint8Array.from(atob(r.data),l=>l.charCodeAt(0)),a=URL.createObjectURL(new Blob([o],{type:r.mime})),c=new Audio(a);return new Promise((l,u)=>{let h=d=>{t===f&&(t=null,c.pause(),URL.revokeObjectURL(a),d?u(d):l())},f=t=()=>h();c.onended=f,c.onerror=()=>h(new Error("\u64AD\u653E\u5931\u6557")),c.play().catch(h)})},stopPlaying:s}}function Ex({name:n,profile:e,peerOptions:t}={}){return Ka.create({name:n,profile:e,peerOptions:t})}function Ax({code:n,name:e,profile:t,peerOptions:i}={}){let s=ur(n);return Qa.join({code:s,name:e,profile:t,peerOptions:i,seat:s?wx(s):null})}async function Cx({peerOptions:n}={}){let e=Sx();if(!e)return null;if(e.role==="host")return Ka.create({saved:e,peerOptions:n});for(let t=0;;t++)try{return await Qa.join({...e,peerOptions:n})}catch(i){if(t>=4||!["room-not-found","connect-failed"].includes(i.code))throw i;await Xu(2e3)}}function Rx(n){return`${location.origin}${location.pathname}#${n}`}function Px(){return ur(location.hash.slice(1))??ur(new URLSearchParams(location.search).get("room"))}function Ix(n){let e=n,t=new Set;return{get:()=>e,set(i){e={...e,...typeof i=="function"?i(e):i};for(let s of[...t])s(e)},subscribe(i){return t.add(i),i(e),()=>t.delete(i)}}}var FE=250;function BE(n,e){let t=bi[n];return t&&e>=(t.minPlayers??0)&&e<=(t.maxPlayers??1/0)?n:or}function kx({now:n,onChange:e,seed:t=()=>Math.floor(Math.random()*2**31)}){let i=null,s={},r=new Set,o=null,a=null;function c(){clearInterval(o),o=null}function l(){i.tick(n());let h=i.viewFor(a,n())?.result;h&&(s=h.scores),e()}function u(){c(),o=setInterval(l,FE)}return{get running(){return i!==null},start({players:h,mode:f,moon:d}){i=kd({players:h.map(({id:m,name:v,isBot:g})=>({id:m,name:v,isBot:!!g})),mode:BE(f,h.length),moon:d,scores:s,seed:t()}),r.clear(),a=h[0].id,i.start(n()),u(),e()},act(h,f){if(!i)return{ok:!1,error:"no-game"};let d=i.act(h,f,n());return e(),d},syncOnline(h){if(i)for(let{id:f,isBot:d,online:m}of h)d||m===!r.has(f)||(m?r.delete(f):r.add(f),i.setBot(f,!m,n()))},viewFor(h){return i?i.viewFor(h,n()):null},end(){c(),i=null,e()},serialize(){return i?{game:i.serialize(),scores:s,watcher:a,away:[...r]}:null},restore(h){i=Ld(h.game),s=h.scores,a=h.watcher,h.away.forEach(f=>r.add(f)),u(),e()},dispose(){c(),i=null}}}function Lx(n,e){let t=[],i=[[],[]],s=!0,r=!1;for(let{id:o}of e){let a=n.viewFor(o);if(!a)continue;let c=a.phase==="day"||a.phase==="result";c||(s=!1),c&&!a.comms.canVoice&&t.push(o);let l=a.players.find(u=>u.id===o)?.fire;(l===0||l===1)&&(r=!0,i[l].push(o))}return{voice:s,video:s,chat:!0,whisper:!0,silenced:t,groups:r?i:[]}}var zE=4,HE=["\u963F\u67F4","\u5C0F\u9E7F","\u9EA5\u5B50","\u77F3\u982D","\u674F\u4EC1","\u963F\u71C8","\u9234\u943A","\u6817\u5B50","\u9727\u9727","\u8C46\u8C46","\u677E\u679C","\u9752\u82D4"],Ox="eclipse-village:profile",ec=new URLSearchParams(location.search),Bp=ec.has("peer")?{host:ec.get("peer").split(":")[0],port:Number(ec.get("peer").split(":")[1]),path:"/",secure:!1,config:{iceServers:[]}}:void 0,Ux=()=>({active:!1,denied:!1,self:null,streams:{}}),Ct=Ix({room:null,view:null,lobbyLog:[],voice:{mic:!1,denied:!1,levels:{}},video:Ux(),recording:!1,net:{status:"idle"},profile:VE(),inviteCode:Px()}),Oe=null,tn=null,Pn=null,zp="",Hp=new Map,Up={current:null},Fi={mode:or,moon:"random",together:!1,roleNames:ku(Ct.get().profile.roleNames)};function VE(){try{return JSON.parse(localStorage.getItem(Ox))??{name:""}}catch{return{name:""}}}function Vp(n){let e={...Ct.get().profile,...n};try{localStorage.setItem(Ox,JSON.stringify(e))}catch{}Ct.set({profile:e})}var GE=n=>$u?.[n?.code??n]??String(n?.message??n),$p=n=>Ct.set(e=>({net:{status:Oe?e.net.status:"idle",error:GE(n)}})),Xp=()=>Pn??Oe?.players??[],Fx=()=>HE.find(n=>!Xp().some(e=>e.name===n))??"\u6751\u6C11";function WE(){return Pn?{code:null,me:Pn[0].id,hostId:Pn[0].id,players:Pn.map(n=>({...n,connected:!0})),...Fi}:Oe?.me?{code:Oe.code,me:Oe.id,hostId:Oe.players.find(n=>n.isHost)?.id,players:Oe.players.map(n=>({id:n.id,name:n.name,isBot:!!n.isBot,connected:n.online,camera:!!n.camera})),invite:Rx(Oe.code),...Fi,...Oe.settings}:null}function tc(){let n=WE();cd(n?.roleNames??Fi.roleNames),Ct.set({room:n})}function $E(){if(!tn)return;if(Pn){Ct.set({view:tn.viewFor(Pn[0].id)});return}let n=JSON.stringify(Lx(tn,Oe.players));tn.running&&n!==zp&&(zp=n,Oe.setComms(JSON.parse(n))),Oe.pushViews(),XE()}var Dx=0;function XE(){Date.now()-Dx<1e3||(Dx=Date.now(),Oe.saveState(tn.serialize()))}function Bx(n){tn=kx({now:n,onChange:$E})}function Gp(){if(!tn)return;let n=Xp();n.length<so||(Oe?.setLocked(!0),tn.start({players:n,mode:Fi.mode,moon:Fi.moon}))}function qE(){wh(),Pn=[{id:"me",name:Ct.get().profile.name||"\u4F60",isBot:!1}];for(let e=0;e<zE;e++)Pn.push({id:`bot${e}`,name:Fx(),isBot:!0});Bx(()=>Date.now()),tc(),Gp()}async function Wp(n,e){wh(),e&&Vp({name:e}),Ct.set({net:{status:"connecting"}});try{Oe=await n()}catch(t){$p(t);return}if(!Oe){Ct.set({net:{status:"idle"}});return}YE(),Ct.set({net:{status:"connected"}}),tc()}function YE(){Oe.on("players",()=>{tn?.syncOnline(Oe.players),tc()}),Oe.on("view",e=>Ct.set({view:e})),Oe.on("chat",e=>Ct.set(t=>({lobbyLog:[...t.lobbyLog,e].slice(-100)}))),Oe.on("settings",tc),Oe.on("status",e=>Ct.set({net:{status:e}})),Oe.on("closed",e=>{wh(),e&&$p(e)}),Oe.voice.on("speaking",e=>Ct.set(t=>({voice:{...t.voice,levels:e}}))),Oe.voice.on("blocked",()=>addEventListener("pointerdown",()=>Oe?.voice.resume(),{once:!0}));let n=()=>Ct.set(e=>({video:{...e.video,active:Oe.video.active,self:Oe.video.self,streams:Oe.video.streams}}));Oe.video.on("streams",n),Oe.video.on("state",n),Oe.isHost&&(Oe.appState?Object.assign(Fi,Oe.settings):Oe.setSettings(Fi),Bx(()=>Oe.now()),Oe.onAction((e,t)=>tn.act(e,t)),Oe.setViewProvider(e=>tn.viewFor(e)),Oe.appState&&tn.restore(Oe.appState))}function wh(){tn?.dispose(),tn=null;let n=Oe;Oe=null,Pn=null,zp="",n?.leave(),Hp.clear(),Ct.set({room:null,view:null,lobbyLog:[],voice:{mic:!1,denied:!1,levels:{}},video:Ux(),recording:!1,net:{status:"idle"}})}var Fp=n=>Pn?tn.act(Pn[0].id,n):Oe?.sendAction(n);async function ZE(n){if(!Oe)return;let e=!1,t=!1;if(n){let i=await Oe.voice.join();t=!i.ok||i.mic===!1,e=!t}Oe?.voice.setMuted(!e),Ct.set(i=>({voice:{...i.voice,mic:e,denied:t}}))}async function jE(n){if(!Oe)return;let e=n?await Oe.video.start():(Oe.video.stop(),{ok:!0});Ct.set(t=>({video:{...t.video,denied:!e.ok}}))}var zx={solo:({name:n})=>{n&&Vp({name:n}),qE()},create:({name:n})=>Wp(()=>Ex({name:n,peerOptions:Bp}),n),join:({name:n,code:e})=>Wp(()=>Ax({name:n,code:e,peerOptions:Bp}),n),leave:wh,retry:()=>Oe?.retry(),addBot(){Xp().length>=ro||Oe?.addBot({name:Fx()})},removeBot:({id:n})=>Oe?.removePlayer(n),settings({type:n,...e}){Object.assign(Fi,e),Oe?.isHost&&Oe.setSettings(Fi),tc()},roleNames({names:n}){let e=ku(n);Vp({roleNames:e}),zx.settings({roleNames:e})},start:Gp,again:()=>{tn&&(Pn?Gp():(tn.end(),Oe.setLocked(!1)))},act:({action:n})=>Fp(n),mic:({on:n})=>ZE(n),camera:({on:n})=>jE(n),flipCamera:()=>Oe?.video.flip(),chat:({text:n})=>Ct.get().view?Fp({type:"say",text:n}):Oe?.sendChat({text:n}),whisper:({to:n,text:e})=>Fp({type:"whisper",to:n,text:e}),async clipStart(){try{Up.current=Sh(),await Up.current.start(),Ct.set({recording:!0})}catch{Ct.set(n=>({recording:!1,voice:{...n.voice,denied:!0}}))}},async clipStop({to:n}){if(!Ct.get().recording)return;Ct.set({recording:!1});let e=await Up.current.stop();e&&(Pn?(Hp.set(e.clipId,e),tn.act(Pn[0].id,{type:"clip",clipId:e.clipId,ms:e.ms,to:n})):await Oe.sendClip(e,{to:n}))},playClip({clipId:n}){let e=(Oe?.clips??Hp).get(n);e&&Sh().play(e)},guide:()=>md({mount:document.getElementById("guide"),onDone(){}})};function qp(n){let e=zx[n.type];if(!e)throw new Error(`\u672A\u77E5\u4E8B\u4EF6\uFF1A${n.type}`);Promise.resolve(e(n)).catch($p)}cd(Fi.roleNames);var JE=G_({root:document.getElementById("ui"),dispatch:qp});Ct.subscribe(n=>JE.render(n));Wp(()=>Cx({peerOptions:Bp}));var Nx="eclipse-village:practiced";function KE(){try{if(localStorage.getItem(Nx))return;localStorage.setItem(Nx,"1")}catch{return}qp({type:"guide"})}ec.has("debug")||KE();ec.has("debug")&&(window.__game={store:Ct,dispatch:qp,get host(){return tn}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
