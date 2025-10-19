import{i as r,s as i,k as o,q as n,l as u}from"./client-C9Cv4Kve.js";import{o as p}from"./custom-menu-By3vLPhT.js";function y(a,t){return r({mutationFn:e=>o.put(`helpdesk/views/${a}`,e).then(s=>s.data),onSuccess:async()=>{await n.invalidateQueries({queryKey:u.views.invalidateKey})},onError:e=>t?p(e,t,[],!0):i(e)})}export{y as u};
//# sourceMappingURL=use-update-view-stihybow.js.map
