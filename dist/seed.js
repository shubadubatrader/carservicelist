import {initialState} from './model.js';
// Только профиль модели. История владельца импортируется из отдельного JSON.
export function seedState(){const s=initialState();s.car.engine='2.0 л · EJ204 · атмосферный';s.car.transmission='Автомат · 4 ступени';s.serviceConfig={};return s}
