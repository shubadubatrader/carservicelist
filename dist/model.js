export const CATEGORIES=['Двигатель','Трансмиссия','Тормоза','Подвеска','Фильтры','Электрика','Шины','Кузов','Другое'];
export const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const initialState=()=>({version:1,car:{name:'Subaru Forester',year:2010,engine:'2.0 л · атмосферный',transmission:'Автомат',steering:'Левый руль',mileage:null,vin:'',plate:''},records:[],plans:[]});
export function validDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+'T12:00:00Z');return !isNaN(d)&&d.toISOString().slice(0,10)===value}
const number=(n,max)=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=max;
const str=(s,max)=>typeof s==='string'&&s.length<=max;
export function validateState(s){
 if(!s||s.version!==1||!s.car||!Array.isArray(s.records)||!Array.isArray(s.plans)||s.records.length>20000||s.plans.length>2000)throw Error('Неизвестный формат резервной копии.');
 const c=s.car;if(!str(c.name,100)||!Number.isInteger(c.year)||c.year<1900||c.year>2100||!str(c.engine,100)||!str(c.transmission,100)||!str(c.steering,100)||!str(c.vin,50)||!str(c.plate,50)||(c.mileage!==null&&(!number(c.mileage,9999999)||!Number.isInteger(c.mileage))))throw Error('Некорректные данные автомобиля.');
 for(const r of s.records)if(!str(r.id,100)||!r.id||!str(r.title,150)||!r.title.trim()||!CATEGORIES.includes(r.category)||!validDate(r.date)||r.date>today()||(r.mileage!==null&&(!number(r.mileage,9999999)||!Number.isInteger(r.mileage)))||(r.cost!==null&&!number(r.cost,999999999))||!str(r.shop,200)||!str(r.notes,5000))throw Error('Некорректная запись обслуживания.');
 for(const p of s.plans)if(!str(p.id,100)||!p.id||!str(p.title,150)||!p.title.trim()||!CATEGORIES.includes(p.category)||(p.dueDate!==''&&!validDate(p.dueDate))||(p.dueMileage!==null&&(!number(p.dueMileage,9999999)||!Number.isInteger(p.dueMileage)))||(!p.dueDate&&p.dueMileage===null)||!str(p.notes,5000))throw Error('Некорректный план обслуживания.');
 if(new Set(s.records.map(r=>r.id)).size!==s.records.length||new Set(s.plans.map(p=>p.id)).size!==s.plans.length)throw Error('В копии есть повторяющиеся записи.');
 if(s.records.some(r=>r.mileage!==null&&(c.mileage===null||r.mileage>c.mileage)))throw Error('Пробег автомобиля меньше пробега в истории.');
 if(s.serviceConfig!==undefined){if(!s.serviceConfig||typeof s.serviceConfig!=='object'||Array.isArray(s.serviceConfig))throw Error('Некорректные интервалы.');for(const c of Object.values(s.serviceConfig))if(!c||(c.km!==null&&(!number(c.km,999999)||!Number.isInteger(c.km)||c.km===0))||(c.months!==null&&(!number(c.months,1200)||!Number.isInteger(c.months)||c.months===0))||!str(c.material,500))throw Error('Некорректный интервал обслуживания.');}
 for(const r of s.records)if(r.itemIds!==undefined&&(!Array.isArray(r.itemIds)||r.itemIds.length>50||r.itemIds.some(id=>!str(id,100))))throw Error('Некорректные расходники в записи.');
 return s;
}
export function planStatus(p,mileage,date=today()){
 const km=p.dueMileage===null||mileage===null?null:p.dueMileage-mileage;
 const days=p.dueDate?Math.round((new Date(p.dueDate+'T12:00:00')-new Date(date+'T12:00:00'))/86400000):null;
 const level=(km!==null&&km<=0)||(days!==null&&days<=0)?'due':(km!==null&&km<=1000)||(days!==null&&days<=30)?'soon':'later';
 return {km,days,level};
}
export function saveRecord(state,record,planId){const next=structuredClone(state);const i=next.records.findIndex(r=>r.id===record.id);if(i<0)next.records.push(record);else next.records[i]=record;if(record.mileage!==null)next.car.mileage=Math.max(next.car.mileage??0,record.mileage);if(planId)next.plans=next.plans.filter(p=>p.id!==planId);return validateState(next)}
export function expenseMonths(records,date=today()){const base=new Date(date+'T12:00:00');return Array.from({length:6},(_,i)=>{const d=new Date(base.getFullYear(),base.getMonth()-5+i,1);const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;return {key,label:d.toLocaleDateString('ru-RU',{month:'short'}),total:records.filter(r=>r.date.startsWith(key)).reduce((s,r)=>s+r.cost,0)}})}
