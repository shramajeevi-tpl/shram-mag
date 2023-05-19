const blob = new Blob([swCode], {type: 'text/javascript'});
const swSrcUrl = URL.createObjectURL(blob);
// importScripts(swSrcUrl);
var pdfJsScript = document.createElement('script');

pdfJsScript.setAttribute('src',swSrcUrl);

// document.head.appendChild(pdfJsScript);

