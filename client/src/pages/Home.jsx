import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import Message from "../components/Message";

const categoryMeta = [
  ["All", "✨"], ["Men", "👔"], ["Women", "👗"], ["Kids", "🧒"], ["Mobiles", "📱"],
  ["Electronics", "💻"], ["Shoes", "👟"], ["Bags", "👜"], ["Beauty", "💄"],
  ["Sports", "🏀"], ["Home & Kitchen", "🏠"], ["Accessories", "⌚"], ["Unisex", "🧥"]
];

export default function Home(){
 const [searchParams,setSearchParams]=useSearchParams();
 const keyword=searchParams.get("keyword")||""; const category=searchParams.get("category")||""; const pageNumber=searchParams.get("page")||1;
 const [data,setData]=useState({products:[],page:1,pages:1,count:0}); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
 useEffect(()=>{(async()=>{try{setLoading(true);const q=new URLSearchParams({pageNumber,limit:"100"});if(keyword)q.set("keyword",keyword);if(category)q.set("category",category);const {data}=await api.get(`/products?${q}`);setData(data);setError("");}catch(e){setError(e.response?.data?.message||"Unable to load products right now.")}finally{setLoading(false)}})()},[keyword,category,pageNumber]);
 const title=keyword?`Results for "${keyword}"`:category?category:"Shop our collection";
 const setCategory=(value)=>setSearchParams(value?{category:value}:{ });
 return <div className="pb-12">
  {!keyword&&!category&&<><section className="hero-shell"><div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16 grid md:grid-cols-2 items-center gap-8"><div><p className="uppercase tracking-[0.2em] text-sm font-extrabold text-primary mb-4">Best quality products</p><h1 className="text-4xl md:text-6xl font-black leading-tight text-gray-950">Welcome to <span className="text-primary">SAQIBKART</span></h1><p className="text-lg md:text-xl text-gray-600 mt-5 max-w-xl">Your one-stop shop for quality products, great prices and a shopping experience you can trust.</p><div className="flex flex-wrap gap-3 mt-7"><Link to="#products" className="bg-primary text-white px-7 py-3 rounded-xl font-bold">Shop Now →</Link><Link to="/cart" className="border border-primary text-primary px-7 py-3 rounded-xl font-bold">View Cart</Link></div></div><div className="flex justify-center md:justify-end"><img src="/images/hero.jpg" alt="Shopping cart and bags" className="hero-image"/></div></div></section><section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-2 relative z-10"><div className="benefit-grid">{[["🚚","Free Delivery","On orders over PKR 2,000"],["🛡️","Secure Payment","Safe and reliable checkout"],["↩️","Easy Returns","7 days easy returns"],["🎧","24/7 Support","We are here to help"]].map(([icon,t,text])=><div key={t} className="benefit-item"><span className="text-2xl">{icon}</span><div><p className="font-bold text-gray-900">{t}</p><p className="text-xs text-gray-500">{text}</p></div></div>)}</div></section></>}
  <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10">
   <div className="flex flex-wrap items-end justify-between gap-4 mb-5"><div><p className="text-primary font-bold text-sm uppercase tracking-widest">{keyword?"Search":category?"Category":"Browse"}</p><h2 className="text-3xl md:text-4xl font-black text-gray-950 mt-1">{title}</h2>{data.count>0&&<p className="text-sm text-gray-500 mt-1">{data.count} products available</p>}</div><Link to="/cart" className="border border-primary text-primary px-5 py-2.5 rounded-xl font-bold">🛒 View Cart</Link></div>
   <div className="category-strip mb-7">{categoryMeta.map(([c,icon])=><button key={c} onClick={()=>setCategory(c==="All"?"":c)} className={`category-chip ${(c==="All"&&!category)||(c===category)?"active":""}`}><span>{icon}</span>{c}</button>)}</div>
   {loading?<Loader/>:error?<Message variant="danger">{error}</Message>:data.products.length===0?<Message variant="info">No products found in this category. Try another category or search term.</Message>:<><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{data.products.map((p, index)=><ProductCard key={p._id} product={p} priority={index < 8}/>)}</div>{data.pages>1&&<div className="flex justify-center gap-2 mt-10">{[...Array(data.pages).keys()].map(x=><button key={x+1} onClick={()=>setSearchParams({...(keyword?{keyword}:{}),...(category?{category}:{}),page:x+1})} className={`px-4 py-2 rounded-lg border font-semibold ${Number(pageNumber)===x+1?"bg-primary text-white border-primary":"bg-white text-gray-700"}`}>{x+1}</button>)}</div>}</>}
  </section></div>
}
