import{n as t}from"./client-C9Cv4Kve.js";const e={};function d(a,n){if(t(`${n}-chatSoundsDisabled`,!1))return null;const s=a.replace(/([A-Z])/g,"-$1").toLowerCase(),o=e[s]??new Audio(`/sounds/${s}.mp3`);e[s]=o,o.currentTime=0,o.volume=.4,o.play()}export{d as p};
//# sourceMappingURL=play-conversation-sound-HV9qanWo.js.map
