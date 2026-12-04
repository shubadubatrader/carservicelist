// Совместимость с ранним локальным форматом: связи ID записей с расходниками.
// Даты, пробеги, стоимость и содержание записей здесь не хранятся.
const legacyLinks={
 'engine-oil':[4,9,24,25,29,35,38,41,42,44,45], 'engine-filter':[27],
 atf:[6,23,41,44],air:[4,9,23,26,31,35,40,43,44,45],cabin:[4,43,44],
 'brake-fluid':[1,45],spark:[13],timing:[14],coolant:[14],fuel:[22],
 'front-brakes':[28],'rear-brakes':[42]
};
export function migrateRecordLinks(state){for(const r of state.records){if(!r.itemIds&&/^owner-\d+$/.test(r.id)){const n=Number(r.id.slice(6));r.itemIds=Object.entries(legacyLinks).filter(([,ids])=>ids.includes(n)).map(([id])=>id)}}return state}
