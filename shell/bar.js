"use strict";(()=>{var l=[{id:"meanwhile",name:"Meanwhile",description:"A choose-your-own-adventure where choices take real time: wait an hour in the story, and the next part unlocks in an hour."},{id:"block-puzzles",name:"Block Puzzles",description:"Slide colored blocks out of a crowded board through the doors that match their color, before the clock runs out."},{id:"bus-traffic",name:"Bus Traffic",description:"Tap buses out of a jammed parking lot and into the bus stops, so every passenger in the line gets a bus of their color."},{id:"wish-list",name:"Wish List",description:"One wish list for gifts, from any store or none. Friends reserve what they'll get you, and you never find out what's taken."},{id:"shard-run",name:"Shard Run",description:"A tile-by-tile puzzle maze: collect every shard, dodge monsters, and find the gear that gets you across water, fire, ice and conveyors."},{id:"chippy",name:"Chippy",description:"A classic-style tile puzzle maze you can make levels for: play the built-in sets, upload .dat level packs (yours or your friends'), and build your own in the editor."},{id:"color-lab",name:"Color Lab",description:"Try out colors: light and dark palettes, whole app themes from one or two colors, and sets of colors that are easy to tell apart, with contrast and color-blindness checks."},{id:"gold-runner",name:"Gold Runner",description:"A classic-style dig-and-run platform game: grab the gold, trap the guards, reach the exit door. With teleporters, bombs and tools, a level for each feature, and levels you can make and import."},{id:"toy-box",name:"Toy Box",description:"An iPhone app of 20 small touch-native games, 20 levels each: a testing ground for new game ideas."},{id:"thirsty-sprout",name:"Thirsty Sprout",description:"A water-physics digging puzzle: dig through the garden soil to bring water down to a thirsty sprout, blooming flower bulbs on the way. 20 levels, each bringing in something new: moss, blight, switches, hot coals, steam, ice and magma."}];function m(){return typeof l>"u"?[]:l}function g(e){return new URL("../",e).href}function b(e,n,r){let t=new URL(e),o=new URL(n);if(t.origin!==o.origin||!t.pathname.startsWith(o.pathname))return;let s=t.pathname.slice(o.pathname.length).split("/")[0];return r.find(a=>a.id===s)?.id}function y(e,n){return new URL(`${n}/`,e).href}var w="rivukis-site-bar",k=`
  :host {
    all: initial;
    display: block;
    background: #111318;
    color: #e8e8ec;
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    font-size: 14px;
    line-height: 1.4;
    border-bottom: 1px solid #2a2d36;
  }
  .bar {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 8px 16px;
  }
  .home {
    flex: none;
    color: #ffffff;
    font-weight: 700;
    text-decoration: none;
    letter-spacing: 0.02em;
  }
  .label {
    flex: none;
    color: #8b8f9c;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
  nav {
    min-width: 0;
    overflow-x: auto;
  }
  ul {
    display: flex;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  a.site {
    display: block;
    padding: 4px 12px;
    border-radius: 999px;
    color: #c9ccd6;
    text-decoration: none;
    white-space: nowrap;
  }
  a.site:hover,
  a.site:focus-visible {
    background: #262a34;
    color: #ffffff;
  }
  a.site[aria-current="page"] {
    background: #e8e8ec;
    color: #111318;
    font-weight: 600;
  }
  a:focus-visible {
    outline: 2px solid #7fb0e0;
    outline-offset: 2px;
  }
`;function i(e,n,r={},t){let o=e.createElement(n);for(let[s,a]of Object.entries(r))o.setAttribute(s,a);return t!==void 0&&(o.textContent=t),o}function I(e,n,r,t){let o=i(e,"div",{id:w}),s=o.attachShadow({mode:"open"}),a=i(e,"style",{},k),d=i(e,"ul");for(let c of n){let f=i(e,"a",{class:"site",href:y(r,c.id),title:c.description},c.name);c.id===t&&f.setAttribute("aria-current","page");let h=i(e,"li");h.append(f),d.append(h)}let p=i(e,"nav",{"aria-label":"Websites"});p.append(d);let u=i(e,"div",{class:"bar"});return u.append(i(e,"a",{class:"home",href:r},"Rivukis"),i(e,"span",{class:"label"},"Websites"),p),s.append(a,u),o}function x(e,n,r){if(e.getElementById(w))return;let t=g(r);e.body.prepend(I(e,n,t,b(e.location.href,t,n)))}var z=document.currentScript,S=z?.src??document.querySelector('script[src*="shell/bar.js"]')?.src;if(S){let e=()=>x(document,m(),S);document.body?e():document.addEventListener("DOMContentLoaded",e)}})();
