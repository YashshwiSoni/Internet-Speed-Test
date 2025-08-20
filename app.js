const abttn = document.getElementById("checkbttn");
const amsgbox = document.getElementById("msg");
const amsgnote = document.getElementById("msgnote");
const downloadNeedle = document.getElementById("downneedle");
const uploadNeedle = document.getElementById("upneedle");
const aDownloadresult = document.getElementById("resultDownload");
const aUploadresult = document.getElementById("resultUpload");
const astrtbox = document.getElementById("strtbox");
const aupinputbox = document.getElementById("upinputbox");
const adowninputbox = document.getElementById("downinputbox");
const amain = document.querySelector("main");

abttn.addEventListener("click",function(){
 let loding = 1;
 let needleinitial = -120;
 let movedirection = 1;
 amsgbox.style.display = "block";
 aupinputbox.style.display = "none";
 adowninputbox.style.display = "none";
 astrtbox.style.display = "none";
 amain.style.filter = "none";
 amain.style.pointerEvents = "auto";

 const testingtime = setInterval(() => {
   amsgnote.innerText = `Testing${'.'.repeat(loding)}`;
   loding++; 

   if(loding >5){
     loding = 1;
   }

 }, 400);

   const needlemove = setInterval(() => {
    needleinitial += movedirection*10;
    if(needleinitial>=120 || needleinitial<=-120){
        movedirection *=-1;
    }
    downloadNeedle.style.transform = `rotate(${needleinitial}deg)`;
    uploadNeedle.style.transform = `rotate(${needleinitial}deg)`;
   }, 80);



    setTimeout(() => {
        
        clearInterval(testingtime);
        clearInterval(needlemove);

        amsgbox.style.display = "none";
         aupinputbox.style.display = "block";
         adowninputbox.style.display = "block";

        const downloadSpeed = Math.random()*600 ;
        const uploadSpeed = Math.random()*300 ;
        aDownloadresult.innerText = `${downloadSpeed.toFixed(2)} Mbps`;
        aUploadresult.innerText = `${uploadSpeed.toFixed(2)} Mbps`;

        let resultdownloadangle = speedToPinAngle(downloadSpeed);
        downloadNeedle.style.transition = "transform 1s ease-in-out"
        downloadNeedle.style.transform = `rotate(${resultdownloadangle}deg)`;
        
        let resultuploadangle = speedToPinAngle(uploadSpeed);
        uploadNeedle.style.transition = "transform 1s ease-in-out"
        uploadNeedle.style.transform = `rotate(${resultuploadangle}deg)`;

       
    }, 5000);
    
});

function speedToPinAngle(speed){
    const speesEqualAngle = [{speed: 0, angle:-120}, {speed: 5, angle:-89.5}, {speed: 10, angle:-59}, {speed: 50, angle:-28.5}, {speed: 100, angle:2}, {speed: 250, angle:32.5}, {speed: 500, angle:63}, {speed: 750, angle:93.5}, {speed: 1000, angle:124},  ]
    
    const speedoutput = Math.min(Math.max(speed,0),1000);

    for(let i=0; i<speesEqualAngle.length; i++){
        const current = speesEqualAngle[i];
        const next = speesEqualAngle[i+1];

        if(speedoutput >= current.speed && speedoutput <= next.speed){
          const percent = (speedoutput - current.speed)/(next.speed - current.speed);
          const angleoutput = current.angle + percent*(next.angle - current.angle);
          return angleoutput;
        }
    }
}