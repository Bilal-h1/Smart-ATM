const USER_PIN = "1234";
const ADMIN_PIN = "9999";

let atmNotes = JSON.parse(localStorage.getItem("atmNotes")) || {5000:5,1000:10,500:10,100:20,50:20,20:30,10:50};

function login() {
  const pin = document.getElementById("pin").value;
  if(pin===USER_PIN){localStorage.setItem("loggedIn","user");window.location.href="atm.html";}
  else document.getElementById("result").innerText="❌ Wrong PIN";
}
function adminLogin() {
  const pin = document.getElementById("pin").value;
  if(pin===ADMIN_PIN){localStorage.setItem("loggedIn","admin");window.location.href="admin.html";}
  else document.getElementById("result").innerText="❌ Wrong Admin PIN";
}
function logout(){ localStorage.removeItem("loggedIn"); window.location.href="index.html"; }

function dispenseCash() {
  const amount = parseInt(document.getElementById("amount").value);
  const result = document.getElementById("result");
  if(isNaN(amount)||amount<=0){ result.innerHTML="❌ Invalid amount"; return; }
  if(amount%10!==0){ result.innerHTML="❌ Amount not dispensable"; return; }

  const denoms=[5000,1000,500,100,50,20,10];
  let remaining=amount; let used={};

  for(let d of denoms){
    used[d]=Math.min(Math.floor(remaining/d), atmNotes[d]);
    remaining-=used[d]*d;
  }

  if(remaining!==0){ result.innerHTML="❌ ATM has insufficient notes"; return; }

  for(let d of denoms) atmNotes[d]-=used[d];
  localStorage.setItem("atmNotes", JSON.stringify(atmNotes));

  let output="<h3>💵 Dispensed Notes</h3><div class='notes'>";
  let totalNotes=0;
  for(let d of denoms){ if(used[d]>0){ output+=`<div class='note-card'>Rs ${d}<br>× ${used[d]}</div>`; totalNotes+=used[d];}}
  output+="</div><hr><strong>Total notes: "+totalNotes+"</strong>";
  result.innerHTML=output;

  saveTransaction(amount); loadHistory();
}

function saveTransaction(amount){
  let h=JSON.parse(localStorage.getItem("history"))||[];
  h.unshift({amount,time:new Date().toLocaleString()});
  h=h.slice(0,5);
  localStorage.setItem("history",JSON.stringify(h));
}
function loadHistory(){
  const hDiv=document.getElementById("history");
  if(!hDiv) return;
  hDiv.innerHTML="";
  (JSON.parse(localStorage.getItem("history"))||[]).forEach(t=>{ hDiv.innerHTML+=`<div class='history-item'>Rs ${t.amount}<br>${t.time}</div>`;});
}

function refillATM(){
  atmNotes={5000:+n5000.value||0,1000:+n1000.value||0,500:+n500.value||0,100:+n100.value||0,50:+n50.value||0,20:+n20.value||0,10:+n10.value||0};
  localStorage.setItem("atmNotes",JSON.stringify(atmNotes));
  document.getElementById("result").innerText="✅ ATM Refilled";
}

function toggleDarkMode(){ document.body.classList.toggle("dark"); }

loadHistory();