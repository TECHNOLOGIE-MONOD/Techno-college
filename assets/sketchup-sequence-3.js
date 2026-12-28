// Les fichiers volumineux sont téléchargés en paquets gzip pour restituer les .skp originaux.
const models = {
  "appartement": {
    "filename": "Appartement_Lina.skp",
    "size": 44590246,
    "sha256": "9950daf58ad98667a22ae3c84ed67ae168e1259b5e9895cebdf1efca8793f2f7",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/appartement/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/02.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/03.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/04.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/05.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/06.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/07.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/08.part",
      "ressources/4e/sequence-3/sketchup/paquets/appartement/09.part"
    ],
    "compressedSize": 14559181
  },
  "bureau-2": {
    "filename": "bureau 2 (120€).skp",
    "size": 10516103,
    "sha256": "be040559eb09d8a2e9e066f5fa36a8123329af36dfd141c77a496ba786223e02",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/bureau-2/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-2/02.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-2/03.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-2/04.part"
    ],
    "compressedSize": 6632979
  },
  "bureau-5": {
    "filename": "bureau 5 (89,90€).skp",
    "size": 6978223,
    "sha256": "44383bbecb98075224236d284f921e5ab80e0b1016deebb4b8411d27a3f9aefc",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/bureau-5/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-5/02.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-5/03.part"
    ],
    "compressedSize": 5274988
  },
  "bureau-6": {
    "filename": "bureau 6 (190,09€).skp",
    "size": 5065415,
    "sha256": "c2d8f05886dd6fce982f5b65a2416e0880508f53751ae0863ed235962b2d6825",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/bureau-6/01.part"
    ],
    "compressedSize": 1591375
  },
  "bureau-7": {
    "filename": "bureau 7 (220€).skp",
    "size": 7317135,
    "sha256": "5c243b2d4d85a1f79c95fe8801ba0343650ce910442868f327c5c84b923febb8",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/bureau-7/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-7/02.part"
    ],
    "compressedSize": 2338411
  },
  "bureau-8": {
    "filename": "bureau 8 (305€).skp",
    "size": 5370284,
    "sha256": "6db2abf92c3ff7f93fa980b992fdc9e9573f5be105daa1fd6d0fc53d8c71009c",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/bureau-8/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-8/02.part",
      "ressources/4e/sequence-3/sketchup/paquets/bureau-8/03.part"
    ],
    "compressedSize": 4484165
  },
  "chambre": {
    "filename": "chambre parentale.skp",
    "size": 5695345,
    "sha256": "45c94dc704375e75e75953f47014359e23574a3b38fdfe9b1210d6fa26bcf72c",
    "parts": [
      "ressources/4e/sequence-3/sketchup/paquets/chambre/01.part",
      "ressources/4e/sequence-3/sketchup/paquets/chambre/02.part"
    ],
    "compressedSize": 3115709
  }
};
const hex = data => Array.from(new Uint8Array(data), b => b.toString(16).padStart(2,"0")).join("");
export async function assembleModel(model, onProgress = () => {}, fetcher = globalThis.fetch, cryptoProvider = globalThis.crypto) {
  if (!globalThis.DecompressionStream || !cryptoProvider?.subtle) throw new Error("Navigateur incompatible");
  let received=0;
  const chunks=await Promise.all(model.parts.map(async part=>{
    const response=await fetcher(part);
    if(!response.ok) throw new Error("Fichier indisponible");
    const buffer=await response.arrayBuffer();
    received+=buffer.byteLength;
    onProgress(Math.min(100,Math.round(received/model.compressedSize*100)));
    return buffer;
  }));
  if(received!==model.compressedSize)throw new Error("Téléchargement incomplet");
  const buffer=await new Response(new Blob(chunks).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  if(buffer.byteLength!==model.size || hex(await cryptoProvider.subtle.digest("SHA-256",buffer))!==model.sha256)throw new Error("Fichier incomplet");
  return buffer;
}
function init(){
  const urls=new Set();
  for(const button of document.querySelectorAll("[data-model]")){
    const model=models[button.dataset.model],status=button.parentElement.querySelector(".skp-status");
    if(!model || !status)continue;
    button.addEventListener("click",async()=>{
      button.disabled=true;status.textContent="Téléchargement en cours…";
      try{
        const buffer=await assembleModel(model,p=>{status.textContent=p===100?"Vérification du fichier…":"Téléchargement : "+p+" %";});
        const url=URL.createObjectURL(new Blob([buffer],{type:"application/octet-stream"}));urls.add(url);
        const link=document.createElement("a");link.href=url;link.download=model.filename;link.className="button secondary";link.textContent="Télécharger à nouveau .skp ↓";
        button.after(link);button.hidden=true;
        status.textContent="Fichier prêt. Si le téléchargement ne démarre pas, clique à nouveau.";
        link.click();
      }catch(error){status.textContent=error.message==="Navigateur incompatible"?"Utilise un navigateur récent pour télécharger ce modèle.":"Téléchargement interrompu. Réessaie.";}
      finally{button.disabled=false;}
    });
  }
  window.addEventListener("pagehide",()=>urls.forEach(url=>URL.revokeObjectURL(url)));
}
if(typeof document!=="undefined")init();
