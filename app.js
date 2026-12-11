const state={resources:[],query:"",category:"all",location:""};
const list=document.querySelector("#resource-list"),count=document.querySelector("#result-count");
const search=document.querySelector("#search"),category=document.querySelector("#category"),locationInput=document.querySelector("#location");
document.querySelector("#year").textContent=new Date().getFullYear();
function render(){
  const q=state.query.trim().toLowerCase(),loc=state.location.trim().toLowerCase();
  const matches=state.resources.filter(r=>{
    const hay=[r.name,r.description,r.category,r.location,(r.languages||[]).join(" ")].join(" ").toLowerCase();
    return(!q||hay.includes(q))&&(state.category==="all"||r.category===state.category)&&(!loc||(r.location||"").toLowerCase().includes(loc));
  });
  count.textContent=`${matches.length} ${matches.length===1?"resource":"resources"}`;
  list.replaceChildren();
  if(!matches.length){const p=document.createElement("p");p.className="empty";p.textContent=state.resources.length?"No matches. Try another search or clear a filter.":"No resources are currently listed.";list.append(p);return;}
  for(const r of matches){
    const card=document.createElement("article");card.className="resource-card";
    const tag=document.createElement("span");tag.className="pill";tag.textContent=r.category;
    const title=document.createElement("h3");title.textContent=r.name;
    const desc=document.createElement("p");desc.textContent=r.description;
    const meta=document.createElement("div");meta.className="meta";meta.textContent=[r.location,r.reviewed?`Checked: ${r.reviewed}`:"Review date not supplied",r.languages?.length?`Languages: ${r.languages.join(", ")}`:"",r.phone?`Phone: ${r.phone}`:""].filter(Boolean).join(" · ");
    card.append(tag,title,desc,meta);
    if(r.url){const a=document.createElement("a");a.href=r.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Visit original source ↗";card.append(a);}
    list.append(card);
  }
}
function update(){state.query=search.value;state.category=category.value;state.location=locationInput.value;render();}
search.addEventListener("input",update);category.addEventListener("change",update);locationInput.addEventListener("input",update);
async function init(){try{const response=await fetch("data/resources.json");if(!response.ok)throw new Error("load failed");const data=await response.json();state.resources=Array.isArray(data.resources)?data.resources:[];for(const value of [...new Set(state.resources.map(r=>r.category).filter(Boolean))].sort()){const option=document.createElement("option");option.value=value;option.textContent=value;category.append(option);}render();}catch{count.textContent="Directory unavailable";list.textContent="The directory data could not be loaded. Please try again later.";}}
init();
