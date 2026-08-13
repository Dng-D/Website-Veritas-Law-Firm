import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Scale } from "lucide-react";
import { useRoute } from "wouter";
import { api, type Article } from "@/lib/api";
import { content } from "@/content/siteContent";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ArticlePage(){
  const[,params]=useRoute("/insights/:slug"); const{language,setLanguage}=useLanguage(); const[article,setArticle]=useState<Article|null>(null); const[loading,setLoading]=useState(true);
  useEffect(()=>{if(!params?.slug)return;setLoading(true);api.article(params.slug).then(setArticle).catch(()=>setArticle(null)).finally(()=>setLoading(false));},[params?.slug]);
  const t=(value:{vi:string;en:string})=>value[language]; const date=(value:string|null)=>value?new Intl.DateTimeFormat(language==="vi"?"vi-VN":"en-GB",{day:"2-digit",month:"long",year:"numeric"}).format(new Date(value)):"";
  if(loading)return <main className="min-h-screen bg-[#f4f0e7]"/>;
  if(!article)return <main className="min-h-screen bg-[#f4f0e7] px-6 py-20 text-[#172d46]"><a href="/#insights" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#8b6e35]"><ArrowLeft className="size-4"/>{t(content.insights.back)}</a><h1 className="mt-10 font-serif text-5xl">{language==="vi"?"Không tìm thấy bài viết":"Article not found"}</h1></main>;
  const title=language==="vi"?article.titleVi:article.titleEn;const category=language==="vi"?article.categoryVi:article.categoryEn;const body=language==="vi"?article.contentVi:article.contentEn;
  return <main className="min-h-screen bg-[#f4f0e7] text-[#172d46]"><header className="border-b border-[#172d46]/10"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"><a href="/" className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-[#172d46] text-[#e7c56d]"><Scale className="size-4"/></span><span className="font-serif text-xl tracking-[.12em]">VERITAS</span></a><button onClick={()=>setLanguage(language==="vi"?"en":"vi")} className="rounded-full border border-[#172d46]/20 px-3 py-1.5 text-xs font-bold tracking-[.14em]">{language==="vi"?"EN":"VI"}</button></div></header><article className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-24"><a href="/#insights" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8b6e35]"><ArrowLeft className="size-4"/>{t(content.insights.back)}</a><p className="mt-12 border-l-2 border-[#c8a74e] pl-5 text-xs font-bold uppercase tracking-[.18em] text-[#8b6e35]">{category}</p><h1 className="mt-5 font-serif text-4xl leading-[1.08] md:text-6xl">{title}</h1><p className="mt-7 flex items-center gap-2 text-sm text-[#172d46]/65"><CalendarDays className="size-4"/>{date(article.publishedAt||article.createdAt)}</p>{article.coverImage&&<img src={article.coverImage} alt="" className="mt-12 aspect-[16/7] w-full rounded-[2rem] object-cover"/>}<div className="article-prose mt-12 space-y-6 text-lg leading-8 text-[#172d46]/85">{body.split(/\n\s*\n/).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></article></main>;
}
