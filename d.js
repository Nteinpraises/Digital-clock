const hEl=document.getElementById("hour");
const mEl=document.getElementById("minutes");
const sEl=document.getElementById("seconds");
const apEl=document.getElementById("ampm");

function cl(params) {
    let h=new Date().getHours()
    let m=new Date().getMinutes()
    let s=new Date().getSeconds()
    let ap= "AM"
    if(h>12){
        h=h-12
        ap="PM"
    }

    h=h<10 ? "0"+ h:h;
    m=m<10 ? "0"+ m:m;
    s=s<10 ? "0"+ s:s;
     
    hEl.innerText=h;
    mEl.innerText=m;
    sEl.innerText=s;
    apEl.innerText=ap;
    setTimeout(() => {
        cl()
    }, 1000);
}

cl()