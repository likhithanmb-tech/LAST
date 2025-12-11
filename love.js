function calculate()
{
    const name1=document.getElementById("name1").value;
     const name2=document.getElementById("name2").value;
if(name1===""||name2===""){
    document.getElementById("result").innerText="Please enter names";
    return;
}
const loveScore = Math.floor(Math.random()*101);
let message = "";
if(loveScore>80){
    message = 'Soulmates!❤️';
}else if(loveScore>60){
    message = '$(loveScore)%-Great Match';
}else if(loveScore>40){
     message = '$(loveScore)%-Worth a Shot';
}else{
     message = '$(loveScore)%-Just Friends😒';
}
document.getElementById("result").innerText = message;
}