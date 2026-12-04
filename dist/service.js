import {planStatus} from './model.js';
import {effectiveConfig} from './regulations.js';
export const ITEMS=[
 {id:'engine-oil',name:'Масло двигателя',category:'Двигатель',detail:'Сохраняйте марку, вязкость и допуск фактически залитого масла.'},
 {id:'engine-filter',name:'Масляный фильтр двигателя',category:'Фильтры',detail:'Меняется вместе с маслом двигателя. Отмечайте обе позиции при записи работы.'},
 {id:'atf',name:'Жидкость АКПП',category:'Трансмиссия',detail:'В заметке укажите тип жидкости и способ замены: частичная или полная.'},
 {id:'air',name:'Воздушный фильтр',category:'Фильтры',detail:'Артикул подбирается по модели и двигателю.'},
 {id:'cabin',name:'Салонный фильтр',category:'Фильтры',detail:'Сохраните артикул установленного фильтра.'},
 {id:'brake-fluid',name:'Тормозная жидкость',category:'Тормоза',detail:'Укажите проверенный допуск и марку жидкости.'},
 {id:'spark',name:'Свечи зажигания',category:'Двигатель',detail:'Тип свечей влияет на интервал. Сверьте артикул с комплектацией автомобиля.'},
 {id:'timing',name:'Ремень ГРМ и ролики',category:'Двигатель',detail:'В заметке перечислите состав установленного комплекта.'},
 {id:'coolant',name:'Охлаждающая жидкость',category:'Двигатель',detail:'Срок зависит от типа жидкости. Для Subaru Super Coolant действует отдельный регламент.'},
 {id:'front-diff',name:'Масло переднего дифференциала',category:'Трансмиссия',detail:'Долив не считается полной заменой и не сбрасывает срок.'},
 {id:'rear-diff',name:'Масло заднего редуктора',category:'Трансмиссия',detail:'Долив не считается полной заменой и не сбрасывает срок.'},
 {id:'fuel',name:'Топливный фильтр',category:'Фильтры',detail:'Укажите артикул заменённого фильтра.'},
 {id:'front-brakes',name:'Передние диски и колодки',category:'Тормоза',detail:'Меняются по фактическому износу. Проверка состояния — при каждом ТО.'},
 {id:'rear-brakes',name:'Задние диски и колодки',category:'Тормоза',detail:'Меняются по фактическому износу. Проверка состояния — при каждом ТО.'}
].map(i=>({...i,material:'Марка / артикул не указаны'}));
export function latestService(state,item){return state.records.filter(r=>r.itemIds?.includes(item.id)).sort((a,b)=>b.date.localeCompare(a.date)||(b.mileage??0)-(a.mileage??0))[0]||null}
export function addMonths(date,months){const [y,m,d]=date.split('-').map(Number);const end=new Date(y,m-1+months+1,0).getDate();const next=new Date(y,m-1+months,Math.min(d,end));return `${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}-${String(next.getDate()).padStart(2,'0')}`}
export function serviceStatus(state,item){const last=latestService(state,item),config=effectiveConfig(state,item.id);const dueDate=last&&config.months?addMonths(last.date,config.months):'';const dueMileage=last&&last.mileage!==null&&config.km?last.mileage+config.km:null;return {last,config,dueDate,dueMileage,...planStatus({dueDate,dueMileage},state.car.mileage),configured:!!(config.km||config.months)}}
