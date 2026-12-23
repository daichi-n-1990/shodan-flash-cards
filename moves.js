// Animated figures for the 60 techniques. Tori (white) starts at x=-0.36 facing +x, Uke (blue) at x=+0.36 facing him. Metres, z up.
// Tori's left is +y, and so is Uke's right. r = [yaw, pitch (+ leans forward), roll (+ leans right)] in degrees, b = spine bend, w = chest twist.
// A foot or hand target is [x,y,z] in the room, {l:[forward,left,up]} on the own body, or ['point',dx,dy,dz] on the partner ('.point' on the own body).
{
const H=.93,A=.08;
const U0={p:[.36,0,H],r:[180,3,0],b:4,w:0,n:0,lf:[.34,-.15,A],rf:[.32,.15,A],rh:['lapL'],lh:['armR'],lk:[1,.2,0],rk:[1,-.2,0],le:[-.3,.6,-.7],re:[-.3,-.6,-.7]};
const T0={p:[-.36,0,H],r:[0,3,0],b:4,w:0,n:0,lf:[-.34,.15,A],rf:[-.3,-.15,A],rh:['lapL'],lh:['elbR'],lk:[1,.2,0],rk:[1,-.2,0],le:[-.3,.6,-.7],re:[-.3,-.6,-.7]};
const L=(...a)=>({l:a}),M={};
const free={rh:L(.3,-.3,.3),lh:L(0,.52,.05)}; // Uke's arms once airborne: one still held, one slapping the mat
const legs=(a=.05,z=-.82)=>({lf:L(a,.14,z),rf:L(a,-.14,z)});
// Uke wheeled forward over something. top = height of the hips at the peak, y = drift, x = where the hips land
const over=({top=1.12,x=-1.12,y=0,yaw=180,mid,s=0,load={}}={})=>[[0,{}],[.5+s,{p:[.33,0,.95],r:[180,10,0]}],[.95+s,{p:[.27,0,.98],r:[180,20,0],lh:L(.3,.3,.1),...load}],
 [1.3+s,{p:mid||[.02,y*.2,top],r:[(180+yaw)/2,82,0],b:12,...legs(-.02,-.86),lh:L(.35,.3,.3)}],[1.62+s,{p:[x*.42,y*.6,top*.88],r:[yaw,170,0],b:16,...legs(.12,-.84),...free}],
 [1.98+s,{p:[x,y,.13],r:[yaw,268,0],b:4,lf:L(.3,.16,-.72),rf:L(.22,-.16,-.74)}],[2.2+s,{lf:L(.12,.2,-.78),rf:L(.1,-.2,-.78)}]];
// Uke dropped backward
const back=({x=.95,y=0,yaw=180,s=0,at={},lift={},end={}}={})=>[[0,{}],[.5+s,{p:[.4,0,H],r:[180,-6,0]}],[.9+s,{p:[.43,y*.2,.92],r:[180,-14,0],...at}],
 [1.25+s,{p:[(.45+x)/2,y*.55,.68],r:[(180+yaw)/2,-48,0],lh:L(.1,.5,.2),...lift}],[1.55+s,{p:[x,y,.13],r:[yaw,-88,0],b:10,...free,lf:L(.35,.16,-.7),rf:L(.35,-.16,-.7),...end}],[1.8+s,{lf:L(.15,.2,-.76),rf:L(.15,-.2,-.76)}]];
// Tori's turn-in for forward throws, ending with his back to Uke
const turn=(o={},s=0)=>[[0,{}],[.45+s,{p:[-.24,.02,.9],r:[60,2,0],rf:[.02,.13,A]}],[.95+s,{p:[.02,.02,.74],r:[180,8,0],b:8,lf:[-.02,-.17,A],rf:[-.02,.17,A],...o}]];
const after={rh:L(.35,-.12,.05)};

// Te-waza
M['seoi-nage']={hl:'armR',kf:1.05,U:over({top:1.2,s:.05}),T:[...turn({p:[.0,0,.62],b:12,re:[.3,-.3,-.9]}),[1.3,{p:[.03,0,.84],r:[180,18,0],b:42}],[1.62,{p:[.05,0,.84],r:[180,26,0],b:66}],[2,{p:[.05,0,.82],b:52,...after}]]};
M['ippon-seoi-nage']={hl:'armR',kf:1.05,U:over({top:1.2,s:.05}),T:[[0,{}],[.45,{p:[-.24,.02,.9],r:[60,2,0],rf:[.02,.13,A],rh:L(.4,-.1,.2)}],[.95,{p:[0,0,.62],r:[180,8,0],b:12,lf:[-.02,-.17,A],rf:[-.02,.17,A],rh:['uarR',-.03,.07,.09],re:[.2,-.6,-.6]}],[1.3,{p:[.03,0,.84],r:[180,18,0],b:42}],[1.62,{p:[.05,0,.84],r:[180,26,0],b:66,rh:['elbR']}],[2,{p:[.05,0,.82],b:52,rh:['elbR']}]]};
M['tai-otoshi']={hl:'legR',kf:1.05,U:over({top:.98,x:-1.15,y:.1,mid:[.0,.08,.98]}),T:[...turn({p:[-.3,-.02,.72],r:[175,5,0],b:4,w:15,lf:[-.42,-.28,A],rf:[.12,.36,A],rk:[.6,-.2,-.8]}),[1.3,{p:[-.28,-.06,.76],w:30,rh:['lapL']}],[1.62,{p:[-.26,-.12,.78],b:22,w:45,rh:L(.45,.1,.1)}],[2,{b:34,w:30,rh:L(.4,0,0)}]]};
M['kata-guruma']={zoom:1.14,cz:.92,hl:'arms',cam:[62,15],kf:1.35,U:[[0,{}],[.5,{p:[.3,0,.95],r:[180,14,0]}],[.95,{p:[.3,.02,.95],r:[180,48,0],b:22,lh:L(.2,.3,.1)}],[1.45,{p:[.42,.04,1.5],r:[180,88,0],b:12,rh:L(.1,-.35,.6),lh:L(.35,.3,.2),lf:L(.25,.14,-.76),rf:L(.25,-.14,-.76)}],[1.8,{p:[-.1,.06,1.52],r:[180,140,0]}],[2.1,{p:[-.62,.1,1.05],r:[180,195,0],...legs(.12,-.84),...free}],[2.45,{p:[-1.2,.12,.13],r:[180,268,0],b:4,lf:L(.3,.16,-.72),rf:L(.22,-.16,-.74)}],[2.7,{lf:L(.12,.2,-.78),rf:L(.1,-.2,-.78)}]],
 T:[[0,{}],[.45,{p:[-.12,-.05,.8],r:[35,6,0],rf:[.2,-.08,A]}],[.95,{p:[.12,-.1,.5],r:[90,12,0],b:18,rf:[.34,-.12,A],lf:[-.2,-.1,A],rh:['thiR'],lh:['elbR']}],[1.45,{p:[.1,-.06,.9],r:[90,8,0],b:16,lf:[-.12,-.08,A],lh:['wriR']}],[1.8,{p:[.1,-.06,.9],r:[90,8,-16],b:14}],[2.1,{p:[.08,-.06,.86],r:[95,14,-26],b:24,rh:L(.35,.1,.3),lh:['elbR']}],[2.45,{r:[110,16,-14],b:36,rh:L(.35,0,0)}]]};
M['sukui-nage']={hl:'arms',cam:[62,16],kf:1.15,U:[[0,{}],[.5,{p:[.36,0,H]}],[.95,{p:[.37,-.02,.95],r:[180,-6,0]}],[1.35,{p:[.38,-.02,1.12],r:[180,-48,0],lf:L(.45,.12,-.68),rf:L(.45,-.12,-.68),lh:L(.2,.45,.2),rh:L(.3,-.4,.2)}],[1.65,{p:[.68,-.05,.72],r:[180,-84,0],b:12}],[1.92,{p:[.98,-.05,.13],r:[180,-90,0],...free}],[2.2,{lf:L(.15,.2,-.76),rf:L(.15,-.2,-.76)}]],
 T:[[0,{}],[.45,{p:[.0,.34,.8],r:[-45,8,0],rf:[-.02,.3,A],lh:L(.3,.1,0),rh:L(.35,0,.1)}],[.9,{p:[.42,.4,.56],r:[-90,18,0],b:16,rf:[.1,.42,A],lf:[.8,.3,A],lh:['thiL',.1,0,0],rh:['thiL',-.1,-.02,0]}],[1.35,{p:[.42,.38,.78],r:[-88,4,0],b:0}],[1.65,{p:[.42,.38,.78],r:[-70,16,0],b:14}],[1.92,{b:26,r:[-55,16,0],lh:L(.35,.15,0),rh:L(.35,-.15,0)}]]};
M['uki-otoshi']={hl:'arms',cam:[60,18],kf:1.15,U:over({top:.98,x:-1.1,y:.62,yaw:158,mid:[-.02,.2,.98],load:{rf:[.18,.17,A]}}),T:[[0,{}],[.5,{p:[-.5,0,.9],rf:[-.55,-.17,A]}],[.95,{p:[-.68,-.16,.5],r:[15,0,0],lf:[-1.02,.0,.1],rf:[-.36,-.24,A],lk:[.3,.1,-1],b:0,rh:['lapL'],lh:['elbR']}],[1.35,{r:[45,2,0],w:28}],[1.65,{r:[60,8,0],w:35,b:16,rh:L(.45,.05,.05)}],[2,{b:22,w:22}]]};
M['sumi-otoshi']={hl:'arms',cam:[118,20],kf:1.2,U:back({x:1.0,y:.42,yaw:206,at:{r:[185,-16,8],rf:[.36,.16,A]},lift:{rf:L(.12,-.14,-.8)}}),T:[[0,{}],[.5,{p:[-.12,.18,.86],r:[-5,4,0],lf:[.18,.42,A]}],[.95,{p:[.02,.24,.76],r:[8,8,0],b:8}],[1.3,{p:[.18,.26,.72],r:[18,16,0],b:18,rf:[-.1,-.08,A]}],[1.6,{p:[.24,.26,.72],b:42,rh:L(.45,.0,0)}],[1.8,{}]]};

// Koshi-waza
const hip=(o={},lift={},fin={},s=0)=>[...turn({p:[.04,.04,.7],...o},s),[1.3+s,{p:[.05,.04,.88],r:[180,22,0],b:32,...lift}],[1.64+s,{p:[.05,.02,.88],r:[182,28,0],b:50,w:18,...fin}],[2+s,{b:42,rh:L(.35,-.1,.05),...fin}]];
M['uki-goshi']={hl:'armR',kf:1.1,U:over({top:1.0,x:-1.05,y:-.12,yaw:192,mid:[.02,-.02,1.0]}),T:[[0,{}],[.45,{p:[-.22,-.02,.9],r:[50,2,0],rf:[.02,.05,A],rh:['bB']}],[.95,{p:[.0,-.12,.88],r:[130,2,0],b:0,lf:[-.12,-.3,A],rf:[.06,.05,A],rh:['bB']}],[1.3,{p:[-.02,-.12,.9],r:[175,8,0],b:4,w:15}],[1.64,{r:[205,12,0],w:32,b:14}],[2,{b:28,w:25,rh:L(.35,-.1,.1)}]]};
M['o-goshi']={hl:'hips',kf:1.05,U:over({top:1.18}),T:hip({p:[.05,.05,.66],rh:['bB']})};
M['koshi-guruma']={hl:'armR',kf:1.05,U:over({top:1.14}),T:hip({p:[.06,.1,.72],rh:['nape'],re:[.2,-.8,.1]},{p:[.06,.1,.86]},{p:[.06,.08,.86]})};
M['tsurikomi-goshi']={hl:'armR',kf:1.0,U:over({top:1.14,load:{p:[.27,0,1],r:[180,16,0]}}),T:hip({p:[.08,.02,.52],r:[180,2,0],b:0,rh:['lapL',0,0,.05],re:[.3,-.7,.4]},{p:[.07,.02,.86]})};
M['harai-goshi']={hl:'legR',kf:1.2,U:over({top:1.12,y:.0}),T:[...turn({p:[.0,-.02,.84],r:[172,8,0],b:4,lf:[-.06,-.08,A],rf:[-.18,.3,.16],rh:['lapL']}),[1.12,{p:[.0,-.02,.86],r:[175,26,0],b:8,rf:[.2,.32,.24]}],[1.32,{p:[-.02,-.02,.87],r:[180,48,0],b:8,rf:[.62,.28,.62]}],[1.64,{p:[-.04,-.02,.87],r:[184,62,0],b:12,rf:[.7,.2,.98]}],[2,{r:[184,40,0],b:26,rf:[.3,.22,.3],...after}],[2.2,{rf:[.12,.2,A]}]]};
M['tsuri-goshi']={hl:'armR',kf:1.05,U:over({top:1.16}),T:hip({p:[.05,.04,.68],rh:['bB',0,0,.02],re:[.1,-.9,.3]},{rh:['bB']},{})};
M['hane-goshi']={hl:'legR',kf:1.2,U:over({top:1.22,load:{lf:[.36,-.17,A]}}),T:[...turn({p:[-.0,-.03,.8],r:[170,6,0],b:4,lf:[-.06,-.1,A],rf:[.12,.1,.3],rk:[.5,-1,0]}),[1.3,{p:[-.02,-.03,.9],r:[178,42,0],b:10,rf:[.38,.02,.62]}],[1.64,{r:[182,58,0],b:12,rf:[.46,.02,.8]}],[2,{r:[184,32,0],b:30,rf:[.15,.18,.15],rk:[1,-.3,0],...after}],[2.2,{rf:[.05,.18,A]}]]};
const ukeIn=[[0,{}],[.4,{p:[.16,0,.88],r:[270,3,0],lf:[-.0,-.1,A],rf:[.25,.12,A]}],[.8,{p:[.02,0,.8],r:[360,10,0],b:14,lf:[.02,.16,A],rf:[.02,-.16,A],rh:L(.35,-.15,.1),lh:L(.35,.2,.05)}]];
M['utsuri-goshi']={zoom:1.08,cz:.86,hl:'hips',cam:[-62,18],kf:1.75,U:[...ukeIn,[1.25,{p:[.0,.06,1.16],r:[360,-6,0],b:4,lf:L(.3,.2,-.76),rf:L(.35,-.05,-.74)}],[1.6,{p:[-.18,.1,1.18],r:[360,8,-14],lf:L(-.2,.14,-.8),rf:L(-.15,-.1,-.8)}],[1.95,{p:[-.02,.06,1.18],r:[360,82,0],b:14}],[2.25,{p:[.5,.05,1.0],r:[360,170,0],b:16,...legs(.12,-.84),lh:L(.2,.45,.2)}],[2.6,{p:[1.16,.05,.13],r:[360,268,0],b:4,...free,lf:L(.3,.16,-.72),rf:L(.22,-.16,-.74)}],[2.8,{lf:L(.12,.2,-.78),rf:L(.1,-.2,-.78)}]],
 T:[[0,{}],[.4,{p:[-.34,0,.88]}],[.8,{p:[-.27,0,.7],r:[0,4,0],b:6,lf:[-.28,.18,A],rf:[-.26,-.18,A],lh:['bF',0,.04,.05],rh:['bF',0,-.04,.05]}],[1.25,{p:[-.3,0,.9],r:[0,-14,0],b:-4}],[1.6,{p:[.06,-.02,.76],r:[-8,4,0],b:6,lf:[.12,.16,A],rf:[-.02,-.2,A],lh:['bB'],rh:['wriR']}],[1.95,{p:[.0,0,.88],r:[0,24,0],b:36}],[2.25,{b:54,r:[0,28,0]}],[2.6,{b:42,lh:L(.35,.15,0),rh:L(.4,-.1,0)}]]};
M['ushiro-goshi']={zoom:1.05,cz:.86,hl:'arms',cam:[-62,18],kf:1.4,U:[...ukeIn,[1.3,{p:[-.02,0,1.2],r:[360,-22,0],b:8,lf:L(.45,.14,-.68),rf:L(.45,-.14,-.68)}],[1.65,{p:[.18,0,.95],r:[360,-66,0],b:14}],[1.95,{p:[.42,0,.13],r:[360,-90,0],b:4,lh:L(0,.52,.05),rh:L(0,-.52,.05),lf:L(.4,.16,-.65),rf:L(.4,-.16,-.65)}],[2.2,{lf:L(.15,.2,-.76),rf:L(.15,-.2,-.76)}]],
 T:[[0,{}],[.4,{p:[-.34,0,.88]}],[.8,{p:[-.27,0,.68],r:[0,4,0],b:6,lf:[-.28,.2,A],rf:[-.26,-.2,A],lh:['bF',0,.04,.05],rh:['bF',0,-.04,.05]}],[1.3,{p:[-.28,0,.92],r:[0,-20,0],b:-4}],[1.65,{p:[-.42,0,.84],r:[0,4,0],b:10,lh:['bL'],rh:['bR'],lf:[-.5,.24,A],rf:[-.5,-.24,A]}],[1.95,{p:[-.62,0,.8],r:[0,14,0],b:38,lh:L(.4,.15,.0),rh:L(.4,-.15,.0),lf:[-.62,.24,A],rf:[-.62,-.24,A]}]]};

// Ashi-waza
const sideU=(x,y)=>({p:[x,y,.13],r:[262,-88,0],b:6,...free,lf:L(.35,.12,-.7),rf:L(.4,-.12,-.66)});
M['de-ashi-harai']={hl:'legL',cam:[150,18],kf:1.0,U:[[0,{}],[.45,{p:[.32,0,.93]}],[.85,{p:[.2,.02,.92],rf:[-.02,.16,A]}],[1.15,{p:[.22,.12,.88],r:[190,-4,16],rf:[-.04,-.16,.2]}],[1.45,{p:[.24,.36,.62],r:[222,-34,30],rf:L(.45,.1,-.66),lf:L(.15,.14,-.8),lh:L(.1,.5,.2)}],[1.75,sideU(.26,.62)],[2,{lf:L(.15,.18,-.76),rf:L(.15,-.18,-.76)}]],
 T:[[0,{}],[.45,{p:[-.46,0,.93],rf:[-.52,-.15,A]}],[.85,{p:[-.5,-.02,.9],r:[4,-4,0],lf:[-.08,.34,.12],lk:[1,.6,0]}],[1.15,{p:[-.5,-.03,.9],r:[14,-10,0],lf:[-.08,-.12,.16]}],[1.45,{r:[34,0,0],w:15,lf:[-.12,-.2,.3],rh:L(.4,.05,.1)}],[1.75,{r:[45,6,0],b:26,lf:[-.4,.12,A]}]]};
M['hiza-guruma']={hl:'legL',cam:[82,18],kf:1.0,U:over({top:.92,x:-.75,y:.95,yaw:140,mid:[.08,.26,.9],load:{r:[178,20,0]}}),T:[[0,{}],[.5,{p:[-.42,-.08,.9],r:[4,0,0],rf:[-.42,-.28,A]}],[.95,{p:[-.44,-.12,.88],r:[16,-12,0],b:0,lf:['kneR',-.09,.02,0],lk:[.6,.3,.6]}],[1.3,{p:[-.46,-.16,.88],r:[48,-10,0],w:22,lf:['kneR',-.09,.03,0]}],[1.64,{r:[78,2,0],w:32,b:10,lf:[-.12,.2,.25],rh:L(.45,.05,.1)}],[2,{r:[92,8,0],b:24,lf:[-.3,.0,A]}]]};
M['sasae-tsurikomi-ashi']={hl:'legL',cam:[82,18],kf:1.0,U:over({top:.88,x:-.78,y:.95,yaw:140,mid:[.02,.24,.9],load:{p:[.24,.02,.97],r:[178,22,0]}}),T:[[0,{}],[.5,{p:[-.42,-.08,.9],r:[4,0,0],rf:[-.42,-.28,A]}],[.95,{p:[-.42,-.12,.88],r:[16,-14,0],b:0,lf:['ankR',-.09,.02,.03]}],[1.3,{p:[-.44,-.16,.88],r:[48,-12,0],w:22,lf:[.12,.18,.12],rh:['lapL']}],[1.64,{r:[78,0,0],w:32,b:10,lf:[.05,.2,.12],rh:L(.45,.05,.1)}],[2,{r:[92,8,0],b:24,lf:[-.3,.0,A]}]]};
const beside=(o)=>[[0,{}],[.5,{p:[-.02,.2,.88],r:[-4,6,0],lf:[.28,.44,A]}],[.9,{p:[.2,.36,.88],r:[-6,4,0],b:4,...o}]];
M['o-soto-gari']={hl:'legR',cam:[115,16],kf:1.05,U:back({at:{p:[.44,.04,.92]},lift:{p:[.68,.05,.72],rf:L(.62,-.12,-.55),lf:L(.1,.12,-.8)}}),T:[...beside({rf:[.88,.28,.45]}),[1.08,{p:[.24,.36,.88],r:[-6,20,0],b:8,rf:[.52,.24,.24]}],[1.3,{p:[.28,.34,.88],r:[-4,48,0],b:10,rf:[-.25,.26,.62]}],[1.55,{r:[-4,58,0],b:14,rf:[-.38,.28,.92]}],[1.9,{r:[-4,36,0],b:24,rf:[-.1,.2,.2]}],[2.1,{rf:[.02,.16,A]}]]};
M['o-uchi-gari']={hl:'legR',cam:[-125,18],kf:1.05,U:back({x:1.0,y:-.12,yaw:172,at:{lf:[.34,-.17,A]},lift:{p:[.72,-.06,.66],lf:L(.35,.42,-.62),rf:L(.12,-.12,-.8)}}),T:[[0,{}],[.5,{p:[-.14,.02,.86],r:[14,4,0],lf:[-.12,.08,A],rf:[.1,.0,A]}],[.85,{p:[.04,.0,.82],r:[16,6,0],b:6,rf:[.56,-.02,.12],rk:[1,-.7,0]}],[1.05,{p:[.1,0,.82],r:[14,10,0],rf:[.5,-.3,.12]}],[1.3,{p:[.2,0,.8],r:[8,24,0],b:10,rf:[.2,-.62,.2]}],[1.55,{p:[.24,0,.8],b:34,rf:[.1,-.5,.12],rh:L(.45,-.05,.05)}],[1.8,{rf:[.1,-.32,A]}]]};
M['ko-soto-gari']={hl:'legL',cam:[118,16],kf:1.0,U:back({x:.95,y:.12,yaw:186,at:{rf:[.28,.15,A]},lift:{p:[.66,.06,.7],rf:L(.6,-.1,-.58),lf:L(.1,.12,-.8)}}),T:[[0,{}],[.5,{p:[-.12,.26,.9],r:[-25,4,0],rf:[-.08,.2,A]}],[.85,{p:[.02,.36,.88],r:[-38,2,0],b:4,lf:[.46,.24,.09],lk:[1,.7,0]}],[1.05,{r:[-36,2,0],lf:[.28,.2,.12]}],[1.3,{p:[.06,.36,.88],r:[-28,2,0],b:10,lf:[-.2,-.0,.3]}],[1.55,{p:[.08,.36,.86],b:32,lf:[.0,.1,.2],rh:L(.45,0,.05)}],[1.8,{lf:[.16,.42,A]}]]};
M['ko-uchi-gari']={hl:'legR',cam:[125,16],kf:1.0,U:back({x:.98,y:.08,yaw:184,at:{rf:[.22,.16,A],p:[.44,0,.92]},lift:{p:[.7,.05,.66],rf:L(.55,-.22,-.6),lf:L(.1,.12,-.8)}}),T:[[0,{}],[.5,{p:[-.2,-.02,.88],r:[18,4,0],lf:[-.16,.0,A],rf:[.02,-.08,A]}],[.85,{p:[-.08,-.06,.84],r:[26,6,0],b:6,rf:[.36,.06,.09],rk:[1,-.7,0]}],[1.02,{rf:[.26,.12,.1]}],[1.3,{p:[.1,-.06,.82],r:[18,18,0],b:12,rf:[-.18,.24,.12]}],[1.55,{p:[.18,-.04,.82],b:36,rf:[.05,.1,.1],rh:L(.45,-.05,.05)}],[1.8,{rf:[.2,-.15,A]}]]};
M['okuri-ashi-harai']={hl:'legL',cam:[165,16],kf:1.25,U:[[0,{p:[.36,.45,H],lf:[.34,.3,A],rf:[.32,.6,A]}],[.45,{p:[.36,.2,H],lf:[.34,-.15,A]}],[.85,{p:[.36,-.05,.95],lf:[.34,-.15,A],rf:[.32,.12,A]}],[1.1,{p:[.35,-.08,.97],r:[180,0,6],lf:[.34,-.24,A],rf:[.32,-.1,A]}],[1.38,{p:[.34,.0,.96],r:[196,-10,38],lf:[.24,-.72,.34],rf:[.24,-.6,.32]}],[1.65,{p:[.34,.12,.66],r:[236,-55,24],lf:L(.35,.08,-.72),rf:L(.38,-.08,-.7),lh:L(.1,.5,.2)}],[1.92,sideU(.34,.3)],[2.15,{lf:L(.15,.18,-.76),rf:L(.15,-.18,-.76)}]],
 T:[[0,{p:[-.36,.45,H],lf:[-.34,.6,A],rf:[-.3,.3,A]}],[.45,{p:[-.36,.2,H],rf:[-.32,-.15,A]}],[.85,{p:[-.36,-.05,.92],lf:[-.34,.14,A],rf:[-.34,-.2,A]}],[1.1,{p:[-.38,-.12,.9],r:[4,-6,0],lf:[.22,.08,.1],lk:[1,.6,0]}],[1.38,{r:[8,-12,0],lf:[.2,-.44,.3]}],[1.65,{r:[24,-2,0],w:14,lf:[.05,-.4,.35],rh:L(.4,.05,.1)}],[1.92,{r:[34,6,0],b:28,lf:[-.24,.1,A]}]]};
M['uchi-mata']={hl:'legR',kf:1.2,U:over({top:1.18,load:{lf:[.38,-.24,A],rf:[.34,.24,A]}}).map(k=>k[0]==1.3?[1.3,{...k[1],lf:L(-.1,.34,-.78),rf:L(-.05,-.3,-.8)}]:k[0]==1.62?[1.62,{...k[1],lf:L(0,.36,-.76),rf:L(0,-.24,-.8)}]:k),T:[...turn({p:[-.02,-.0,.84],r:[170,8,0],b:4,lf:[.0,-.03,A],rf:[.2,.05,.2]}),[1.12,{r:[174,30,0],b:6,rf:[.46,.0,.42]}],[1.32,{p:[-.04,-.0,.87],r:[180,58,0],b:6,rf:[.7,.0,.96]}],[1.64,{p:[-.06,0,.87],r:[182,74,0],b:8,rf:[.6,.02,1.32]}],[2,{r:[184,44,0],b:26,rf:[.4,.1,.4],...after}],[2.25,{rf:[.15,.18,A]}]]};
M['ko-soto-gake']={hl:'legL',cam:[118,16],kf:1.1,U:back({x:1.12,y:.05,at:{p:[.42,.02,.92]},lift:{p:[.78,.04,.62],rf:L(.3,-.12,-.74),lf:[.42,-.12,.1]}}),T:[[0,{}],[.5,{p:[-.1,.22,.9],r:[-14,4,0],rf:[-.02,.14,A]}],[.9,{p:[.1,.3,.86],r:[-16,6,0],b:4,lf:['calR',.1,-.02,-.02],lk:[1,.6,0]}],[1.25,{p:[.3,.28,.8],r:[-10,26,0],b:8,rf:[.05,.14,A],lf:[.5,.14,.26]}],[1.55,{p:[.42,.26,.7],r:[-6,34,0],b:22,lf:[.62,.42,A],rh:L(.45,0,0)}],[1.8,{}]]};
M['ashi-guruma']={hl:'legR',cam:[122,18],kf:1.1,U:over({top:.98,x:-1.15,y:-.1,yaw:190,mid:[.04,.02,1.0]}),T:[...turn({p:[-.26,-.14,.86],r:[165,2,0],b:0,w:12,lf:[-.28,-.2,A],rf:[.13,.42,.4],rk:[.6,-.3,.5]}),[1.3,{p:[-.27,-.18,.88],r:[185,14,-12],w:30,rf:[.14,.38,.48]}],[1.64,{p:[-.27,-.24,.88],r:[208,18,-10],w:36,b:12,rf:[.1,.38,.5],rh:L(.45,.1,.1)}],[2,{b:28,rf:[-.0,.1,A]}]]};
M['o-soto-otoshi']={hl:'legR',cam:[115,16],kf:1.15,U:back({x:1.02,at:{p:[.44,.04,.92]},lift:{p:[.74,.04,.62],rf:L(.2,-.12,-.78),lf:L(.12,.12,-.8)}}),T:[...beside({rf:[.86,.26,.42]}),[1.12,{p:[.28,.36,.78],r:[-6,14,0],b:6,rf:[.62,.17,A],rk:[1,-.1,0]}],[1.35,{p:[.36,.35,.68],r:[-4,24,0],b:16}],[1.6,{p:[.38,.35,.66],b:42,rh:L(.45,0,0)}],[1.8,{}]]};
M['o-guruma']={hl:'legR',cam:[122,18],kf:1.1,U:over({top:1.14,x:-1.18,y:-.1,yaw:190,mid:[.08,.02,1.12],load:{p:[.29,0,.99]}}),T:[...turn({p:[-.24,-.12,.88],r:[168,18,-14],b:0,w:12,lf:[-.22,-.18,A],rf:[.16,.44,.74],rk:[.6,-.3,.5]}),[1.3,{p:[-.25,-.16,.88],r:[186,30,-22],w:26,rf:[.2,.4,.9]}],[1.64,{p:[-.25,-.2,.88],r:[205,34,-22],w:34,rf:[.2,.36,.98],rh:L(.45,.1,.1)}],[2,{r:[208,22,0],b:26,rf:[.0,.12,.2]}],[2.2,{rf:[-.02,.08,A]}]]};
M['o-soto-guruma']={hl:'legR',cam:[60,18],kf:1.1,U:back({x:1.02,at:{p:[.44,.03,.92]},lift:{p:[.7,.03,.86],r:[180,-58,0],rf:L(.45,-.12,-.68),lf:L(.45,.12,-.68)}}),T:[[0,{}],[.5,{p:[-.02,.24,.88],r:[-12,6,0],lf:[.3,.48,A]}],[.9,{p:[.28,.42,.88],r:[-26,12,0],b:4,lf:[.36,.5,A],rf:[.72,-.2,.42],rk:[.7,-.2,.6]}],[1.25,{p:[.32,.4,.88],r:[-24,38,0],b:8,rf:[.42,-.24,.52]}],[1.55,{r:[-22,42,0],b:18,rf:[.1,-.1,.55]}],[1.9,{r:[-18,22,0],b:26,rf:[.05,.2,A]}]]};

// Ma-sutemi-waza
const lie={r:[0,-88,0],b:8};
M['tomoe-nage']={zoom:1.1,hl:'legR',cam:[100,14],kf:1.15,U:over({top:1.0,x:-1.62,mid:[.0,0,.98],s:.05}).map(k=>k[0]==1.67?[1.67,{...k[1],p:[-.72,0,1.02],r:[180,160,0]}]:k),T:[[0,{}],[.5,{p:[-.2,0,.8],lf:[.12,.06,A],rf:[-.1,-.14,.2]}],[.92,{p:[.06,.0,.2],r:[0,-42,0],b:26,lf:[.42,.1,A],rf:['bF',-.04,.0,-.1]}],[1.35,{p:[.02,0,.14],...lie,b:14,rf:['bF',0,0,-.08]}],[1.67,{b:6,rf:L(.82,-.1,.05),lf:[.4,.12,A],rh:L(.3,-.2,.5),lh:L(.3,.2,.5)}],[2,{rf:L(.6,-.12,-.4)}],[2.3,{rf:[.42,-.12,A]}]]};
M['sumi-gaeshi']={zoom:1.08,hl:'legR',cam:[100,14],kf:1.2,U:over({top:.9,x:-1.55,y:.1,mid:[.0,.03,.86],s:.05,load:{p:[.3,0,.86],r:[180,32,0],b:14,lf:[.42,-.22,A],rf:[.36,.2,A]}}).map(k=>k[0]==1.67?[1.67,{...k[1],p:[-.7,.05,.9],r:[180,162,0]}]:k),T:[[0,{}],[.5,{p:[-.22,0,.82],r:[0,12,0],b:12,lf:[.0,.08,A],rh:['bkU']}],[.92,{p:[-.02,.0,.26],r:[0,-30,0],b:26,lf:[.3,.12,A],rf:['thiL',.05,.06,-.1],rk:[1,-.6,0]}],[1.35,{p:[-.06,0,.14],...lie,b:14,rf:['thiL',.03,.06,-.04]}],[1.67,{b:6,rf:L(.72,-.12,-.05),rh:L(.3,-.2,.5),lh:L(.3,.2,.5)}],[2,{rf:L(.5,-.14,-.5)}],[2.3,{rf:[.42,-.14,A]}]]};
M['ura-nage']={zoom:1.1,hl:'arms',cam:[100,14],kf:1.25,U:[[0,{}],[.45,{p:[.34,0,.93]}],[.85,{p:[.3,-.02,.95],r:[180,4,0],rh:['shL']}],[1.25,{p:[.0,.02,1.2],r:[180,36,0],lf:L(-.2,.14,-.8),rf:L(-.2,-.14,-.8)}],[1.6,{p:[-.62,.14,1.12],r:[180,125,0],b:12,lh:L(.3,.35,.3),rh:L(.3,-.3,.3),...legs(.08,-.84)}],[1.85,{p:[-1.08,.22,.66],r:[180,205,0]}],[2.1,{p:[-1.52,.26,.13],r:[180,268,0],b:4,...free,lf:L(.3,.16,-.72),rf:L(.22,-.16,-.74)}],[2.35,{lf:L(.12,.2,-.78),rf:L(.1,-.2,-.78)}]],
 T:[[0,{}],[.45,{p:[-.12,.04,.82],lf:[.05,.26,A],rh:['belly'],lh:['bB']}],[.85,{p:[.02,.06,.7],r:[0,2,0],b:4,lf:[.1,.28,A],rf:[.05,-.18,A],lh:['bB'],rh:['belly',0,-.04,.05]}],[1.25,{p:[-.06,.03,.88],r:[0,-26,0],b:-10}],[1.6,{p:[-.18,0,.52],r:[0,-68,0],b:-10}],[1.85,{p:[-.24,0,.2],r:[0,-84,0],b:0,lh:L(.3,.3,.5),rh:L(.3,-.2,.5)}],[2.1,{p:[-.24,0,.14],r:[0,-88,0],b:4}]]};

// Yoko-sutemi-waza
M['yoko-otoshi']={hl:'legL',cam:[150,20],kf:1.2,U:[[0,{}],[.5,{p:[.36,.03,H],r:[180,0,4]}],[.95,{p:[.34,.1,.9],r:[176,4,16],lh:L(.3,.3,.1)}],[1.3,{p:[.3,.42,.72],r:[150,40,40],b:12,rh:L(.3,-.3,.2),lf:L(-.05,.14,-.84),rf:L(-.05,-.14,-.84)}],[1.62,{p:[.24,.95,.58],r:[108,150,10],b:18,...legs(.12,-.82),...free}],[1.95,{p:[.2,1.42,.13],r:[96,268,0],b:4,lf:L(.3,.16,-.72),rf:L(.22,-.16,-.74)}],[2.2,{lf:L(.12,.2,-.78),rf:L(.1,-.2,-.78)}]],
 T:[[0,{}],[.5,{p:[-.34,.12,.82],lf:[-.1,.38,A]}],[.95,{p:[-.24,.24,.36],r:[8,-14,-24],b:8,lf:[.52,.34,A],rf:[-.2,-.14,A],lk:[.4,.2,1]}],[1.3,{p:[-.2,.3,.16],r:[15,-58,-36],b:8}],[1.62,{p:[-.2,.3,.15],r:[22,-76,-30],b:4,lh:L(.35,.3,.35),rh:L(.35,.05,.35)}],[1.95,{}]]};
M['tani-otoshi']={hl:'legL',cam:[60,18],kf:1.1,U:back({x:1.12,y:-.02,at:{p:[.44,.0,.9]},lift:{p:[.76,.0,.54],r:[180,-46,0],lf:L(.22,.13,-.78),rf:L(.22,-.13,-.78)}}),T:[[0,{}],[.5,{p:[-.06,.3,.84],r:[-10,4,0],lf:[.22,.46,A],rf:[-.1,.18,A],rh:['lapL']}],[.92,{p:[.2,.48,.42],r:[-32,-4,-14],b:8,lf:[.64,-.16,A],rf:[-.05,.34,A],lk:[.4,.1,1]}],[1.25,{p:[.3,.52,.17],r:[-34,-18,-32],b:6}],[1.55,{p:[.34,.54,.14],r:[-30,-40,-44],b:6,lh:['elbR'],rh:L(.4,.05,.2)}],[1.8,{}]]};
const roll=(s)=>[[s,{p:[-.16,.04,.76],r:[184,72,0],b:26}],[s+.3,{p:[-.62,.08,.56],r:[180,160,0],b:26,lf:L(.1,.14,-.8),rf:L(.1,-.14,-.8)}],[s+.55,{p:[-.98,.1,.36],r:[180,258,0],b:10,lf:L(.35,.2,-.7),rf:L(.35,-.16,-.7)}],[s+.8,{lf:L(.25,.24,-.76),rf:L(.25,-.2,-.76)}]];
const wrap={rh:['uarR',-.1,.02,-.08],re:[.3,-1,0]};
const rollU=o=>over({x:-1.3,...o}).map(k=>k[0]>=1.98?[k[0]+.02,k[1]]:k);
M['hane-makikomi']={hl:'legR',kf:1.25,U:rollU({top:1.2}),T:[...turn({p:[-.0,-.03,.8],r:[170,6,0],b:4,lf:[-.06,-.1,A],rf:[.12,.1,.3],rk:[.5,-1,0],...wrap}),[1.25,{p:[-.02,-.03,.9],r:[178,42,0],b:10,rf:[.38,.02,.62]}],...roll(1.48)]};
M['soto-makikomi']={hl:'armR',kf:1.1,U:rollU({top:1.02}),T:[[0,{}],[.45,{p:[-.24,.02,.9],r:[60,2,0],rf:[.02,.13,A],rh:L(.3,-.5,.5)}],[.95,{p:[-.02,.06,.74],r:[184,8,0],b:8,lf:[-.04,-.17,A],rf:[.16,.36,A],...wrap}],[1.25,{p:[-.05,.05,.78],r:[186,34,0],b:22}],...roll(1.48)]};
M['uki-waza']={hl:'legL',cam:[78,24],kf:1.2,U:over({top:.84,x:-1.15,y:1.0,yaw:142,mid:[-.02,.36,.86],load:{p:[.24,.06,.9],r:[176,26,6],rf:[.2,.18,A]}}),T:[[0,{}],[.5,{p:[-.5,.02,.84],lf:[-.4,.3,A],rf:[-.5,-.14,A],rh:['bkU'],r:[4,6,0]}],[.95,{p:[-.46,.08,.34],r:[10,-18,-20],b:8,lf:[.06,.52,A],rf:[-.28,-.2,A],lk:[.4,.2,1]}],[1.3,{p:[-.44,.1,.16],r:[18,-56,-34],b:6}],[1.62,{r:[24,-74,-26],b:4,lh:L(.35,.3,.35),rh:L(.35,.1,.35)}],[1.98,{}]]};
M['yoko-wakare']={hl:'legs',cam:[125,24],kf:1.25,U:over({top:.92,x:-1.35,y:.15,mid:[-.02,.05,.92],load:{p:[.26,.0,.92],r:[180,26,0]}}),T:[[0,{}],[.5,{p:[-.34,.06,.78],r:[20,0,0],lf:[-.2,.3,A],rf:[-.26,-.1,A]}],[.95,{p:[-.22,.06,.24],r:[62,-38,0],b:10,lf:[-.12,.86,A],rf:[.02,.84,A],lk:[.2,0,1],rk:[.2,0,1]}],[1.3,{p:[-.2,.05,.14],r:[84,-84,0],b:6,lf:[-.14,.92,A],rf:[.02,.92,A]}],[1.62,{lh:L(.4,.25,.4),rh:L(.4,-.1,.4)}],[2,{}]]};
M['yoko-guruma']={hl:'legR',cam:[72,20],kf:1.25,U:over({top:.95,x:-1.3,y:.72,yaw:152,mid:[.0,.2,.92],load:{p:[.32,0,.92],r:[180,30,0],b:16,rh:['shL'],lf:[.4,-.22,A],rf:[.34,.22,A]}}),T:[[0,{}],[.5,{p:[-.04,.36,.82],r:[-20,8,0],lf:[.05,.52,A],rf:[-.12,.2,A],lh:['bB'],rh:['belly']}],[.95,{p:[-.02,.26,.36],r:[-8,-16,-16],b:10,rf:[.56,.0,A],lf:[-.0,.55,A],lh:['bB'],rh:['belly',0,-.03,.05],rk:[.4,0,1]}],[1.3,{p:[-.12,.14,.16],r:[6,-60,-30],b:8}],[1.62,{r:[14,-78,-24],b:4,lh:L(.35,.3,.4),rh:L(.35,.05,.4)}],[1.98,{}]]};
M['yoko-gake']={hl:'legL',cam:[165,20],kf:1.1,U:[[0,{}],[.5,{p:[.32,.04,.94],r:[180,6,6]}],[.9,{p:[.3,.1,.94],r:[182,4,16],rf:[.24,.14,A]}],[1.2,{p:[.32,.3,.82],r:[205,-14,38],rf:[.1,-.3,.22],lf:L(.05,.14,-.84),lh:L(.1,.5,.2)}],[1.5,{p:[.32,.62,.42],r:[245,-60,16],rf:L(.45,-.02,-.66),lf:L(.25,.14,-.76)}],[1.75,sideU(.34,.82)],[2,{lf:L(.15,.18,-.76),rf:L(.15,-.18,-.76)}]],
 T:[[0,{}],[.5,{p:[-.36,.06,.9],rf:[-.38,-.05,A],r:[0,0,0]}],[.9,{p:[-.34,.12,.84],r:[-6,-12,-6],lf:['ankR',-.03,.09,.03],lk:[1,.5,0]}],[1.2,{p:[-.3,.3,.56],r:[-30,-40,-6],lf:[.08,-.18,.24],rh:['lapL']}],[1.5,{p:[-.28,.5,.22],r:[-68,-72,0],b:8,rf:[-.3,-.02,A],lf:L(.35,.1,-.76)}],[1.75,{p:[-.28,.56,.14],r:[-84,-86,0],rh:L(.3,-.2,.35),lh:L(.35,.3,.3)}],[2,{lf:L(.12,.14,-.78)}]]};

// Osae-waza: Uke on his back, head at +x
const D0={p:[0,0,.13],r:[180,-90,0],b:0,n:10,lf:[-.52,-.2,A],rf:[-.52,.2,A],lh:L(.05,.4,.02),rh:L(.05,-.4,.02),le:[0,.4,-1],re:[0,-.4,-1]};
const pin=(T,U={},o={})=>({still:1,cam:[50,34],kf:1.2,zoom:.86,D:5,U:[[0,{...D0,...U}],[1.2,{}],[1.9,{lf:[-.48,-.22,A],p:[.0,.0,.15]}],[2.6,{lf:[-.52,-.2,A],p:[0,0,.13]}],[3.6,{rf:[-.46,.22,A]}],[4.6,{rf:[-.52,.2,A]}]],T:[[0,{...T,p:[T.p[0],T.p[1]+(o.dy??.18),T.p[2]+.12],r:[T.r[0],T.r[1]-(o.dp??14),T.r[2]]}],[.8,T],[1.9,{p:[T.p[0],T.p[1],T.p[2]+.015]}],[2.6,{p:T.p}]],...o});
const sit={p:[.3,.42,.14],r:[14,14,24],b:22,w:-10,rf:[1.02,.62,A],lf:[-.12,1.02,A],rk:[.4,-.2,1],lk:[.6,1,.2],n:14};
M['kesa-gatame']=pin({...sit,rh:['nape',.02,-.05,0],re:[.4,-.7,.3],lh:['elbR']},{rh:['bkU',0,.08,-.02]},{hl:'armR',cam:[-28,38]});
M['kuzure-kesa-gatame']=pin({...sit,rh:['shL',-.03,-.1,-.02],re:[-.2,-.7,.3],lh:['elbR']},{rh:['bkU',0,.08,-.02]},{hl:'armR',cam:[-28,38]});
M['kata-gatame']=pin({p:[.12,.52,.32],r:[-32,72,0],b:8,n:10,rf:[-.36,.42,A],lf:[-.42,1.12,A],rk:[1,-.2,-.2],lk:[1,.5,0],rh:['nape',.0,-.08,0],lh:['shL',.12,.0,.06],re:[.4,-.7,.2]},{rh:L(.16,.12,.62),re:[.7,-.6,.4]},{hl:'arms',cam:[-20,42]});
M['kuzure-kami-shiho-gatame']=pin({p:[1.05,.3,.3],r:[202,78,0],b:6,rf:[1.62,.62,A],lf:[1.72,.1,A],rk:[1,-.6,-.2],lk:[1,.6,-.2],rh:['colR',0,.06,-.02],re:[.2,-1,0],lh:['bL']},{rh:L(.2,-.42,.4)},{hl:'arms',dy:0,cam:[50,44],zoom:.95,mid:[.62,.1]});
M['yoko-shiho-gatame']=pin({p:[.24,.66,.28],r:[-90,80,0],b:4,rf:[-.0,1.1,A],lf:[.5,1.1,A],rk:[1,-.7,-.2],lk:[1,.7,-.2],rh:['thiL',.02,.08,-.04],lh:['nape',0,-.06,0],le:[.3,.8,.3]},{lf:[-.55,-.24,A]},{hl:'arms',cam:[-140,40]});
M['tate-shiho-gatame']=pin({p:[.04,0,.4],r:[0,82,0],b:4,lf:[-.32,.3,A],rf:[-.32,-.3,A],lk:[.9,.8,-.3],rk:[.9,-.8,-.3],rh:['nape',0,-.06,0],lh:['nape',0,.1,0]},{rh:L(.2,-.2,.62),re:[.3,-1,.2]},{hl:'legs',dy:0,cam:[62,34]});
M['kami-shiho-gatame']=pin({p:[1.08,0,.3],r:[180,80,0],b:6,rf:[1.72,.32,A],lf:[1.72,-.32,A],rk:[1,-.7,-.2],lk:[1,.7,-.2],rh:['bR'],lh:['bL'],re:[0,-1,0],le:[0,1,0]},{lh:L(.18,.42,.2),rh:L(.18,-.42,.2)},{hl:'arms',dy:0,cam:[50,44],zoom:.95,mid:[.62,0]});

// Shime-waza
const cross=(cap,pr,pl)=>({still:1,close:1,cap,palms:[pr,pl],hl:'hands',cam:[-24,46],kf:1.4,D:4.4,zoom:.5,mid:[.5,0],mz:.3,U:[[0,{...D0,rh:L(.32,-.3,.1),lh:L(.32,.3,.1)}],[4,{}]],
 T:[[0,{p:[-.02,0,.42],r:[0,18,0],b:16,n:0,lf:[-.42,.26,A],rf:[-.42,-.26,A],lk:[.9,.5,-.4],rk:[.9,-.5,-.4],rh:L(.35,-.1,.2),lh:L(.35,.1,.2),re:[-.2,-1,-.2],le:[-.2,1,-.2]}],[.6,{rh:['colR',-.02,.0,.05]}],[1.1,{lh:['colL',-.02,0,.05]}],[1.9,{r:[0,30,0],b:26}],[3,{r:[0,33,0]}],[3.8,{r:[0,30,0]}]]});
M['nami-juji-jime']=cross('Both palms down, thumbs inside',-1,-1);
M['gyaku-juji-jime']=cross('Both palms up, fingers inside',1,1);
M['kata-juji-jime']=cross('One palm up, one palm down',1,-1);
const seat={p:[-.05,0,.14],r:[180,-14,0],b:4,lf:[-.76,-.2,A],rf:[-.76,.2,A],lk:[.3,.3,1],rk:[.3,-.3,1],lh:['.belly',-.06,-.02,.12],rh:['.belly',-.06,.02,.12]};
const choke=(T,U={},o={})=>({still:1,cam:[150,20],kf:1.4,D:4.4,zoom:.66,mid:[0,0],mz:.56,U:[[0,{...seat,...(o.U0||{})}],[.9,U],[1.8,{r:[180,-24,0]}],[3,{r:[180,-26,0]}],[3.8,{r:[180,-24,0]}]],
 T:[[0,{p:[.27,0,.33],r:[180,4,0],b:4,lf:[.5,-.24,A],rf:[-.02,.42,A],lk:[1,.5,-.5],rk:[1,-.4,.2],rh:L(.3,-.3,.3),lh:L(.3,.3,.1)}],[.9,{b:10,...T}],[1.8,{p:[.31,0,.33],r:[180,-6,0]}],[3,{r:[180,-8,0]}],[3.8,{r:[180,-6,0]}]],...o});
M['hadaka-jime']=choke({rh:['shL',-.13,.05,-.04],re:[.9,-.6,-.7],lh:['shL',-.1,-.02,-.02]},{rh:['wriR'],lh:['wriR']},{hl:'armR'});
M['okuri-eri-jime']=choke({rh:['colL',-.06,0,-.01],re:[.9,-.6,-.7],lh:['lapR',-.09,-.02,-.1],le:[.3,1,-.8]},{rh:['wriR'],lh:L(.3,.38,-.05)},{hl:'arms'});
M['kata-ha-jime']=choke({rh:['colL',-.06,0,-.01],re:[.9,-.6,-.7],lh:['nape',.03,.04,.06],le:[.6,1,.2]},{rh:['wriR'],lh:L(.12,.46,.62),le:[.2,1,.2]},{hl:'arms'});

// Kansetsu-waza
const lock=(o)=>({still:1,cam:[-140,36],kf:1.8,D:4.6,zoom:.8,...o});
M['ude-garami']=lock({hl:'armL',U:[[0,{...D0,lh:L(.2,.42,.3)}],[.9,{lh:[.74,-.44,.08],le:[-.1,1,-.2]}],[2,{lh:[.66,-.5,.06]}],[3,{lh:[.6,-.5,.08],le:[.25,1,-.2]}],[3.8,{lh:[.66,-.5,.06],le:[-.1,1,-.2]}]],
 T:[[0,{p:[.36,.62,.36],r:[-90,60,0],b:8,rf:[.1,1.06,A],lf:[.62,1.06,A],rk:[1,-.7,-.2],lk:[1,.7,-.2],lh:['wriL'],rh:L(.4,-.1,.3)}],[.9,{p:[.4,.6,.3],r:[-90,78,0],lh:['wriL'],rh:['uarL',0,-.05,-.03]}],[2,{rh:['.wriL',-.04,.02,0],re:[0,-.8,-.5]}],[3,{}],[3.8,{}]]});
M['ude-hishigi-juji-gatame']=lock({hl:'armR',cam:[-48,34],mid:[.3,.35],U:[[0,{...D0,rh:[.46,.52,.52]}],[.9,{rh:[.46,.7,.36]}],[2,{rh:[.46,.74,.28]}],[3,{rh:[.46,.74,.25]}],[3.8,{rh:[.46,.74,.28]}]],
 T:[[0,{p:[.46,.42,.22],r:[-90,-30,0],b:20,lf:[.72,-.3,.18],rf:[.24,-.3,.24],lk:[1,.3,.5],rk:[1,-.3,.5],lh:['wriR',.03,0,0],rh:['wriR',-.03,0,0],le:[-.2,.6,-.8],re:[-.2,-.6,-.8]}],[.9,{p:[.46,.44,.14],r:[-90,-70,0],b:16}],[2,{p:[.46,.44,.17],r:[-90,-84,0],b:6}],[3,{p:[.46,.42,.24],r:[-90,-94,0],b:0}],[3.8,{p:[.46,.44,.17],r:[-90,-84,0],b:6}]]});
M['ude-hishigi-ude-gatame']=lock({hl:'arms',cam:[262,28],mid:[.3,.2],mz:.35,U:[[0,{...D0,r:[180,-90,14],lh:L(.45,.1,.35)}],[.9,{lh:['shR',.0,.02,.05],le:[0,.3,-1]}],[2,{}],[3,{r:[180,-90,18]}],[3.8,{r:[180,-90,14]}]],
 T:[[0,{p:[.42,.6,.46],r:[-90,24,0],b:12,rf:[.2,1.02,A],lf:[.8,.42,A],rk:[.8,-.4,-1],lk:[1,.4,.3],rh:L(.35,-.15,.1),lh:L(.35,.15,.1)}],[.9,{p:[.44,.46,.4],r:[-90,46,0],b:20,rh:['elbL',-.03,-.05,0],lh:['elbL',.03,-.06,.02]}],[2,{r:[-90,44,0],b:18}],[3,{p:[.44,.48,.4],r:[-90,40,0],b:16}],[3.8,{r:[-90,44,0],b:18}]]});
M['ude-hishigi-hiza-gatame']=lock({hl:'legL',cam:[62,24],mid:[0,.05],mz:.35,U:[[0,{p:[.42,0,.5],r:[180,24,0],b:12,lf:[.86,-.18,A],rf:[.86,.18,A],lk:[.8,.2,-1],rk:[.8,-.2,-1],rh:['lapL'],lh:['lapR']}],[.9,{rh:['apL',0,.03,0],r:[180,34,0]}],[2,{r:[180,46,-6],b:18,p:[.42,-.02,.46]}],[3,{r:[180,49,-8]}],[3.8,{r:[180,46,-6]}]],
 T:[[0,{p:[-.3,0,.14],r:[0,-34,0],b:16,lf:[.12,.24,A],rf:[.1,-.24,A],lk:[.5,.3,1],rk:[.5,-.3,1],rh:['lapL'],lh:['elbR']}],[.9,{p:[-.34,-.04,.14],r:[-6,-46,0],b:14,rf:['bL',-.1,0,-.02],lh:['uarR',0,.05,0],rh:['lapL']}],[2,{r:[-14,-52,10],lf:['bkU',.12,.1,.02],lk:[.1,.4,1],b:16}],[3,{r:[-16,-54,10]}],[3.8,{r:[-14,-52,10]}]]});
M['ude-hishigi-waki-gatame']=lock({hl:'arms',cam:[240,18],zoom:1.05,mid:[0,.2],mz:.72,U:[[0,{...U0,rh:['lapL'],lh:['armR']}],[.8,{p:[.4,0,.86],r:[180,30,0],b:14,rh:[-.3,.3,.98],lh:L(.3,.3,0)}],[1.5,{p:[.42,-.02,.74],r:[180,56,6],b:18,rh:[-.52,.3,.78],lh:L(.45,.25,.2),lf:[.5,-.18,A],rf:[.2,.1,A]}],[2.3,{p:[.42,-.02,.68],r:[180,66,6],rh:[-.56,.3,.74]}],[3.6,{}]],
 T:[[0,{...T0}],[.8,{p:[-.18,.42,.88],r:[95,8,0],lf:[-.22,.42,A],rf:[.05,.5,A],lh:['wriR'],rh:['wriR',.05,0,0]}],[1.5,{p:[.08,.52,.76],r:[184,20,-18],b:22,lf:[-.12,.4,A],rf:[.12,.74,A],lh:['wriR',.03,0,.03],rh:['wriR',-.03,0,.03]}],[2.3,{p:[.08,.5,.68],r:[184,24,-24],b:26}],[3.6,{}]]});
M['ude-hishigi-hara-gatame']=lock({hl:'armR',cam:[58,30],zoom:.86,mid:[.05,.2],mz:.42,U:[[0,{p:[.46,0,.46],r:[180,76,0],b:4,lf:[.88,-.16,A],rf:[.88,.16,A],lk:[.8,.1,-1],rk:[.8,-.1,-1],lh:[-.1,-.2,.05],rh:[-.1,.2,.05]}],[.9,{rh:[.02,.62,.4]}],[1.8,{rh:[.06,.7,.52],r:[180,82,0],p:[.46,0,.42]}],[2.8,{rh:[.08,.7,.58],r:[180,85,0]}],[3.8,{rh:[.06,.7,.52],r:[180,82,0]}]],
 T:[[0,{p:[-.36,.42,.5],r:[-8,10,0],b:10,lf:[-.72,.62,A],rf:[-.2,.1,A],lk:[.7,.2,-1],rk:[1,-.2,.3],lh:L(.35,.1,0),rh:L(.35,-.1,0)}],[.9,{p:[-.26,.42,.46],lh:['wriR'],rh:['nape',-.02,0,.06]}],[1.8,{p:[-.2,.46,.4],r:[-14,16,0],b:16}],[2.8,{p:[-.16,.46,.39],r:[-14,10,0],b:12}],[3.8,{p:[-.2,.46,.4],r:[-14,16,0],b:16}]]});

// ---- solver
const PT={lapL:[.13,.07,.25],lapR:[.13,-.07,.25],colL:[.08,.09,.36],colR:[.08,-.09,.36],nape:[-.07,0,.42],shL:[0,.19,.42],shR:[0,-.19,.42],apL:[.02,.2,.2],apR:[.02,-.2,.2],bkU:[-.14,0,.26],armL:[.08,.27,.2],armR:[.08,-.27,.2]};
const PP={bB:[-.14,0,.08],bF:[.14,0,.08],bL:[0,.17,.08],bR:[0,-.17,.08],belly:[.14,0,.05]};
const TH=.44,SH=.42,UA=.29,FA=.28;
let V,G;const rad=Math.PI/180,v=a=>new V(a[0],a[1],a[2]);
const F=['p','r','b','w','n','lk','rk','le','re'];
function track(keys,base){let c={...base};const K=keys.map(([t,k])=>({t,...(c={...c,...k})}));
  // monotone slopes, so nothing overshoots
  for(const f of F){const n=Array.isArray(K[0][f])?3:1,g=(k,i)=>n>1?k[f][i]:k[f];K.forEach((k,j)=>{(k.m??={})[f]=Array.from({length:n},(_,i)=>{const a=K[j-1],b=K[j+1];if(!a||!b)return 0;const s=(g(k,i)-g(a,i))/(k.t-a.t),u=(g(b,i)-g(k,i))/(b.t-k.t);return s*u<=0?0:2*s*u/(s+u)})})}return K}
function at(K,t){let j=0;while(j<K.length-2&&t>=K[j+1].t)j++;const a=K[j],b=K[j+1]||a,h=b.t-a.t||1,u=Math.min(1,Math.max(0,(t-a.t)/h)),o={ka:a,kb:b,u:u*u*(3-2*u)};
  const q=(x,y,m,n)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*x+(u3-2*u2+u)*h*m+(3*u2-2*u3)*y+(u3-u2)*h*n};
  for(const f of F)o[f]=Array.isArray(a[f])?a[f].map((x,i)=>q(x,b[f][i],a.m[f][i],b.m[f][i])):q(a[f],b[f],a.m[f][0],b.m[f][0]);return o}
const rot=(z,y,x)=>new G.Matrix4().makeRotationZ(z*rad).multiply(new G.Matrix4().makeRotationY(y*rad)).multiply(new G.Matrix4().makeRotationX(x*rad));
function torso(s){const M=rot(...s.r),C=M.clone().multiply(rot(0,s.b,0)).multiply(rot(s.w,0,0)),P=v(s.p),O=v([0,0,.12]).applyMatrix4(M).add(P),J={};
  const c=a=>v(a).applyMatrix4(C).add(O),p=a=>v(a).applyMatrix4(M).add(P);
  for(const k in PT)J[k]=c(PT[k]);for(const k in PP)J[k]=p(PP[k]);
  Object.assign(J,{pel:P,O,M,C,c,p,hipL:p([0,.095,-.02]),hipR:p([0,-.095,-.02]),sL:c([0,.185,.36]),sR:c([0,-.185,.36]),neck:c([0,0,.41]),H:C.clone().multiply(rot(0,s.n,0)),s});
  J.head=v([.025,0,.2]).applyMatrix4(J.H).add(J.neck);return J}
function target(x,J,O,hand){if(x.l)return hand?J.c(x.l):J.p(x.l);if(typeof x[0]=='string'){const own=x[0][0]=='.',q=(own?J:O)[own?x[0].slice(1):x[0]];if(!q)return J.pel.clone();return q.clone().add(new V(x[1]||0,x[2]||0,x[3]||0))}return v(x)}
function limb(J,O,f,side,hand){const s=J.s,L=side=='L',k=(L?'l':'r')+(hand?'h':'f'),a=target(s.ka[k],J,O,hand),b=target(s.kb[k],J,O,hand);
  const g=a.clone().lerp(b,s.u);if(!hand&&typeof s.ka[k][0]=='number'&&typeof s.kb[k][0]=='number'&&s.ka[k][2]<.1&&s.kb[k][2]<.1)g.z+=Math.min(.07,a.distanceTo(b)*.35)*Math.sin(Math.PI*s.u);
  const S=J[(hand?'s':'hip')+side],l1=hand?UA:TH,l2=hand?FA:SH,d=g.clone().sub(S);let D=d.length();J['err'+k]=Math.max(0,D-(l1+l2));D=Math.min(D,(l1+l2)*.998);D=Math.max(D,.12);d.normalize();
  const pole=v(s[(L?'l':'r')+(hand?'e':'k')]).applyMatrix4(hand?J.C:J.M);pole.addScaledVector(d,-pole.dot(d));if(pole.lengthSq()<1e-4)pole.set(0,0,1);pole.normalize();
  const x=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-x*x)),mid=S.clone().addScaledVector(d,x).addScaledVector(pole,h),end=S.clone().addScaledVector(d,D);
  const [m,e]=hand?['elb','wri']:['kne','ank'];if(!hand){if(end.z<.06)end.z=.06;if(mid.z<.08)mid.z=.08}else{if(end.z<.04)end.z=.04;if(mid.z<.05)mid.z=.05}
  J[m+side]=mid;J[e+side]=end;J[(hand?'uar':'thi')+side]=S.clone().lerp(mid,.55);J[(hand?'far':'cal')+side]=mid.clone().lerp(end,.55);J['po'+(hand?'e':'k')+side]=pole}
const TR={};
function pose(id,t){const m=M[id];TR[id]??={U:track(m.U,U0),T:track(m.T,T0)};const U=torso(at(TR[id].U,t)),T=torso(at(TR[id].T,t));
  for(const s of'LR')limb(U,T,0,s,false);for(const s of'LR')limb(T,U,0,s,false);
  // hands may hold the other's sleeve: rough pass, then the real one
  for(let i=0;i<2;i++){for(const s of'LR')limb(U,T,0,s,true);for(const s of'LR')limb(T,U,0,s,true)}return{T,U}}
const dur=id=>{const m=M[id];return m.D||Math.max(m.U.at(-1)[0],m.T.at(-1)[0])+.9};

// ---- drawing: one WebGL scene, copied into each card's canvas
let R,scene,cam,fig,palmMat,sun,W=0;
function init(){G=window.THREE;V=G.Vector3;R=new G.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=G.PCFSoftShadowMap;R.outputEncoding=G.sRGBEncoding;
  scene=new G.Scene();cam=new G.PerspectiveCamera(26,1,.1,30);cam.up.set(0,0,1);scene.add(new G.HemisphereLight(0xffffff,0x8a8f98,.72));
  sun=new G.DirectionalLight(0xffffff,.62);sun.position.set(1.4,2.2,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:.5,far:9});sun.shadow.bias=-.0015;sun.shadow.normalBias=.02;scene.add(sun);
  const floor=new G.Mesh(new G.PlaneGeometry(14,14),new G.ShadowMaterial({opacity:.26}));floor.receiveShadow=true;scene.add(floor);
  const mat=c=>new G.MeshStandardMaterial({color:c,roughness:.85});palmMat=mat(0xffd34d);
  const make=(gi,belt,hair)=>{const g=new G.Group(),b={},GI=mat(gi),SK=mat(0xd9a47e),HI=mat(0xe0203c),add=(n,geo,m)=>{const x=new G.Mesh(geo,m);x.castShadow=x.receiveShadow=true;g.add(x);return b[n]=x};
    const cone=(n,r1,r2,m)=>add(n,new G.CylinderGeometry(r2,r1,1,16,1).rotateX(Math.PI/2).translate(0,0,.5),m),ball=(n,r,m)=>add(n,new G.SphereGeometry(r,18,14),m);
    for(const s of'LR'){cone('th'+s,.088,.066,GI);cone('sh'+s,.068,.06,GI);ball('kn'+s,.068,GI);ball('hp'+s,.09,GI);cone('ua'+s,.062,.053,GI);cone('fa'+s,.055,.05,GI);ball('el'+s,.055,GI);ball('so'+s,.068,GI);
      cone('an'+s,.034,.03,SK);ball('ft'+s,1,SK).scale.set(.115,.045,.035);cone('wr'+s,.028,.026,SK);
      const h=new G.Group();h.add(new G.Mesh(new G.SphereGeometry(1,14,10),SK));h.children[0].scale.set(.058,.038,.024);const pl=new G.Mesh(new G.SphereGeometry(1,14,10),palmMat);pl.scale.set(.05,.032,.016);pl.position.z=-.013;h.add(pl);const th=new G.Mesh(new G.SphereGeometry(1,10,8),SK);th.scale.set(.034,.014,.014);th.position.set(.0,s=='L'?-.042:.042,0);h.add(th);h.traverse(x=>x.castShadow=true);g.add(h);b['hd'+s]=h}
    const round=(sx,sy,sz)=>{const q=new G.CapsuleGeometry(1,.7,8,20);q.rotateX(Math.PI/2);q.scale(sx,sy,sz/1.35);return q};
    add('chest',round(.115,.178,.235),GI);add('waist',round(.108,.148,.15),GI);add('pelv',round(.118,.155,.125),GI);
    add('belt',new G.CylinderGeometry(1,1,.045,24,1).rotateX(Math.PI/2),mat(belt)).scale.set(.123,.16,1);const knot=add('knot',new G.BoxGeometry(.03,.07,.05),mat(belt));for(const y of[-1,1]){const e=new G.Mesh(new G.BoxGeometry(.014,.03,.17),knot.material);e.position.set(.012,y*.028,-.1);e.rotation.x=y*.2;knot.add(e)}
    // lapels, so the front of the body reads at a glance
    const LP=new G.MeshStandardMaterial({color:new G.Color(gi).multiplyScalar(.78),roughness:.9}),lp=new G.Group();for(const y of[-1,1]){const e=new G.Mesh(new G.BoxGeometry(.02,.034,.36),LP);e.position.set(.108,y*.046,.2);e.rotation.x=y*.26;e.rotation.y=-.08;lp.add(e)}g.add(lp);b.lapel=lp;
    cone('neck',.05,.046,SK);const hd=new G.Group(),sk=new G.Mesh(new G.SphereGeometry(1,20,16),SK);sk.scale.set(.095,.08,.115);const hr=new G.Mesh(new G.SphereGeometry(1,20,16,0,7,0,1.75),mat(hair));hr.rotation.x=Math.PI/2;hr.geometry.rotateZ(0);hr.scale.set(.102,.12,.088);hr.rotation.set(Math.PI/2,0,0);hr.position.set(-.016,0,.014);const no=new G.Mesh(new G.SphereGeometry(.017,10,8),SK);no.position.set(.095,0,-.012);hd.add(sk,hr,no);hd.traverse(x=>x.castShadow=true);g.add(hd);b.head=hd;scene.add(g);return{b,GI,HI}};
  fig={T:make(0xf7f6f2,0x17171a,0x2a211c),U:make(0x2f62c4,0x17171a,0x4a2c18)}}
const Z=()=>new V(0,0,1),qz=(d)=>new G.Quaternion().setFromUnitVectors(Z(),d);
const seg=(m,a,b,x=1)=>{const d=b.clone().sub(a),l=d.length()||.001;m.position.copy(a);m.quaternion.copy(qz(d.divideScalar(l)));m.scale.set(1,1,l*x)};
const basis=(x,z)=>{const X=x.clone().normalize(),Zz=z.clone().addScaledVector(X,-z.dot(X)).normalize(),Y=Zz.clone().cross(X);return new G.Quaternion().setFromRotationMatrix(new G.Matrix4().makeBasis(X,Y,Zz))};
function dress(f,J,hl,palms){const b=f.b,QM=new G.Quaternion().setFromRotationMatrix(J.M),QC=new G.Quaternion().setFromRotationMatrix(J.C);
  const on=(n,y)=>b[n].material=y?f.HI:f.GI;
  for(const s of'LR'){const k=J['kne'+s],a=J['ank'+s],h=J['hip'+s],S=J['s'+s],e=J['elb'+s],w=J['wri'+s];
    seg(b['th'+s],h,k);seg(b['sh'+s],k,k.clone().lerp(a,.86));seg(b['an'+s],k.clone().lerp(a,.82),a);b['kn'+s].position.copy(k);b['hp'+s].position.copy(h);
    const sd=a.clone().sub(k).normalize(),fw=J['pok'+s].clone();fw.addScaledVector(sd,-fw.dot(sd));if(fw.lengthSq()<1e-3)fw.set(1,0,0).applyMatrix4(J.M);fw.normalize();const bf=new V(1,0,0).applyMatrix4(J.M);if(a.z<.16&&sd.z<-.45){fw.lerp(bf,.6);fw.z=0}else fw.addScaledVector(sd,.35);fw.normalize();
    b['ft'+s].position.copy(a).addScaledVector(fw,.06).addScaledVector(sd,a.z<.16&&sd.z<-.45?.035:.015);b['ft'+s].quaternion.copy(basis(fw,sd.clone().negate()));if(b['ft'+s].position.z<.036)b['ft'+s].position.z=.036;
    seg(b['ua'+s],S,e);seg(b['fa'+s],e,e.clone().lerp(w,.84));seg(b['wr'+s],e.clone().lerp(w,.8),w);b['el'+s].position.copy(e);b['so'+s].position.copy(S);
    const fd=w.clone().sub(e).normalize(),H=b['hd'+s];H.position.copy(w).addScaledVector(fd,.035);const pm=palms?palms[s=='R'?0:1]:0;
    // palms: -1 = palm down (back of the hand up), 1 = palm up
    H.quaternion.copy(basis(fd,pm?new V(0,0,-pm):new V(s=='L'?0:0,s=='L'?1:-1,.6).applyMatrix4(J.C)));H.children[1].visible=!!pm;H.scale.setScalar(pm?1.35:1);
    const ar=hl=='arms'||hl=='arm'+s,lg=hl=='legs'||hl=='leg'+s;for(const n of['ua','fa','el'])on(n+s,ar);for(const n of['th','sh','kn'])on(n+s,lg)}
  on('pelv',hl=='hips');on('hpL',hl=='hips'||hl=='legs'||hl=='legL');on('hpR',hl=='hips'||hl=='legs'||hl=='legR');
  b.pelv.position.copy(J.p([0,0,.0]));b.pelv.quaternion.copy(QM);b.waist.position.copy(J.c([0,0,.02]));b.waist.quaternion.copy(QC);b.chest.position.copy(J.c([0,0,.22]));b.chest.quaternion.copy(QC);b.lapel.position.copy(J.O);b.lapel.quaternion.copy(QC);
  b.belt.position.copy(J.p([0,0,.085]));b.belt.quaternion.copy(QM);b.knot.position.copy(J.p([.128,0,.08]));b.knot.quaternion.copy(QM);
  seg(b.neck,J.c([0,0,.36]),J.neck.clone().lerp(J.head,.6));b.head.position.copy(J.head);b.head.quaternion.setFromRotationMatrix(J.H)}
function draw(cv,id,t,view={}){if(!R)init();const m=M[id],w=cv.width,h=cv.height,{T,U}=pose(id,t);if(R.domElement.width!=w||R.domElement.height!=h)R.setSize(w,h,false);
  // the armlocks mark Uke's locked arm, the rest mark what Tori uses
  const lockU={'ude-hishigi-juji-gatame':'armR','ude-hishigi-ude-gatame':'armL','ude-hishigi-hiza-gatame':'armR','ude-hishigi-waki-gatame':'armR','ude-hishigi-hara-gatame':'armR','ude-garami':'armL'}[id];
  dress(fig.T,T,lockU?(id.includes('hiza')?'legL':''):m.hl,m.palms);dress(fig.U,U,lockU||'');
  const [az,el]=m.cam||[112,16],sway=m.still?Math.sin(t/dur(id)*Math.PI*2)*(m.close?8:20):0,a=(az+sway+(view.az||0))*rad,e=Math.max(3,Math.min(88,el+(view.el||0)))*rad;
  const c=m.mid?v([m.mid[0],m.mid[1],m.mz||.25]):m.still?v([.2,.2,m.mz||.2]):v([0,0,m.cz||.74]);if(!m.still){const q=T.pel.clone().add(U.pel).multiplyScalar(.5);c.x=q.x*.9;c.y=q.y*.9}
  const asp=w/h,dist=(m.still?5.2:6.1)*(m.zoom||(m.still?1:.9))*(asp<1.15?1.15/asp:1);cam.aspect=asp;cam.updateProjectionMatrix();cam.position.set(c.x+Math.cos(a)*Math.cos(e)*dist,c.y+Math.sin(a)*Math.cos(e)*dist,c.z+Math.sin(e)*dist);cam.lookAt(c);
  R.render(scene,cam);const g=cv.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(R.domElement,0,0)}
// used while editing the moves: how far hands and feet miss their grips, and bodies passing through each other
function check(id){if(!R)init();const o={};const D=dur(id)-.9;for(let t=0;t<=D;t+=.05){const{T,U}=pose(id,t);for(const[n,J]of[['T',T],['U',U]])for(const k of['lh','rh','lf','rf']){const s=J.s,near=s.u>.9?s.kb[k]:s.u<.1?s.ka[k]:null;if(near&&typeof near[0]=='string'&&J['err'+k]>.07)o[n+k]=[Math.max(o[n+k]?.[0]||0,+J['err'+k].toFixed(2)),+t.toFixed(2)]}
    let d=9;for(const a of[0,.2,.4])for(const b of[0,.2,.4]){d=Math.min(d,T.c([0,0,a-.1]).distanceTo(U.c([0,0,b-.1])))}if(d<.18&&(!o.hit||d<o.hit[0]))o.hit=[+d.toFixed(2),+t.toFixed(2)]}return o}
window.MOVES={M,draw,dur,check,key:id=>M[id].kf,cap:id=>M[id].cap||''};
}
