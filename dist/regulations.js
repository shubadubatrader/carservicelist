// Источник: опубликованный регламент Forester официального дилера Subaru «У Сервис+».
// Таблица проверена 04.12.2026; строка ОЖ явно ограничена автомобилями до 12МГ.
export const REGULATION_URL='https://www.subarumoscow.ru/service/to/forester/';
export const CURRENT_SUBARU_URL='https://subaru.ru/pdf/vehicle_maintenance_1.pdf';
export const FACTORY={
 'engine-oil':{km:15000,months:12},
 'engine-filter':{km:15000,months:12},
 'atf':{km:60000,months:48},
 'air':{km:30000,months:24},
 'cabin':{km:15000,months:12},
 'brake-fluid':{km:30000,months:24},
 'spark':{km:105000,months:84},
 'timing':{km:105000,months:84},
 'coolant':{km:30000,months:24},
 'front-diff':{km:60000,months:48},
 'rear-diff':{km:60000,months:48},
 'fuel':{km:90000,months:72}
};
export const hasForesterSchedule=state=>/subaru\s+forester/i.test(state.car.name)&&state.car.year===2010&&/EJ204/i.test(state.car.engine);
export function factoryInterval(state,id){return hasForesterSchedule(state)?FACTORY[id]||null:null}
export function effectiveConfig(state,id){const factory=factoryInterval(state,id);return {km:factory?.km??null,months:factory?.months??null,material:'',...state.serviceConfig?.[id]}}
export function migrateSchedule(state){if(hasForesterSchedule(state)){if(!state.scheduleRevision){state.serviceConfig??={};const oil=state.serviceConfig['engine-oil'];if(oil?.km===5000&&oil.months===null)oil.months=12;state.scheduleRevision=1;}if(state.car.transmission==='Автомат')state.car.transmission='Автомат · 4 ступени';}return state}
