export function validateUnit(u){
 const keys=['id','name','area','pop','merge','x','y','leaders','dataClass'];
 if(!u||!keys.every(k=>Object.hasOwn(u,k))||Object.keys(u).some(k=>!keys.includes(k)))throw Error('Trường dữ liệu không hợp lệ.');
 if(!Number.isInteger(u.id)||u.id<1||u.id>56||typeof u.name!=='string'||!u.name.trim()||u.name.length>150)throw Error('Mã hoặc tên đơn vị không hợp lệ.');
 if(!Number.isFinite(u.area)||u.area<=0||u.area>10000||!Number.isInteger(u.pop)||u.pop<0||u.pop>10000000)throw Error('Diện tích hoặc dân số không hợp lệ.');
 if(typeof u.merge!=='string'||u.merge.length>2000||!Number.isFinite(u.x)||u.x<0||u.x>100||!Number.isFinite(u.y)||u.y<0||u.y>100)throw Error('Thông tin địa bàn không hợp lệ.');
 if(u.dataClass!=='synthetic'||!Array.isArray(u.leaders)||u.leaders.length>3)throw Error('Chỉ hỗ trợ tối đa 3 hồ sơ giả lập mỗi đơn vị trong bản thử nghiệm.');
 for(const p of u.leaders)if(Object.keys(p).length!==2||typeof p.name!=='string'||!p.name.startsWith('Cán bộ giả lập ')||p.name.length>150||typeof p.role!=='string'||p.role.length>200)throw Error('Tên phải bắt đầu bằng “Cán bộ giả lập ”; không nhập hồ sơ thật.');
 return u;
}
