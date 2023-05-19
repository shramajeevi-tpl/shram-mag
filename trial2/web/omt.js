const blob = new Blob([swCode], {type: 'text/javascript'});
const swSrcUrl = URL.createObjectURL(blob);
