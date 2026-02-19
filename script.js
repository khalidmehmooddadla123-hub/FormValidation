
const form = document.getElementById("registrationForm");
const fields = ["fullName","email","password","confirmPassword","number"];

let focusStart={}, focusTime={}, changes={};
let submissions=0, totalErrors=0, totalChanges=0;

fields.forEach(f=>{
focusTime[f]=0;
changes[f]=0;

const input=document.getElementById(f);

input.addEventListener("focus",()=>{
focusStart[f]=Date.now();
log(`Focused on ${f}`,"focus");
});

input.addEventListener("blur",()=>{
if(focusStart[f]){
focusTime[f]+=Math.floor((Date.now()-focusStart[f])/1000);
document.getElementById(f+"Time").textContent=focusTime[f]+"s";
updateTotalFocus();
log(`Left ${f}`,"blur");
}
});

input.addEventListener("input",()=>{
changes[f]++;
totalChanges++;
document.getElementById(f+"Changes").textContent=changes[f];
document.getElementById("changes").textContent=totalChanges;
log(`Changed ${f} text`,"input");
});
});

function updateTotalFocus(){
const total=Object.values(focusTime).reduce((a,b)=>a+b,0);
document.getElementById("focusTime").textContent=total+"s";
}

function validate(){
totalErrors=0;

if(fullName.value.trim().length<3){toggleError("fullName",true);}else toggleError("fullName",false);
if(!/\S+@\S+\.\S+/.test(email.value)){toggleError("email",true);}else toggleError("email",false);
if(password.value.length<8){toggleError("password",true);}else toggleError("password",false);
if(password.value!==confirmPassword.value){toggleError("confirmPassword",true);}else toggleError("confirmPassword",false);
if(!/^\d{10}$/.test(number.value)){toggleError("number",true);}else toggleError("number",false);

document.getElementById("errors").textContent=totalErrors;
return totalErrors===0;
}

function toggleError(field,condition){
const err=document.getElementById(field+"Error");
if(condition){err.classList.remove("hidden");totalErrors++;}
else{err.classList.add("hidden");}
}

form.addEventListener("submit",e=>{
e.preventDefault();
submissions++;
document.getElementById("submissions").textContent=submissions;

if(validate()){
submissionType.textContent="Successful Submission";
submissionType.className="text-green-600 font-semibold";
log("Form submitted successfully","success");
}else{
submissionType.textContent="Failed Submission";
submissionType.className="text-red-600 font-semibold";
log("Form submission failed","error");
}
});

function log(message,type){
const li=document.createElement("li");
const date=new Date().toLocaleString();
let icon="fa-circle text-gray-400";
if(type==="focus") icon="fa-eye text-blue-500";
if(type==="blur") icon="fa-arrow-right text-gray-500";
if(type==="input") icon="fa-keyboard text-yellow-500";
if(type==="success") icon="fa-check-circle text-green-600";
if(type==="error") icon="fa-xmark-circle text-red-600";
li.innerHTML=`<i class="fa-solid ${icon} mr-1"></i>${message}<span class="text-gray-400 text-[10px] ml-1">(${date})</span>`;
activityLog.prepend(li);
}

clearData.addEventListener("click",()=>{
fields.forEach(f=>{
focusTime[f]=0;
changes[f]=0;
document.getElementById(f+"Time").textContent="0s";
document.getElementById(f+"Changes").textContent="0";
});
totalChanges=0;totalErrors=0;submissions=0;
document.getElementById("focusTime").textContent="0s";
document.getElementById("changes").textContent="0";
document.getElementById("errors").textContent="0";
document.getElementById("submissions").textContent="0";
submissionType.textContent="None";
activityLog.innerHTML="";
});
