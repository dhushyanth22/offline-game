const wall=(x,y,w,h)=>({x,y,w,h});
export const level01={
  id:"story01-level01",name:"THE AWAKENING",width:1600,height:1200,
  spawn:{x:150,y:150},exit:{x:1510,y:1080},
  rooms:[
    {name:"WAKING ROOM",x:32,y:32,w:500,h:300},
    {name:"STORAGE ROOM",x:32,y:364,w:500,h:300},
    {name:"SECURITY CORRIDOR",x:564,y:32,w:1004,h:300},
    {name:"GUARD ROOM",x:564,y:364,w:480,h:300},
    {name:"ELECTRICAL ROOM",x:564,y:696,w:480,h:472},
    {name:"ESCAPE CORRIDOR",x:1076,y:364,w:492,h:804}
  ],
  walls:[
    wall(0,0,1600,28),wall(0,0,28,1200),wall(1572,0,28,1200),wall(0,1172,1600,28),
    wall(532,28,28,105),wall(532,210,28,155),wall(28,332,210,28),wall(330,332,230,28),
    wall(28,664,210,28),wall(330,664,230,28),wall(560,332,28,145),wall(560,560,28,136),
    wall(1044,332,28,140),wall(1044,555,28,141),wall(1044,696,140,28),wall(1330,696,242,28),
    wall(560,668,28,130),wall(560,1040,28,132),wall(1044,696,28,110),wall(1044,880,28,288),
    wall(1072,332,180,28),wall(1320,332,252,28)
  ],
  props:[
    {x:90,y:90,w:105,h:55,label:"METAL BED"},{x:260,y:100,w:75,h:45,label:"OLD DESK"},
    {x:395,y:90,w:90,h:60,label:"BROKEN PC"},{x:85,y:430,w:65,h:70,label:"CRATES"},
    {x:210,y:450,w:95,h:55,label:"SHELVES"},{x:400,y:420,w:70,h:90,label:"LOCKER"},
    {x:680,y:100,w:150,h:45,label:"SECURITY DESK"},{x:1260,y:100,w:130,h:65,label:"SERVER RACK"},
    {x:660,y:420,w:110,h:70,label:"GUARD DESK"},{x:850,y:510,w:100,h:60,label:"CABINET"},
    {x:650,y:820,w:120,h:80,label:"GENERATOR"},{x:850,y:950,w:110,h:65,label:"FUSE BOX"},
    {x:1200,y:480,w:100,h:65,label:"STORAGE"},{x:1370,y:900,w:95,h:65,label:"PIPE STACK"}
  ],
  key:{x:450,y:580},chip:{x:280,y:600},panel:{x:910,y:1010},camera:{x:1120,y:190,angle:Math.PI/2,enabled:true},
  guardRoute:[{x:700,y:500},{x:940,y:500},{x:940,y:610},{x:690,y:610}],
  shadows:[{x:30,y:30,w:190,h:130},{x:1250,y:920,w:300,h:245}]
};
