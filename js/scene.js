// Hero 3D: a Salsify "hub" with product cards orbiting and data flowing to channel nodes.
(function(){
  var c=document.getElementById('hero3d');
  if(!c||!window.THREE)return;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T=THREE,W=c.clientWidth,H=c.clientHeight;
  var r;try{r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true})}catch(e){return}
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,W<700?1.25:2));r.setSize(W,H,false);
  var s=new T.Scene(),cam=new T.PerspectiveCamera(45,W/H,.1,100);cam.position.set(0,1.2,11);cam.lookAt(0,0,0);
  var gold=0x0ea5e9,goldL=0x38bdf8,navy=0x2563eb;
  s.add(new T.AmbientLight(0xffffff,.55));var dl=new T.DirectionalLight(0xffffff,.9);dl.position.set(4,6,8);s.add(dl);
  var pl=new T.PointLight(gold,2.2,30);s.add(pl);
  var root=new T.Group();s.add(root);function place(){var d=W>900;root.position.set(d?4.3:0,d?.2:-2.9,0);root.scale.setScalar(d?.85:.62)}place();
  // hub
  var hub=new T.Mesh(new T.IcosahedronGeometry(1.15,1),new T.MeshStandardMaterial({color:navy,emissive:0x1e3a8a,metalness:.5,roughness:.3,flatShading:true}));
  root.add(hub);
  var wire=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.45,1)),new T.LineBasicMaterial({color:gold,transparent:true,opacity:.55}));root.add(wire);
  var halo=new T.Mesh(new T.TorusGeometry(2.1,.012,8,160),new T.MeshBasicMaterial({color:goldL,transparent:true,opacity:.5}));halo.rotation.x=Math.PI/2.3;root.add(halo);
  // product cards
  var cards=[],cg=new T.BoxGeometry(.46,.62,.03);
  var cols=[0xffffff,0xe0f2fe,0xdbeafe];
  for(var i=0;i<34;i++){
    var m=new T.Mesh(cg,new T.MeshStandardMaterial({color:cols[i%3],metalness:.1,roughness:.5}));
    var strip=new T.Mesh(new T.PlaneGeometry(.34,.08),new T.MeshBasicMaterial({color:i%4?navy:gold}));strip.position.set(0,.18,.017);m.add(strip);
    var img=new T.Mesh(new T.PlaneGeometry(.34,.2),new T.MeshBasicMaterial({color:i%2?0x93c5fd:0x7dd3fc}));img.position.set(0,-.06,.017);m.add(img);
    var o={m:m,rad:2.6+Math.random()*1.3,a:Math.random()*Math.PI*2,sp:.12+Math.random()*.18,y:(Math.random()-.5)*1.8,t:Math.random()*6};
    cards.push(o);root.add(m);
  }
  // channel nodes + flows
  var nodes=[],flows=[],ng=new T.SphereGeometry(.17,24,24);
  for(var k=0;k<6;k++){
    var a=k/6*Math.PI*2,p=new T.Vector3(Math.cos(a)*4.9,Math.sin(a*2)*.9,Math.sin(a)*4.9*.55);
    var n=new T.Mesh(ng,new T.MeshStandardMaterial({color:goldL,emissive:gold,emissiveIntensity:.6}));n.position.copy(p);root.add(n);nodes.push(n);
    var curve=new T.QuadraticBezierCurve3(new T.Vector3(),p.clone().multiplyScalar(.5).add(new T.Vector3(0,1.4,0)),p);
    var line=new T.Line(new T.BufferGeometry().setFromPoints(curve.getPoints(40)),new T.LineBasicMaterial({color:0x2563eb,transparent:true,opacity:.35}));root.add(line);
    for(var q=0;q<3;q++){var d=new T.Mesh(new T.SphereGeometry(.05,10,10),new T.MeshBasicMaterial({color:0x1d4ed8}));root.add(d);flows.push({d:d,c:curve,t:q/3+k*.07})}
  }
  // stars
  var sg=new T.BufferGeometry(),pts=[];for(var j=0;j<500;j++)pts.push((Math.random()-.5)*40,(Math.random()-.5)*24,(Math.random()-.5)*20-6);
  sg.setAttribute('position',new T.Float32BufferAttribute(pts,3));s.add(new T.Points(sg,new T.PointsMaterial({color:0x60a5fa,size:.05,transparent:true,opacity:.5})));
  var mx=0,my=0;window.addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  var clock=new T.Clock(),vis=true;
  new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
  function frame(){
    var t=clock.getElapsedTime();
    hub.rotation.y=t*.25;hub.rotation.x=t*.12;wire.rotation.y=-t*.18;halo.rotation.z=t*.2;
    cards.forEach(function(o){var a=o.a+t*o.sp;o.m.position.set(Math.cos(a)*o.rad,o.y+Math.sin(t*.8+o.t)*.18,Math.sin(a)*o.rad*.6);o.m.rotation.y=-a+Math.PI/2;o.m.rotation.z=Math.sin(t+o.t)*.15});
    flows.forEach(function(f){var u=(f.t+t*.22)%1;f.d.position.copy(f.c.getPoint(u));f.d.scale.setScalar(.6+Math.sin(u*Math.PI)*.8)});
    nodes.forEach(function(n,i){n.scale.setScalar(1+Math.sin(t*2+i)*.12)});
    root.rotation.y+=(mx*.5-root.rotation.y)*.04;root.rotation.x+=(my*.25-root.rotation.x)*.04;
    r.render(s,cam);
  }
  function loop(){if(vis)frame();requestAnimationFrame(loop)}
  if(reduce)frame();else loop();
  window.__heroFrame=frame;
  addEventListener('resize',function(){W=c.clientWidth;H=c.clientHeight;r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();place();if(reduce)frame()});
})();
