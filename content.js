const rejectTexts =[
    "reject",
    "decline",
    "reddet",
    "kabul etme",
    "disagree",
    "refuse",
    "necessary only",
    "essential only",
    "only necessary"
];
const acceptTexts =[
    "accept",
    "agree",
    "allow",
    "kabul"
];
const knownSelectors =[
    "#onetrust-reject-all-handler",
    "[data-action*='reject']",
    "[data-testid*='reject']",
    "[aria-label*='reject']",
];

function showInfoBox(message){
  const box = document.createElement("div");
    box.innerText = message;

  box.style.position = "fixed";
  box.style.bottom = "20px";
  box.style.right = "20px";
  box.style.background = "rgba(0,0,0,0.8)";
  box.style.color = "white";
  box.style.padding = "10px 14px";
  box.style.borderRadius = "8px";
  box.style.fontSize = "14px";
  box.style.zIndex = "999999";
  box.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";

  document.body.appendChild(box);

setTimeout(() =>  box.remove() , 3000);
}

function scoreButton(btn){
    let score = 0;
    const text = (btn.innerText || "").toLowerCase();
    const aria = (btn.getAttribute("aria-label") || "").toLowerCase();
    const id = (btn.id || "").toLowerCase();
    const cls = (btn.className || "").toLowerCase();

    rejectTexts.forEach(word =>{
        if(text.includes(word)) score +=5;
        if(aria.includes(word)) score +=4;
        if(id.includes(word) || cls.includes(word)) score +=4;
            });
    
    acceptTexts.forEach(word =>{
        if(text.includes(word) || aria.includes(word)) score -=100; 
             });        
  return score;              
}

function findRejectButton(){
        const button = document.querySelectorAll("button, a");
        let bestbtn = null;
        let bestscore = 0;
    
        button.forEach(btn =>{
        const score = scoreButton(btn);
        if(score > bestscore) bestscore =score, bestbtn = btn;
        });
   return bestbtn;
}

function rejectcookies(){
    for(const selector of knownSelectors){
        const btn = document.querySelector(selector);
            if(btn){
                btn.click();
                console.log("Cookie Reject", selector);
                showInfoBox("Cookie Reject");
                return true;
             }    
    }   
    const bestbtn = findRejectButton();
    if(bestbtn){
        bestbtn.click();
                console.log("Cookie Reject", bestbtn.innerText);
                showInfoBox("Cookie Reject");
                return true;
     }
return false;
}
const observer = new MutationObserver(() => {
  if (rejectcookies()) {
    observer.disconnect(); // işi bitince dur
  }
});

function startObserver() {
  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  } else {
    setTimeout(startObserver, 100);
  }
}

startObserver();

console.log("🚀 Auto Cookie Reject YÜKLENDİ:", location.hostname);

//setTimeout(code, delay)
