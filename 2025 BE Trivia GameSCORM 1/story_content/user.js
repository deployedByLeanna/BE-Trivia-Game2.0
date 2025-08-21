window.InitUserScripts = function()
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
window.Script21 = function()
{
  if(void 0===window.stenciltimerloaded){var e=GetPlayer(),t="https://cluelabs.com/stencil/display/widget-timer-display?v=1754685981&chart=NDQ3fDUyODd8NDEwY2M4YzJjYzA0Y2M1NzFiNDRiMjlkMmIxN2ZiYmI";(xhttp=new XMLHttpRequest).onreadystatechange=function(){if(4==this.readyState){if(""!=this.responseText&&200==this.status){var t=this.responseText,a=document.getElementsByTagName("head")[0],n=document.createElement("script");a.appendChild(n),n.appendChild(document.createTextNode(t))}window.stenciltimerloaded=!0,e.SetVar("stencilrendered",parseInt(e.GetVar("stencilrendered"))+1)}},xhttp.open("GET",t,!0),xhttp.send()}
		
}

window.Script22 = function()
{
  TimerStart();
}

window.Script23 = function()
{
  TimerStop();
}

window.Script24 = function()
{
  var player = GetPlayer();
var textValue = player.GetVar("timerUnformatted"); // Get the text variable
var numberValue = parseFloat(textValue); // Convert text to number
player.SetVar("PlayerScore", numberValue); // Set the number variable

}

window.Script25 = function()
{
  var player=GetPlayer(),xhttp=new XMLHttpRequest,targlink="https://cluelabs.com/stencil/display/widget-table-save-row?chart=MTk5OXw1Mjg3fDc1OTg3NWQ5NDM0ZWQ3ZmFkMWUyMTY4ZjAzMzgxMWFm";targlink=targlink+"&newnum="+encodeURIComponent(parseFloat(player.GetVar("PlayerScore")))+"&newtext="+encodeURIComponent(player.GetVar("PlayerName")),xhttp.onreadystatechange=function(){4==this.readyState&&200==this.status&&player.SetVar("stencilrendered",parseInt(player.GetVar("stencilrendered"))+1)},xhttp.open("GET",targlink,!0),xhttp.send();
		
}

window.Script26 = function()
{
  TimerReset();
}

};
