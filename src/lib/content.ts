import puerto from '@/assets/puerto.asset.json';
import amarres from '@/assets/amarres.asset.json';
import estiba from '@/assets/estiba.asset.json';
export const images = { puerto: puerto.url, amarres: amarres.url, estiba: estiba.url };
export const navigation = [{to:'/',label:'Inicio'},{to:'/quienes-somos',label:'Quiénes somos'},{to:'/historia',label:'Historia'},{to:'/fotos',label:'Fotos'},{to:'/contacto',label:'Contacto'}] as const;
export const categories = ['Operaciones portuarias','Amarres','Estiba','Buques','Instalaciones','Archivo histórico'];
export const photographs = [
 {id:'puerto',url:images.puerto,title:'Buque mercante en un puerto fluvial',category:'Buques'},
 {id:'amarres',url:images.amarres,title:'Cabos y elementos de amarre',category:'Amarres'},
 {id:'estiba',url:images.estiba,title:'Entorno de operaciones portuarias',category:'Estiba'},
 {id:'operaciones',url:images.puerto,title:'Actividad comercial junto al río',category:'Operaciones portuarias'},
 {id:'instalaciones',url:images.estiba,title:'Muelles e instalaciones portuarias',category:'Instalaciones'},
];
export function filterPhotographs(category: string) { return category === 'Todas' ? photographs : photographs.filter(photo => photo.category === category); }
export function pageHead(title:string,description:string,path:string) { return {meta:[{title:`${title} | Nautilo Baez SRL`},{name:'description',content:description},{property:'og:title',content:`${title} | Nautilo Baez SRL`},{property:'og:description',content:description},{property:'og:type',content:'website'},{property:'og:url',content:path},{name:'twitter:card',content:'summary_large_image'}],links:[{rel:'canonical',href:path}]}; }
