import {validateState,initialState} from './model.js';
import {seedState} from './seed.js';
import {migrateSchedule} from './regulations.js';
import {migrateRecordLinks} from './migrations.js';
export function createGarage(){return {version:2,activeId:'forester',vehicles:[{id:'forester',state:migrateSchedule(seedState())}]}}
export function validateGarage(value){if(value?.version===1)return {version:2,activeId:'imported',vehicles:[{id:'imported',state:migrateRecordLinks(migrateSchedule(validateState(value)))}]};if(!value||value.version!==2||!Array.isArray(value.vehicles)||!value.vehicles.length||value.vehicles.length>100)throw Error('Некорректный гараж.');const ids=new Set();for(const v of value.vehicles){if(typeof v.id!=='string'||!v.id||v.id.length>100||ids.has(v.id))throw Error('Некорректный автомобиль.');ids.add(v.id);migrateRecordLinks(migrateSchedule(validateState(v.state)))}if(!ids.has(value.activeId))throw Error('Не найден выбранный автомобиль.');return value}
export function newVehicle(values){const s=initialState();s.car={name:values.name,year:Number(values.year),engine:values.engine,transmission:values.transmission,steering:values.steering,mileage:values.mileage===''?null:Number(values.mileage),vin:'',plate:''};s.serviceConfig={};return {id:crypto.randomUUID(),state:validateState(s)}}
