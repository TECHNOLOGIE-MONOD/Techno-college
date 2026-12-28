const base = "ressources/4e/sequence-3/evaluations/";
const utf8 = new TextEncoder();
const bytes = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const context = (file) => utf8.encode("TECHNO-COLLEGE|4e|S3|EVALUATIONS|" + file);

export async function deriveKey(password, manifest, cryptoProvider = globalThis.crypto) {
  const material = await cryptoProvider.subtle.importKey("raw", utf8.encode(password), "PBKDF2", false, ["deriveKey"]);
  return cryptoProvider.subtle.deriveKey(
    { name:"PBKDF2", hash:"SHA-256", salt:bytes(manifest.kdf.salt), iterations:manifest.kdf.iterations },
    material, {name:"AES-GCM", length:256}, false, ["decrypt"]
  );
}
export async function verifyCode(key, manifest, cryptoProvider = globalThis.crypto) {
  const v=manifest.verification;
  const clear=await cryptoProvider.subtle.decrypt(
    {name:"AES-GCM",iv:bytes(v.nonce),additionalData:context("verification")},
    key, bytes(v.ciphertext)
  );
  if (new TextDecoder().decode(clear)!=="TECHNO-COLLEGE-4E-S3-EVALUATIONS") throw new Error("Code incorrect");
}
export async function decryptDocument(key, doc, ciphertext, cryptoProvider = globalThis.crypto) {
  return cryptoProvider.subtle.decrypt(
    {name:"AES-GCM",iv:bytes(doc.nonce),additionalData:context(doc.file)}, key, ciphertext
  );
}

function init() {
  const form=document.querySelector("#evaluation-form");
  if (!form) return;
  const code=document.querySelector("#access-code");
  const submit=document.querySelector("#unlock");
  const status=document.querySelector("#access-status");
  const list=document.querySelector("#evaluation-list");
  const area=document.querySelector("#evaluation-area");
  const lock=document.querySelector("#lock");
  let urls=[], request=0;
  let manifest;
  const clear=() => {
    request++;
    urls.forEach(url=>URL.revokeObjectURL(url)); urls=[];
    list.replaceChildren(); area.hidden=true; form.hidden=false;
    code.value=""; code.disabled=false; submit.disabled=false; form.removeAttribute("aria-busy");
    status.textContent="";
  };
  if (!globalThis.crypto?.subtle) {
    status.textContent="Le déchiffrement nécessite un navigateur récent et une connexion HTTPS.";
    submit.disabled=true;
    return;
  }
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    const id=++request;
    let password=code.value.trim().toUpperCase();
    code.value=""; code.disabled=true; submit.disabled=true;
    form.setAttribute("aria-busy","true"); status.textContent="Vérification du code…";
    let key;
    try {
      if (!manifest) {
        const response=await fetch(base+"manifest.json",{cache:"no-cache"});
        if (!response.ok) throw new Error("Manifest unavailable");
        manifest=await response.json();
        if (manifest.version!==1) throw new Error("Version non prise en charge");
      }
      key=await deriveKey(password,manifest);
      password="";
      try { await verifyCode(key,manifest); }
      catch (_) {
        status.textContent="Code incorrect. Vérifiez le code des évaluations.";
        return;
      }
      status.textContent="Ouverture des documents…";
      const items=await Promise.all(manifest.documents.map(async doc=>{
        const response=await fetch(base+doc.file,{cache:"no-cache"});
        if (!response.ok) throw new Error("Fichier indisponible");
        const plain=await decryptDocument(key,doc,await response.arrayBuffer());
        return {doc,blob:new Blob([plain],{type:"application/pdf"})};
      }));
      if (id!==request) return;
      const groups=new Map();
      for(const [group,title] of [["sujets","Sujet d’évaluation"],["corriges","Corrigé professeur"],["bordereaux","Bordereau par compétences"],["enseignant","Documentation pédagogique"]]) {
        const section=document.createElement("section"); section.className="evaluation-group";
        const heading=document.createElement("h3"); heading.textContent=title; section.append(heading); list.append(section); groups.set(group,section);
      }
      for(const {doc,blob} of items) {
        const url=URL.createObjectURL(blob); urls.push(url);
        const card=document.createElement("article"); card.className="document";
        const icon=document.createElement("div"); icon.className="doc-icon"; icon.textContent="PDF"; icon.setAttribute("aria-hidden","true");
        const text=document.createElement("div");
        const heading=document.createElement("h3"); heading.textContent=doc.title;
        const meta=document.createElement("p"); meta.textContent=doc.pages;
        text.append(heading,meta);
        const actions=document.createElement("div"); actions.className="actions";
        const view=document.createElement("a"); view.href=url; view.target="_blank"; view.rel="noopener";
        view.className="button secondary"; view.textContent="Consulter ↗"; view.setAttribute("aria-label","Consulter "+doc.title+" (nouvel onglet)");
        const download=document.createElement("a"); download.href=url; download.download=doc.filename;
        download.className="button"; download.textContent="Télécharger ↓"; download.setAttribute("aria-label","Télécharger "+doc.title);
        actions.append(view,download); card.append(icon,text,actions); (groups.get(doc.group)||list).append(card);
      }
      form.hidden=true; area.hidden=false; status.textContent="Documents déverrouillés.";
      lock.focus();
    } catch (error) {
      if(id===request) {urls.forEach(url=>URL.revokeObjectURL(url));urls=[];list.replaceChildren();status.textContent="Impossible de charger les documents. Réessayez dans quelques instants.";}
    } finally {
      password=""; key=null;
      if(id===request){code.disabled=false; submit.disabled=false; form.removeAttribute("aria-busy"); if(!form.hidden)code.focus();}
    }
  });
  lock.addEventListener("click",()=>{clear();code.focus();});
  window.addEventListener("pagehide",clear);
}
if(typeof document!=="undefined") init();
