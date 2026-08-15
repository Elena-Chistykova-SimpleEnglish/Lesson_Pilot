(function(){
  const urls=new Set();
  function validate(file,type){const allowed=type==='image'?['image/jpeg','image/png','image/webp']:['application/pdf'];if(!allowed.includes(file.type))return 'Unsupported file type.';if(file.size>15*1024*1024)return 'This file is larger than 15 MB.';return ''}
  async function add(stage,file,type){const error=validate(file,type);if(error)throw new Error(error);const id=LPStore.uid();await LPStore.putFile(id,file);const material={id,type,title:file.name,size:file.size};stage.materials.push(material);return material}
  async function url(material){if(material.type==='link')return material.url;const blob=await LPStore.getFile(material.id);if(!blob)throw new Error('The saved file is unavailable.');const u=URL.createObjectURL(blob);urls.add(u);return u}
  function release(u){if(urls.has(u)){URL.revokeObjectURL(u);urls.delete(u)}}
  async function remove(stage,id){const m=stage.materials.find(x=>x.id===id);if(m&&m.type!=='link')await LPStore.deleteFile(id);stage.materials=stage.materials.filter(x=>x.id!==id)}
  addEventListener('beforeunload',()=>urls.forEach(u=>URL.revokeObjectURL(u)));
  window.LPMaterials={add,url,release,remove,validate};
})();
