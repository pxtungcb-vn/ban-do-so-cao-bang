import {validateUnit} from './validation.js';
export {validateUnit} from './validation.js';
import {firebaseConfig} from './firebase-config.js';
export let db, auth, sdk, authSdk;
export const ready = (async()=>{
 if(!firebaseConfig)return;
 const [app,f,a]=await Promise.all([import('https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js'),import('https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js'),import('https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js')]);
 const instance=app.initializeApp(firebaseConfig);sdk=f;authSdk=a;db=f.getFirestore(instance);auth=a.getAuth(instance);
 await a.setPersistence(auth,a.browserSessionPersistence);
})();
export async function subscribeUnits(onData,onStatus){
 try{await ready;if(!db || new URLSearchParams(location.search).get('demo')==='1'){onData(await(await fetch('./public-demo-data.json')).json());onStatus('Bản demo công khai: hồ sơ lãnh đạo từ Excel đã được chủ sở hữu cho phép công bố. Không đồng bộ Firebase.');return;}
 return sdk.onSnapshot(sdk.query(sdk.collection(db,'units'),sdk.where('dataClass','==','synthetic')),{includeMetadataChanges:true},snapshot=>{
 onData(snapshot.docs.map(d=>d.data()).sort((a,b)=>a.id-b.id));
 onStatus(snapshot.metadata.fromCache?'Đang kết nối — dữ liệu có thể chưa cập nhật.':'Đã đồng bộ trực tuyến • '+new Date().toLocaleTimeString('vi-VN'));
 },()=>onStatus('Không đọc được dữ liệu. Kiểm tra kết nối hoặc quyền truy cập.'));
 }catch(e){onStatus('Chưa thể kết nối Firebase. Vui lòng thử lại.');}
}
export async function saveUnit(input){
 const u=validateUnit(input),ref=sdk.doc(db,'units',String(u.id)),entry=sdk.doc(sdk.collection(db,'audit'));
 await sdk.runTransaction(db,async tx=>{
 const old=await tx.get(ref);const before=old.exists()?old.data():null;
 const data={...u,updatedBy:auth.currentUser.uid,updatedAt:sdk.serverTimestamp(),auditId:entry.id};
 tx.set(ref,data);tx.set(entry,{unitId:String(u.id),actor:auth.currentUser.uid,at:sdk.serverTimestamp(),before,after:data});
 });
}
export function cleanUnit(u){return Object.fromEntries(['id','name','area','pop','merge','x','y','leaders','dataClass'].map(k=>[k,u[k]]));}
