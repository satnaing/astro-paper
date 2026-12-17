// Operational research cadence, not a public price-validity or publication policy.
// A completion records that a brand/market review occurred, not that data was found.
const phoneBrands = ["Apple","Samsung","Google","Xiaomi","Motorola","Nothing"];
const tabletBrands = ["Apple","Samsung","Lenovo","Amazon"];
const DAY = 86400000;
// Initial rollout: stagger work from Monday 21 December 2026.
const FIRST = Date.UTC(2026,11,21);
const isoDay = ms => new Date(ms).toISOString().slice(0,10);
const dayStart = ms => Math.floor(ms / DAY) * DAY;
const marketIds = ["US","UK","DE"];

export const SCHEDULE = Object.freeze([
  ...[["phones",phoneBrands],["tablets",tabletBrands]].flatMap(([domain,brands]) =>
    brands.flatMap((brand,index) => {
      const prefix="schedule-"+domain+"-"+brand.toLowerCase();
      const offset=(index+(domain==="tablets"?2:0))%7;
      return [
        {id:prefix+"-models",domain,brand,kind:"models",market:"All",title:"Check latest releases and catalogue changes",days:7,firstDue:isoDay(FIRST+offset*DAY)},
        ...marketIds.map((market,i) => ({id:prefix+"-prices-"+market.toLowerCase(),domain,brand,kind:"prices",market,title:"Review indicative pricing, source and condition",days:14,firstDue:isoDay(FIRST+(offset+i+3)*DAY)})),
      ];
    })
  ),
]);
export function maintenanceRows(events=[], now=Date.now()) {
  const latest=new Map();
  for (const e of events) if (e.status==="completed" && (!latest.has(e.task_id)||latest.get(e.task_id).event_id<e.event_id)) latest.set(e.task_id,e);
  const today=dayStart(now);
  return SCHEDULE.map(item=>{
    const event=latest.get(item.id);
    const last=event?.created_at ? dayStart(event.created_at*1000):null;
    const due=last===null?Date.parse(item.firstDue+"T00:00:00Z"):last+item.days*DAY;
    const daysLeft=Math.round((due-today)/DAY);
    return {...item,head:event?.event_id??0,last:last===null?null:isoDay(last),due:isoDay(due),daysLeft,
      state:daysLeft<0?"overdue":daysLeft===0?"due":daysLeft<=3?"upcoming":"scheduled",
      note:event?.note??"", canRecord:last!==today};
  }).sort((a,b)=>a.due.localeCompare(b.due)||a.domain.localeCompare(b.domain)||a.brand.localeCompare(b.brand)||a.id.localeCompare(b.id));
}
export function maintenanceSummary(events=[],now=Date.now()) {
  const rows=maintenanceRows(events,now);
  return {total:rows.length,overdue:rows.filter(r=>r.state==="overdue").length,due:rows.filter(r=>r.state==="due").length,upcoming:rows.filter(r=>r.state==="upcoming").length};
}
