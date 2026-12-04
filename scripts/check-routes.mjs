import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {MemoryRouter} from 'react-router-dom';
import {createServer} from 'vite';
import {strict as assert} from 'node:assert';
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const {default:App}=await server.ssrLoadModule('/src/App.jsx');
 const {services,projects,insights}=await server.ssrLoadModule('/src/data.js');
 const routes=['/','/about','/services','/portfolio','/contact','/faq','/privacy','/insights',...services.map(s=>'/services/'+s.slug),...projects.map(p=>'/portfolio/'+p.slug),...insights.map(a=>'/insights/'+a.slug)];
 for(const route of routes){
  const html=renderToStaticMarkup(React.createElement(MemoryRouter,{initialEntries:[route]},React.createElement(App)));
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route+' must have one H1');
  assert(!html.includes('&lt;svg'),route+' exposes escaped SVG markup');
  assert(!html.includes('usmanali22181@gmail.com'),route+' retains old email');
  assert(html.includes('mailto:vantesla49@gmail.com'),route+' is missing the new contact email');
  if(route==='/')for(const p of projects)assert(html.includes(p.url),'missing project link '+p.title);
 }
 console.log('Passed: '+routes.length+' routes, single H1, no escaped SVG text, new email and real project links.');
}finally{await server.close()}
