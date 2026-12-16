const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const ink = "#18182e";
function box(x,y,w,h,color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x),Math.floor(y),w,h);
}

function sprite(rows,x,y,size,palette) {
  rows.forEach((row,j) => [...row].forEach((key,i) => {
    if (palette[key]) box(x+i*size,y+j*size,size,size,palette[key]);
  }));
}

function drawScene(scene) {
  const cave = ["dragon","fight","retry","strike","boost","heal","lost","won"].includes(scene);
  canvas.setAttribute("aria-label",cave ? "A horned green dragon in the root vault" : "A red-cloaked soldier overlooking Copper Pass");
  let seed = 17;
  function random() {
    seed = seed*16807%2147483647;
    return seed/2147483647;
  }
  const sky = cave ? ["#121126","#20203a","#30304a","#41465a","#416568","#639078"]
    : ["#514381","#86558e","#bb6389","#ec847e","#ffab75","#ffda89"];
  sky.forEach((c,i) => box(0,i*14,320,124,c));
  for (let i=0;i<48;i++) box(random()*320,random()*39,1,1,"#ffe3b8");
  if (!cave) {
    for (let y=-18;y<=18;y++) {
      const r = Math.round(Math.sqrt(324-y*y));
      box(200-r,49+y,2*r+1,1,"#fff2b1");
    }
    for (let i=0;i<24;i++) {
      const x=random()*320, y=26+random()*36;
      box(x,y,random()*38,2,"#ffa381");
      box(x+6,y-2,random()*16,2,"#ffa381");
    }
    for (const [cx,top,width,color,light] of [[86,33,78,"#875180","#dc8186"],[246,22,75,"#734977","#c97180"],[139,44,64,"#543f70","#a75979"],[287,39,58,"#40365f","#865181"]]) {
      for(let y=top;y<108;y++) {
        const r=Math.floor((y-top)*width/60+random()*3);
        box(cx-r,y,2*r+1,1,color);
        box(cx-r,y,Math.floor(r*(.45+.23*Math.sin(y*.4))+random()*4),1,light);
      }
    }
    for (const [x,y] of [[39,44],[54,29],[69,50]]) {
      box(x,y,13,53,"#362c51");
      box(x+10,y,3,48,"#905278");
      for(let i=0;i<14;i++) box(x+6-i/2,y-14+i,i+1,1,"#292743");
      for(let i=0;i<3;i++) box(x+4,y+5+i*11,2,5,"#ffd777");
      box(x+6,y-22,1,12,ink);
      box(x+7,y-22,12,4,"#ff705c");
    }
  } else {
    for(let x=0;x<320;x+=8) {
      const drop=8+random()*18+Math.max(0,95-Math.min(x,320-x))*.7;
      box(x,0,9,drop,"#28243c");
      box(x,0,8,drop*.65,ink);
      if(x%24===0) box(x,drop,1,random()*29,"#64806b");
    }
  }
  for(let x=0;x<320;x+=4) {
    const y=89+8*Math.sin(x*.04)+random()*4;
    box(x,y,4,50,"#302942");
    if(!cave && random()<.46) {
      const height=5+random()*20;
      for(let i=0;i<height;i++) box(x-i/5,y-height+i,1+i*.4,1,"#302942");
    }
  }
  for(let x=0;x<320;x+=3) {
    const y=101+Math.floor(random()*3);
    box(x,y,3,24,ink);
    box(x,y,3,2,cave?"#8cbc77":"#ef9870");
    box(x,y+2,3,random()*7,"#6c465d");
  }
  for(let i=0;i<80;i++) box(random()*320,109+random()*15,random()*6,1,"#362b46");
  if(cave) sprite([
    "...........g..............g",
    "....g.....gg.........ggggg.",
    "....gg...gg......ggggddddg.",
    ".....ggggg.....gggdddddgg..",
    "...ggllllgg...ggddddddgg...",
    "..ggggggglgg.ggddggddgg....",
    "..gyyggdgglgggddg.gdgg.....",
    "ggggggddgglggddg..ggg......",
    "gkggggddgglggggg..gg.......",
    "kkkkkggggglgggggggg.....gg.",
    ".w.w..yygglggggggggg.....gg",
    "......yyggggggddggggg....gg",
    "......yyyggggddddggggg..gg.",
    ".......yygggggddggggggggg..",
    ".......ggggyyggggggddddd...",
    "......wwwgg..wwwgg........."
  ],171,39,4,{k:ink,g:"#37836b",d:"#205052",l:"#97d979",y:"#ffcc62",w:"#fff4c4"});
  sprite([
    ".....rrr....",
    "...rrr......",
    "....kwwkk...",
    "...kwbbbwk..",
    "...kbbkkkk..",
    "...kbbkyyk..",
    "....kbbbkk..",
    "..rrrrrrk...",
    ".rrdkwwbk...",
    "rrddkbbwk..w",
    "rdddkbbbk.wb",
    "..ddkyyykyb.",
    "...kbbkbkk..",
    "...kk.kk...."
  ],cave?72:102,74,2,{k:ink,w:"#fff4cf",b:"#8293b2",r:"#ff5947",d:"#9e304b",y:"#ffbd61"});
}
