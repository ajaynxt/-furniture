const themes = [
  {name:"Natural Oak",accent:"#9B6B43",soft:"#D6C0AB"},
  {name:"Muted Clay",accent:"#A56E59",soft:"#D9BBB0"},
  {name:"Deep Olive",accent:"#606A4E",soft:"#C5CAB8"},
  {name:"Stone Blue",accent:"#5C6E7D",soft:"#BFC9D1"},
  {name:"Graphite Gold",accent:"#8F7445",soft:"#D2C4A7"},
  {name:"Forest",accent:"#4E705A",soft:"#BDCEC2"},
  {name:"Walnut",accent:"#704E3A",soft:"#CAB8AC"},
  {name:"Dusty Plum",accent:"#745D6D",soft:"#C8BBC3"}
];

const fonts = [
  "Manrope",
  "Cormorant Garamond",
  "Playfair Display",
  "Bodoni Moda",
  "DM Serif Display",
  "Prata"
];

const layouts = {
  "L-Shaped":{
    image:"https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1500&q=88",
    title:"Efficient flow with open space.",
    description:"A practical layout that keeps two adjoining walls active while leaving the centre open for dining or movement.",
    best:"Small to medium rooms",
    zones:"2 connected walls",
    option:"Dining or breakfast counter"
  },
  "U-Shaped":{
    image:"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1500&q=88",
    title:"More storage around every turn.",
    description:"Three active sides create generous worktop and storage space for frequent cooking and organised zones.",
    best:"Medium to large rooms",
    zones:"3 connected work walls",
    option:"Maximum closed storage"
  },
  "Parallel":{
    image:"https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1500&q=88",
    title:"Two clean, efficient runs.",
    description:"Opposing counters create a focused cooking corridor with clear separation between preparation and washing.",
    best:"Long narrow rooms",
    zones:"2 parallel counters",
    option:"High workflow efficiency"
  },
  "Island":{
    image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=88",
    title:"A kitchen built around gathering.",
    description:"The central island adds preparation, storage and social space while making the kitchen the heart of the room.",
    best:"Large open-plan rooms",
    zones:"Perimeter plus central island",
    option:"Seating and appliance integration"
  },
  "Straight":{
    image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1500&q=88",
    title:"Everything on one clear line.",
    description:"A compact single-wall solution that keeps essentials organised without taking over the room.",
    best:"Studios and compact homes",
    zones:"1 continuous work wall",
    option:"Minimal footprint"
  }
};

const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

let themeIndex = 0;
let fontIndex = 0;
let colourLocked = false;
let fontLocked = false;
let selectedMode = "light";
let selectedRoom = "Kitchen";
let selectedFinish = "Natural Oak";
let selectedCountertop = "Light Quartz";

const themeSwatches = document.getElementById("themeSwatches");
const customColour = document.getElementById("customColour");
const customHex = document.getElementById("customHex");
const fontSelect = document.getElementById("fontSelect");
const colourStatus = document.getElementById("colourStatus");
const fontStatus = document.getElementById("fontStatus");
const modeStatus = document.getElementById("modeStatus");
const lockColour = document.getElementById("lockColour");
const lockFont = document.getElementById("lockFont");
const lockBoth = document.getElementById("lockBoth");
const resetCustomizer = document.getElementById("resetCustomizer");

function hexToRgb(hex){
  const clean = String(hex).replace("#","");
  if(!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0,2),16),
    parseInt(clean.slice(2,4),16),
    parseInt(clean.slice(4,6),16)
  ];
}

function mixWithWhite(hex,amount=.62){
  const rgb = hexToRgb(hex);
  if(!rgb) return "#D6C0AB";
  const mixed = rgb.map(v=>Math.round(v+(255-v)*amount));
  return `#${mixed.map(v=>v.toString(16).padStart(2,"0")).join("")}`;
}

function applyTheme(theme,index=-1){
  const rgb = hexToRgb(theme.accent);
  if(!rgb) return;
  root.style.setProperty("--accent",theme.accent);
  root.style.setProperty("--accent-rgb",rgb.join(","));
  root.style.setProperty("--accent-soft",theme.soft || mixWithWhite(theme.accent,.62));
  customColour.value = theme.accent;
  customHex.value = theme.accent.toUpperCase();
  document.querySelector('meta[name="theme-color"]').setAttribute("content",theme.accent);
  [...themeSwatches.children].forEach((button,i)=>button.classList.toggle("active",i===index));
}

function applyFont(font){
  root.style.setProperty("--display",`"${font}", Georgia, serif`);
  fontSelect.value = font;
}

function resolveMode(mode){
  root.dataset.mode = mode === "system" ? (systemDark.matches ? "dark" : "light") : mode;
  modeStatus.textContent = mode.charAt(0).toUpperCase()+mode.slice(1);
  document.querySelectorAll("[data-mode-value]").forEach(button=>{
    button.classList.toggle("active",button.dataset.modeValue===mode);
  });
}

function updateLockUI(){
  lockColour.classList.toggle("locked",colourLocked);
  lockFont.classList.toggle("locked",fontLocked);
  lockBoth.classList.toggle("locked",colourLocked && fontLocked);
  lockColour.querySelector("b").textContent = colourLocked ? "Locked" : "Unlocked";
  lockFont.querySelector("b").textContent = fontLocked ? "Locked" : "Unlocked";
  colourStatus.textContent = colourLocked ? "Locked" : reducedMotion ? "Manual" : "Auto · 3 sec";
  fontStatus.textContent = fontLocked ? "Locked" : reducedMotion ? "Manual" : "Auto · 3 sec";
  lockBoth.textContent = colourLocked && fontLocked ? "Unlock Both" : "Lock Both";
}

themes.forEach((theme,index)=>{
  const button = document.createElement("button");
  button.type = "button";
  button.style.setProperty("--swatch",theme.accent);
  button.title = theme.name;
  button.setAttribute("aria-label",`Use ${theme.name} theme`);
  button.addEventListener("click",()=>{
    themeIndex = index;
    applyTheme(theme,index);
  });
  themeSwatches.appendChild(button);
});

applyTheme(themes[0],0);
applyFont(fonts[0]);
resolveMode("light");
updateLockUI();

if(!reducedMotion){
  setInterval(()=>{
    if(colourLocked) return;
    themeIndex=(themeIndex+1)%themes.length;
    applyTheme(themes[themeIndex],themeIndex);
  },3000);

  setInterval(()=>{
    if(fontLocked) return;
    fontIndex=(fontIndex+1)%fonts.length;
    applyFont(fonts[fontIndex]);
  },3000);
}

customColour.addEventListener("input",event=>{
  const value=event.target.value.toUpperCase();
  applyTheme({accent:value,soft:mixWithWhite(value,.62)});
});

customHex.addEventListener("change",event=>{
  let value=event.target.value.trim();
  if(!value.startsWith("#")) value=`#${value}`;
  if(hexToRgb(value)){
    value=value.toUpperCase();
    applyTheme({accent:value,soft:mixWithWhite(value,.62)});
  }else{
    event.target.value=getComputedStyle(root).getPropertyValue("--accent").trim().toUpperCase();
  }
});

fontSelect.addEventListener("change",event=>{
  fontIndex=Math.max(0,fonts.indexOf(event.target.value));
  applyFont(event.target.value);
});

lockColour.addEventListener("click",()=>{
  colourLocked=!colourLocked;
  updateLockUI();
});

lockFont.addEventListener("click",()=>{
  fontLocked=!fontLocked;
  updateLockUI();
});

lockBoth.addEventListener("click",()=>{
  const shouldLock=!(colourLocked && fontLocked);
  colourLocked=shouldLock;
  fontLocked=shouldLock;
  updateLockUI();
});

document.querySelectorAll("[data-mode-value]").forEach(button=>{
  button.addEventListener("click",()=>{
    selectedMode=button.dataset.modeValue;
    resolveMode(selectedMode);
  });
});

systemDark.addEventListener("change",()=>{
  if(selectedMode==="system") resolveMode("system");
});

resetCustomizer.addEventListener("click",()=>{
  themeIndex=0;
  fontIndex=0;
  colourLocked=false;
  fontLocked=false;
  selectedMode="light";
  applyTheme(themes[0],0);
  applyFont(fonts[0]);
  resolveMode("light");
  updateLockUI();
});

const customizer=document.querySelector(".customizer");
const customizerToggle=document.getElementById("customizerToggle");
const customizerClose=document.getElementById("customizerClose");
function setCustomizer(open){
  customizer.classList.toggle("open",open);
  customizerToggle.setAttribute("aria-expanded",String(open));
}
customizerToggle.addEventListener("click",()=>setCustomizer(!customizer.classList.contains("open")));
customizerClose.addEventListener("click",()=>setCustomizer(false));

const body=document.body;
const menuButton=document.getElementById("menuButton");
const mainNav=document.getElementById("mainNav");
menuButton.addEventListener("click",()=>{
  const open=mainNav.classList.toggle("open");
  body.classList.toggle("locked",open);
  menuButton.setAttribute("aria-expanded",String(open));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");
  body.classList.remove("locked");
  menuButton.setAttribute("aria-expanded","false");
}));

const revealItems=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window && !reducedMotion){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.1});
  revealItems.forEach(item=>observer.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add("visible"));
}

const layoutImage=document.getElementById("layoutImage");
const layoutName=document.getElementById("layoutName");
const layoutTitle=document.getElementById("layoutTitle");
const layoutDescription=document.getElementById("layoutDescription");
const layoutBest=document.getElementById("layoutBest");
const layoutZones=document.getElementById("layoutZones");
const layoutOption=document.getElementById("layoutOption");
let selectedLayout="L-Shaped";

document.querySelectorAll("[data-layout]").forEach(button=>{
  button.addEventListener("click",()=>{
    selectedLayout=button.dataset.layout;
    const data=layouts[selectedLayout];
    document.querySelectorAll("[data-layout]").forEach(item=>item.classList.toggle("active",item===button));
    layoutImage.src=data.image;
    layoutImage.alt=`${selectedLayout} modular kitchen layout`;
    layoutName.textContent=selectedLayout;
    layoutTitle.textContent=data.title;
    layoutDescription.textContent=data.description;
    layoutBest.textContent=data.best;
    layoutZones.textContent=data.zones;
    layoutOption.textContent=data.option;
  });
});

document.getElementById("planSelectedLayout").addEventListener("click",()=>{
  selectedRoom="Kitchen";
  document.getElementById("consultProject").value="Modular Kitchen";
  openDialog(consultModal);
});

const finishButtons=[...document.querySelectorAll("[data-finish]")];
const countertopSelect=document.getElementById("countertopSelect");
const selectedMaterialName=document.getElementById("selectedMaterialName");
const selectedMaterialChip=document.getElementById("selectedMaterialChip");
const materialOverlay=document.getElementById("materialOverlay");
const modalEstimateFinish=document.getElementById("modalEstimateFinish");

function updateMaterial(){
  selectedMaterialName.textContent=`${selectedFinish} + ${selectedCountertop}`;
  modalEstimateFinish.value=`${selectedFinish} + ${selectedCountertop}`;
}

finishButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    selectedFinish=button.dataset.finish;
    finishButtons.forEach(item=>item.classList.toggle("active",item===button));
    selectedMaterialChip.style.background=button.dataset.materialColor;
    materialOverlay.style.background=`${button.dataset.materialColor}22`;
    updateMaterial();
  });
});
selectedMaterialChip.style.background=finishButtons[0].dataset.materialColor;

countertopSelect.addEventListener("change",()=>{
  selectedCountertop=countertopSelect.value;
  updateMaterial();
});

document.getElementById("useMaterialChoice").addEventListener("click",()=>openDialog(estimateModal));

const estimateTable={
  Kitchen:{
    Small:{Essential:"₹2.1L – ₹3.0L",Premium:"₹2.8L – ₹4.1L",Signature:"₹4.0L – ₹6.0L"},
    Medium:{Essential:"₹3.0L – ₹4.2L",Premium:"₹4.2L – ₹6.1L",Signature:"₹5.8L – ₹8.4L"},
    Large:{Essential:"₹4.4L – ₹6.2L",Premium:"₹6.0L – ₹8.8L",Signature:"₹8.2L – ₹12.0L"}
  },
  Wardrobe:{
    Small:{Essential:"₹1.1L – ₹1.7L",Premium:"₹1.6L – ₹2.4L",Signature:"₹2.2L – ₹3.3L"},
    Medium:{Essential:"₹1.8L – ₹2.7L",Premium:"₹2.5L – ₹3.8L",Signature:"₹3.5L – ₹5.0L"},
    Large:{Essential:"₹2.8L – ₹4.0L",Premium:"₹3.8L – ₹5.6L",Signature:"₹5.2L – ₹7.5L"}
  },
  Living:{
    Small:{Essential:"₹1.3L – ₹2.0L",Premium:"₹1.9L – ₹2.9L",Signature:"₹2.7L – ₹4.0L"},
    Medium:{Essential:"₹2.2L – ₹3.2L",Premium:"₹3.0L – ₹4.5L",Signature:"₹4.2L – ₹6.2L"},
    Large:{Essential:"₹3.3L – ₹4.8L",Premium:"₹4.6L – ₹6.8L",Signature:"₹6.2L – ₹9.0L"}
  },
  Complete:{
    Small:{Essential:"₹5.0L – ₹7.2L",Premium:"₹6.8L – ₹9.8L",Signature:"₹9.2L – ₹13.5L"},
    Medium:{Essential:"₹7.5L – ₹10.5L",Premium:"₹10.0L – ₹14.5L",Signature:"₹13.5L – ₹19.5L"},
    Large:{Essential:"₹11.0L – ₹15.5L",Premium:"₹14.5L – ₹21.0L",Signature:"₹19.0L – ₹28.0L"}
  }
};

const estimateType=document.getElementById("estimateType");
const estimateSize=document.getElementById("estimateSize");
const estimateFinish=document.getElementById("estimateFinish");
const estimateValue=document.getElementById("estimateValue");

function updateEstimate(){
  estimateValue.textContent=estimateTable[estimateType.value][estimateSize.value][estimateFinish.value];
}
[estimateType,estimateSize,estimateFinish].forEach(element=>element.addEventListener("change",updateEstimate));

const projectCards=[...document.querySelectorAll("[data-project-category]")];
document.querySelectorAll("[data-project-filter]").forEach(button=>{
  button.addEventListener("click",()=>{
    const filter=button.dataset.projectFilter;
    document.querySelectorAll("[data-project-filter]").forEach(item=>item.classList.toggle("active",item===button));
    projectCards.forEach(card=>{
      card.hidden=filter!=="All"&&card.dataset.projectCategory!==filter;
    });
  });
});

const consultModal=document.getElementById("consultModal");
const consultClose=document.getElementById("consultClose");
const consultForm=document.getElementById("consultForm");
const estimateModal=document.getElementById("estimateModal");
const estimateClose=document.getElementById("estimateClose");
const projectModal=document.getElementById("projectModal");
const projectClose=document.getElementById("projectClose");
const projectModalTitle=document.getElementById("projectModalTitle");

const tomorrow=new Date();
tomorrow.setDate(tomorrow.getDate()+1);
consultForm.elements.date.min=tomorrow.toISOString().split("T")[0];
consultForm.elements.date.value=consultForm.elements.date.min;

function openDialog(dialog){
  dialog.showModal();
  body.classList.add("locked");
}
function closeDialog(dialog){
  dialog.close();
  body.classList.remove("locked");
}

document.querySelectorAll("[data-open-consult]").forEach(button=>button.addEventListener("click",()=>openDialog(consultModal)));
consultClose.addEventListener("click",()=>closeDialog(consultModal));
consultModal.addEventListener("click",event=>{if(event.target===consultModal) closeDialog(consultModal)});

document.querySelectorAll("[data-open-estimate]").forEach(button=>button.addEventListener("click",()=>{
  document.getElementById("modalEstimateType").value=
    estimateType.value==="Kitchen"?"Modular Kitchen":
    estimateType.value==="Wardrobe"?"Wardrobe":
    estimateType.value==="Living"?"Living Room Furniture":"Complete Home";
  document.getElementById("modalEstimateSize").value=
    estimateSize.value==="Small"?"Compact":estimateSize.value;
  updateEstimateWhatsApp();
  openDialog(estimateModal);
}));
estimateClose.addEventListener("click",()=>closeDialog(estimateModal));
estimateModal.addEventListener("click",event=>{if(event.target===estimateModal) closeDialog(estimateModal)});

document.querySelectorAll("[data-start-room]").forEach(button=>{
  button.addEventListener("click",()=>{
    selectedRoom=button.dataset.startRoom;
    document.getElementById("consultProject").value=
      selectedRoom==="Kitchen"?"Modular Kitchen":
      selectedRoom==="Wardrobe"?"Wardrobe":
      selectedRoom==="Living Room"?"Living Room Furniture":"Complete Home";
    openDialog(consultModal);
  });
});

document.querySelectorAll("[data-project]").forEach(button=>{
  button.addEventListener("click",()=>{
    projectModalTitle.textContent=button.dataset.project;
    const image=button.closest(".project-card").querySelector("img").src;
    projectModal.querySelector(".project-modal-media").style.backgroundImage=`url("${image}")`;
    openDialog(projectModal);
  });
});
projectClose.addEventListener("click",()=>closeDialog(projectModal));
projectModal.addEventListener("click",event=>{if(event.target===projectModal) closeDialog(projectModal)});

document.querySelectorAll("[data-open-visit]").forEach(button=>button.addEventListener("click",()=>{
  window.open(`https://wa.me/919929562585?text=${encodeURIComponent("Hello Ajay, I am viewing the CasaForma Living demo. I want an experience-studio visit booking feature.")}`,"_blank","noopener");
}));

function updateEstimateWhatsApp(){
  const type=document.getElementById("modalEstimateType").value;
  const size=document.getElementById("modalEstimateSize").value;
  const finish=document.getElementById("modalEstimateFinish").value;
  const message=[
    "Hello Ajay, I am viewing the CasaForma Living demo.",
    "",
    "Demo estimate brief:",
    `Project: ${type}`,
    `Room Size: ${size}`,
    `Preferred Finish: ${finish}`,
    `Selected Layout: ${selectedLayout}`,
    "",
    "I want details about a modular kitchen or furniture website."
  ].join("\n");
  document.getElementById("estimateWhatsApp").href=`https://wa.me/919929562585?text=${encodeURIComponent(message)}`;
}
["modalEstimateType","modalEstimateSize","modalEstimateFinish"].forEach(id=>{
  document.getElementById(id).addEventListener("change",updateEstimateWhatsApp);
  document.getElementById(id).addEventListener("input",updateEstimateWhatsApp);
});
updateEstimateWhatsApp();

function setFieldError(input,message){
  input.setAttribute("aria-invalid",String(Boolean(message)));
  const error=input.closest("label")?.querySelector(".field-error");
  if(error) error.textContent=message;
  return !message;
}
function validate(input){
  if(input.required&&!input.value.trim()) return setFieldError(input,"This field is required.");
  if(input.name==="phone"&&input.value.trim()&&!/^[0-9+\s()-]{8,18}$/.test(input.value.trim())){
    return setFieldError(input,"Enter a valid phone number.");
  }
  return setFieldError(input,"");
}
function validateForm(form){
  const fields=[...form.querySelectorAll("[required]")];
  const valid=fields.map(validate).every(Boolean);
  if(!valid) fields.find(i=>i.getAttribute("aria-invalid")==="true")?.focus();
  return valid;
}

consultForm.querySelectorAll("[required]").forEach(input=>input.addEventListener("blur",()=>validate(input)));
consultForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!validateForm(consultForm)) return;
  const data=new FormData(consultForm);
  const message=[
    "Hello Ajay, I am viewing the CasaForma Living demo.",
    "",
    "Demo design consultation:",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Project: ${data.get("project")}`,
    `Property Status: ${data.get("status")}`,
    `Preferred Date: ${data.get("date")}`,
    `Consultation Mode: ${data.get("mode")}`,
    `Requirement: ${data.get("message")||""}`,
    `Selected Layout: ${selectedLayout}`,
    `Selected Material: ${selectedFinish} + ${selectedCountertop}`,
    "",
    "I also want information about a furniture website."
  ].join("\n");
  window.open(`https://wa.me/919929562585?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

document.querySelectorAll(".faq-list article>button").forEach(button=>{
  button.addEventListener("click",()=>{
    const open=button.getAttribute("aria-expanded")==="true";
    document.querySelectorAll(".faq-list article>button").forEach(item=>item.setAttribute("aria-expanded","false"));
    button.setAttribute("aria-expanded",String(!open));
  });
});

const priceForm=document.getElementById("priceForm");
priceForm.querySelectorAll("[required]").forEach(input=>input.addEventListener("blur",()=>validate(input)));
priceForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!validateForm(priceForm)) return;
  const data=new FormData(priceForm);
  const message=[
    "Hello Ajay, I want a modular kitchen or furniture website price.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Business: ${data.get("business")||""}`,
    `Website Type: ${data.get("type")}`,
    `Project Details: ${data.get("message")||""}`,
    "",
    "Reference: CasaForma Living Demo"
  ].join("\n");
  window.open(`https://wa.me/919929562585?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
