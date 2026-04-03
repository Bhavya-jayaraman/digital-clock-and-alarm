
function show_time(){
    let now=new Date();
    let hours=String(now.getHours()).padStart(2,"0");
    let minutes=String(now.getMinutes()).padStart(2,"0");
    let seconds=String(now.getSeconds()).padStart(2,"0");
    let currenttime=hours+":"+minutes+":"+seconds;
    document.getElementById("timing").innerText=currenttime;
    if(alarm!==null){
      if(alarm===hours+":"+minutes){
      let sound=document.getElementById("alarmsound");
      sound.currenttime=0;
      sound.play();
      document.getElementById("alarmstatus").innerText="alarm ringing";
      alarm=null;
      }
    }
}

function setting_alarm(){
    let input=document.getElementById("alarmtime").value;
    if(input===""){
    alert("select the alarm time");
    return;
    }
    alarm=input;
    let status = document.getElementById("alarmstatus");
    status.style.display="block";
    status.innerText = "Alarm set for " + alarm;
}
function color_change(){
    document.body.classList.toggle("dark");
}
setInterval(show_time,1000);
show_time();