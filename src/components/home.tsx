'use client';
import {useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {GrowthGoalChart} from './home-growth-goal-chart';
import {HomeSearchInterest} from './home-search-interest';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import snapshot from '../../public/data/growth-performance.json';
import {EmergingDemand} from './emerging-demand';
import {HomeProductBenchmark} from './home-product-benchmark';
export {Activity} from './home-activity';
const fmt=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
export function Home(){
 const {lang,records}=useApp();const ko=lang==='ko',t=(en:string,kr:string)=>ko?kr:en;
 const [d,setD]=useState(snapshot);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let live=true;fetch('/data/growth-performance.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(live&&v?.months?.length&&v?.channels?.length)setD(v)}).catch(()=>{});return()=>{live=false}},[]);
 const months=[...d.months].sort((a,b)=>a.period.localeCompare(b.period)),latest=months.at(-1)!,prev=months.at(-2);
 const channels=(d.channels as [string,string,number][]).filter(c=>typeof c[2]==='number'&&Number.isFinite(c[2])&&c[2]>0).sort((a,b)=>Number(b[2])-Number(a[2]));
 const search=Number(channels.find(c=>c[0]==='Search')?.[2]??0);
 const bounce=typeof d.engagement?.bounceRate==='number'&&Number.isFinite(d.engagement.bounceRate)&&d.engagement.bounceRate>0?d.engagement.bounceRate:null;
 // Acquisition target is a proposed planning target, not a company-reported KPI.
 const visitBaseline=Number((d as any).baselineVisits??months.at(-2)?.visits??latest.visits);
 const visitTarget=Number((d as any).targets?.visits??Math.round(visitBaseline*1.3));
 const visitGoal=visitBaseline>0?((visitTarget/visitBaseline-1)*100).toFixed(1):'';
 /* The scale ends exactly at the proposed target, so this card's end label and the KPI chart always read the same Target number. */
 const axisMax=visitTarget>0?visitTarget:Math.max(latest.visits,prev?.visits??0,1); const ratio=prev?Math.min(100,prev.visits/axisMax*100):0;
 return <div className={shared.home+' '+s.home} data-overview-shell>
 <header className={s.heading}><h1>{t('Growth overview','성장 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
   <EmergingDemand/>
  <section className={s.card+' '+s.kpiGoal} data-kpi-light data-growth-pattern aria-label={t('Growth metrics','성장 지표')}>
   <div className={s.patternHead}><span className={s.kpiTitleGroup}><h2>{t('User acquisition','사용자 유입')}</h2><a className={s.kpiSourceTiny} href={d.source} target="_blank" rel="noreferrer" title={latest.period.replace('-','.')+' · '+t('Traffic estimate','트래픽 추정')}>{t('Est.','추정')}</a></span></div>
   {/* The middle Overview card is the single User acquisition insight: white card, measured series + proposed January target (GrowthGoalChart). */}
   <div className={s.kpiHeadline}><div className={s.kpiValue} aria-live="polite">{latest.visits>0?fmt(latest.visits):'—'}</div></div>
   <GrowthGoalChart months={months} target={visitTarget} targetLabel={Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(visitTarget)} goal={visitGoal?'+'+visitGoal+'%':''} ko={ko}/>
  </section>
  <HomeProductBenchmark ko={ko}/>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat search={search} bounce={bounce}/></div>
 <dialog ref={dialog} className={s.dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className={s.dialogHead}><strong>{t('Performance details','성장 실적 상세')}</strong><button aria-label={t('Close','닫기')} onClick={()=>dialog.current?.close()}><X size={19}/></button></div><HomeSearchInterest records={records} lang={lang}/></dialog>
 </div>;
}
