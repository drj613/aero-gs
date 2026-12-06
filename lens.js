// The red and green channels encode how far a sample moves in X and Y.
// A rounded bezel bends the image at its edge and leaves the center flat.
function bezelMap() {
  const canvas=document.createElement('canvas');
  canvas.width=96;
  canvas.height=32;
  const ctx=canvas.getContext('2d');
  if (!ctx) return null;
  const pixels=ctx.createImageData(canvas.width,canvas.height);
  const radius=canvas.height/2;
  for (let y=0; y<canvas.height; y++) {
    for (let x=0; x<canvas.width; x++) {
      const dx=x+.5-Math.min(canvas.width-radius,Math.max(radius,x+.5));
      const dy=y+.5-radius;
      const distance=Math.hypot(dx,dy);
      const bend=Math.max(0,Math.min(1,(distance-radius*.5)/(radius*.5)))**2;
      const index=(y*canvas.width+x)*4;
      pixels.data[index]=128-127*bend*dx/distance;
      pixels.data[index+1]=128-127*bend*dy/distance;
      pixels.data[index+3]=255;
    }
  }
  ctx.putImageData(pixels,0,0);
  return canvas.toDataURL();
}

const bezelImage=bezelMap();
function lensFilter(strength) {
  if (!strength || !bezelImage) return 'none';
  const id='prism-bezel-'+strength;
  if (!document.getElementById(id)) {
    let defs=document.getElementById('prism-optics');
    if (!defs) {
      document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="prism-optics"></defs></svg>');
      defs=document.getElementById('prism-optics');
    }
    defs.insertAdjacentHTML('beforeend','<filter id="'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'+
      '<feImage href="'+bezelImage+'" width="100%" height="100%" preserveAspectRatio="none" result="bezel"/>'+
      '<feDisplacementMap in="SourceGraphic" in2="bezel" scale="'+strength+'" xChannelSelector="R" yChannelSelector="G"/></filter>');
  }
  return 'url(#'+id+')';
}

function photoPreview(art) {
  const image='<img src="assets/'+art+'.jpg" alt="">';
  return '<span class="optic-photo">'+image+'<span class="photo-lens">'+
    '<span class="photo-filter" aria-hidden="true"><span class="photo-sample">'+image+'</span></span>'+
    '<span class="photo-action">Open '+icon('next')+'</span></span></span>';
}

// Keep the light where the press landed. A keyboard press starts in the middle.
document.addEventListener('pointerdown',event=>{
  const button=event.target.closest('prism-specimen .demo-button:not(:disabled)');
  if (!button) return;
  const box=button.getBoundingClientRect();
  button.style.setProperty('--press-x',(event.clientX-box.left)+'px');
  button.style.setProperty('--press-y',(event.clientY-box.top)+'px');
});
document.addEventListener('keydown',event=>{
  if (!event.target.matches('prism-specimen .demo-button') || !['Enter',' '].includes(event.key)) return;
  event.target.style.removeProperty('--press-x');
  event.target.style.removeProperty('--press-y');
});

document.addEventListener('input',event=>{
  if (event.target.matches('prism-specimen [role="switch"]')) event.target.dataset.switched='';
});
