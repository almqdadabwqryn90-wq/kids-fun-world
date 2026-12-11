(()=>{"use strict";
const models=[{"folder":"ABeautifulGame","name":"مجموعة الشطرنج","file":"ABeautifulGame.glb"},{"folder":"Avocado","name":"الأفوكادو","file":"Avocado.glb"},{"folder":"BarramundiFish","name":"سمكة الباراموندي","file":"BarramundiFish.glb"},{"folder":"BoomBox","name":"صندوق الموسيقى","file":"BoomBox.glb"},{"folder":"CarbonFibre","name":"كرة الألياف الكربونية","file":"CarbonFibre.glb"},{"folder":"ChairDamaskPurplegold","name":"كرسي مزخرف","file":"ChairDamaskPurplegold.glb"},{"folder":"ClearcoatWicker","name":"كرسي الخوص","file":"ClearcoatWicker.glb"},{"folder":"DiffuseTransmissionPlant","name":"نبتة منزلية","file":"DiffuseTransmissionPlant.glb"},{"folder":"DiffuseTransmissionTeacup","name":"فنجان شاي","file":"DiffuseTransmissionTeacup.glb"},{"folder":"Fox","name":"الثعلب المتحرك","file":"Fox.glb"},{"folder":"GlamVelvetSofa","name":"أريكة مخملية","file":"GlamVelvetSofa.glb"},{"folder":"GlassVaseFlowers","name":"مزهرية زهور","file":"GlassVaseFlowers.glb"},{"folder":"IridescenceAbalone","name":"صدفة بحرية","file":"IridescenceAbalone.glb"},{"folder":"IridescenceLamp","name":"مصباح لامع","file":"IridescenceLamp.glb"},{"folder":"IridescentDishWithOlives","name":"طبق مزخرف","file":"IridescentDishWithOlives.glb"},{"folder":"Lantern","name":"فانوس خشبي","file":"Lantern.glb"},{"folder":"LightsPunctualLamp","name":"مصباح","file":"LightsPunctualLamp.glb"},{"folder":"MaterialsVariantsShoe","name":"حذاء رياضي","file":"MaterialsVariantsShoe.glb"},{"folder":"MetalRoughSpheres","name":"كرات معدنية","file":"MetalRoughSpheres.glb"},{"folder":"MosquitoInAmber","name":"حشرة داخل الكهرمان","file":"MosquitoInAmber.glb"},{"folder":"RiggedFigure","name":"شخصية بشرية متحركة","file":"RiggedFigure.glb"},{"folder":"RiggedSimple","name":"شخصية هيكلية متحركة","file":"RiggedSimple.glb"},{"folder":"ScatterAnemone","name":"شقائق النعمان البحرية","file":"ScatterAnemone.glb"},{"folder":"ScatterPlant","name":"نبتة متحركة","file":"ScatterPlant.glb"},{"folder":"SheenChair","name":"كرسي ناعم","file":"SheenChair.glb"},{"folder":"SheenWoodLeatherSofa","name":"أريكة خشبية جلدية","file":"SheenWoodLeatherSofa.glb"},{"folder":"SpecularSilkPouf","name":"مقعد حريري","file":"SpecularSilkPouf.glb"},{"folder":"ToyCar","name":"سيارة لعبة","file":"ToyCar.glb"},{"folder":"TrafficCone","name":"مخروط مروري","file":"TrafficCone.glb"},{"folder":"WaterBottle","name":"زجاجة ماء","file":"WaterBottle.glb"}];
const $=id=>document.getElementById(id);
let engine=null,scene=null,camera=null,ground=null,root=null,index=0,opened=false,loading=false;
function showLoading(message){const el=$("modelLoading");if(el){el.textContent=message;el.style.display="grid";}}
function hideLoading(){const el=$("modelLoading");if(el)el.style.display="none";}
function init(){
 if(engine)return;
 const canvas=$("modelCanvas");
 if(!window.BABYLON){showLoading("تعذر تشغيل محرك العرض ثلاثي الأبعاد");return;}
 engine=new BABYLON.Engine(canvas,true,{antialias:true,stencil:true,powerPreference:"low-power"});
 scene=new BABYLON.Scene(engine);
 scene.clearColor=new BABYLON.Color4(.78,.92,.98,1);
 camera=new BABYLON.ArcRotateCamera("camera",-Math.PI/2,Math.PI/2.45,4.2,BABYLON.Vector3.Zero(),scene);
 camera.lowerRadiusLimit=1.4;camera.upperRadiusLimit=12;camera.wheelPrecision=65;camera.panningSensibility=0;camera.attachControl(canvas,true);
 const hemi=new BABYLON.HemisphericLight("hemi",new BABYLON.Vector3(0,1,0),scene);hemi.intensity=.95;
 const key=new BABYLON.DirectionalLight("key",new BABYLON.Vector3(-.5,-1,.5),scene);key.position=new BABYLON.Vector3(4,7,-4);key.intensity=.65;
 ground=BABYLON.MeshBuilder.CreateGround("gallery-ground",{width:12,height:12},scene);
 const mat=new BABYLON.StandardMaterial("ground-mat",scene);mat.diffuseColor=new BABYLON.Color3(.55,.79,.67);mat.specularColor=new BABYLON.Color3(.08,.08,.08);ground.material=mat;
 engine.runRenderLoop(()=>{if(opened&&scene)scene.render();});
 window.addEventListener("resize",()=>engine&&engine.resize());
}
function updateLabels(){
 const m=models[index];$("modelName").textContent=m.name;$("modelCounter").textContent=(index+1)+" / "+models.length;
 $("modelSelect").value=String(index);
}
async function loadModel(next){
 if(loading)return;loading=true;index=(next+models.length)%models.length;updateLabels();showLoading("جارٍ تحميل "+models[index].name+"...");
 try{
  init();if(!scene)throw new Error("محرك العرض غير متاح");
  if(root){root.dispose(false,true);root=null;}
  const m=models[index];
  const result=await BABYLON.SceneLoader.ImportMeshAsync(null,"models/",m.file,scene);
  root=new BABYLON.TransformNode("model-root-"+index,scene);
  result.transformNodes.forEach(n=>{if(!n.parent)n.parent=root;});
  result.meshes.forEach(n=>{if(!n.parent)n.parent=root;});
  scene.executeWhenReady(()=>{
   const meshes=result.meshes.filter(x=>x!==ground&&x.getTotalVertices&&x.getTotalVertices()>0);
   let min=new BABYLON.Vector3(Infinity,Infinity,Infinity),max=new BABYLON.Vector3(-Infinity,-Infinity,-Infinity);
   meshes.forEach(mesh=>{mesh.computeWorldMatrix(true);const bb=mesh.getBoundingInfo().boundingBox;min=BABYLON.Vector3.Minimize(min,bb.minimumWorld);max=BABYLON.Vector3.Maximize(max,bb.maximumWorld);});
   const size=max.subtract(min),largest=Math.max(size.x,size.y,size.z)||1,scale=2.5/largest,center=min.add(max).scale(.5);
   root.scaling.setAll(scale);root.position.set(-center.x*scale,-min.y*scale,-center.z*scale);
   result.animationGroups.forEach(group=>group.start(true));
  });
  camera.setTarget(BABYLON.Vector3.Zero());camera.radius=4.2;hideLoading();
 }catch(err){console.error(err);showLoading("تعذر تحميل هذا النموذج. تحقق من ملفات الأصول ثم أعد المحاولة.");}
 finally{loading=false;}
}
function open(){
 opened=true;$("home").classList.add("hidden");$("gameScreen").classList.add("hidden");$("modelsScreen").classList.remove("hidden");
 const select=$("modelSelect");
 if(!select.options.length){models.forEach((m,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=m.name;select.appendChild(o);});}
 init();engine&&engine.resize();loadModel(index);
}
function close(){opened=false;$("modelsScreen").classList.add("hidden");$("home").classList.remove("hidden");}
function isOpen(){return opened;}
function select(i){loadModel(Number(i));}
$("modelPrev").addEventListener("click",()=>loadModel(index-1));
$("modelNext").addEventListener("click",()=>loadModel(index+1));
$("modelSelect").addEventListener("change",e=>select(e.target.value));
window.KidsModels={open,close,isOpen,select};
})();