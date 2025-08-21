function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5qfVCG3lgYK":
        Script1();
        break;
      case "6FLxruyjoSP":
        Script2();
        break;
      case "6V7UiX2oIm8":
        Script3();
        break;
      case "66fnzeEFv9b":
        Script4();
        break;
      case "6RwdJjFBuE3":
        Script5();
        break;
      case "5XSs9T4JC8D":
        Script6();
        break;
      case "5zfFghuoOwi":
        Script7();
        break;
      case "6aYiKJ9XOfi":
        Script8();
        break;
      case "61TXp5IX6pa":
        Script9();
        break;
      case "6e1GiDIJ34j":
        Script10();
        break;
      case "5qjoW9nq0o3":
        Script11();
        break;
      case "6TPyEQNNzpO":
        Script12();
        break;
      case "5iL3tkVSg59":
        Script13();
        break;
      case "5egsr1VID8v":
        Script14();
        break;
      case "6EaAK5eHc76":
        Script15();
        break;
      case "6YWpkvEqAZz":
        Script16();
        break;
      case "6ZEOnO0OSJs":
        Script17();
        break;
      case "5sOd8MleoPW":
        Script18();
        break;
      case "5gfF398RSNK":
        Script19();
        break;
      case "6iiC0K6ruUP":
        Script20();
        break;
      case "5nkUzA5ieGh":
        Script21();
        break;
      case "6KVvt3biJ91":
        Script22();
        break;
      case "5rP8fDankjd":
        Script23();
        break;
      case "63MJLby8mik":
        Script24();
        break;
      case "6gyJwGpiUJT":
        Script25();
        break;
      case "6Guci35dGQT":
        Script26();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('5yet09A6lJZ');
const duration = 750;
const easing = 'ease-out';
const id = '6qv9xEzdlpP';
const floatAmount = 5;
player.addForTriggers(
id,
target.animate(
[ {translate: `0 -${floatAmount}px` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('638Pjc3BfaA');
const duration = 750;
const easing = 'ease-out';
const id = '6Kn0ZeKA7Ck';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('638Pjc3BfaA');
const duration = 750;
const easing = 'ease-out';
const id = '6Kn0ZeKA7Ck_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('66zhkkqVl5s');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  player.once(() => {
const target = object('68cXwFkRw25');
const duration = 10000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  const target = object('6c4MWzRBADl');
const duration = 750;
const easing = 'ease-out';
const id = '5g8JN4QOp6B';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6c4MWzRBADl');
const duration = 750;
const easing = 'ease-out';
const id = '5g8JN4QOp6B_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  player.once(() => {
const target = object('5phEtblZJGG');
const duration = 10000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script9 = function()
{
  const target = object('5sJvvD5lm7W');
const duration = 750;
const easing = 'ease-out';
const id = '6Tb1Il4Igem';
const teeterAmount = 4;
player.addForTriggers(
id,
target.animate(
[ {rotate: '0deg' }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: `${teeterAmount}deg` }, 
{rotate: `-${teeterAmount}deg` }, 
{rotate: '0deg' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  player.once(() => {
const target = object('6FcqINbWht9');
const duration = 10000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script11 = function()
{
  player.once(() => {
const target = object('6pQJdNVSREQ');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script12 = function()
{
  player.once(() => {
const target = object('61B04sNBJjl');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6RA27b78I3T';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script13 = function()
{
  const target = object('5gsfO00Mqja');
const duration = 750;
const easing = 'ease-out';
const id = '5nMulvaABwi';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('5gsfO00Mqja');
const duration = 750;
const easing = 'ease-out';
const id = '5nMulvaABwi_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  player.once(() => {
const target = object('6rLSrCXVizE');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6ij9JJrHf4a';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script16 = function()
{
  player.once(() => {
const target = object('5jT0EGLxVah');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6ij9JJrHf4a';
const growAmount = 0.1;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script17 = function()
{
  const target = object('5uHI6rnWd3P');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  const target = object('6U8hN0iCdPl');
const duration = 6000;
const easing = 'ease-in-out';
const id = '5eDD2E8Mqcq';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script19 = function()
{
  const target = object('5wcsga6dspA');
const duration = 6000;
const easing = 'ease-in-out';
const id = '638hzOFNpfv';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  const target = object('6jptjE2QVgH');
const duration = 6000;
const easing = 'ease-in-out';
const id = '6C5U7A2Cfaz';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
