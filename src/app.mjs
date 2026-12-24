import {mountPersistentRoutes} from './persistent-route.mjs';
import {sectorFor} from './progression.mjs';
import {makeController} from './controller.mjs';
import {createRenderer,createRenderSurface} from './renderer.mjs';
import {installOffline,createAppInstaller} from './pwa.mjs';
const host=document.querySelector('#app');
const surface=createRenderSurface();
const makeRenderer=(node,options)=>createRenderer(node,{...options,assetBase:'./assets/',living:true,sectorForMap:sectorFor,Phaser:globalThis.Phaser});
try{
 let controller;
 const installer=createAppInstaller(window,()=>controller?.installationChanged());
 const retryOffline=()=>installOffline(status=>controller.offline(status));
 controller=makeController(host,{surface,makeRenderer,retryOffline,installer});
 mountPersistentRoutes(host,{controller});
 controller.rendererReady?.catch?.(e=>controller.offline('Renderer unavailable: '+e.message));
 retryOffline();
}catch(e){host.replaceChildren();const p=document.createElement('p');p.role='alert';p.textContent='Siderveil could not open: '+e.message;host.append(p);console.error(e);}
