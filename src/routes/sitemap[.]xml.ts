import { createFileRoute } from "@tanstack/react-router";
import { PRODUCTS, CATEGORIES } from "@/lib/catalog";
export const Route=createFileRoute("/sitemap.xml")({server:{handlers:{GET:async ({request})=>{
 const origin=new URL(request.url).origin;
 const paths=['/','/categorias','/buscar','/guia-de-tallas','/faq','/nosotros','/contacto','/recomendar',...PRODUCTS.map(p=>'/producto/'+p.urlSlug),...CATEGORIES.map(c=>'/categoria/'+c.urlSlug),...['envio','privacidad','cambios-y-devoluciones','condiciones'].map(s=>'/politicas/'+s)];
 const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+escape(origin+p)+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}}}});
