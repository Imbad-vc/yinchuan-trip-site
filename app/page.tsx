'use client'
import {useState} from 'react'
import {Mountain, MapPin, ArrowUpRight, CalendarDays, BedDouble, BusFront, Coffee} from 'lucide-react'
import {Tabs,TabsList,TabsTrigger,TabsContent} from '@/components/ui/tabs'
import {WinterGuide,Tickets,trains} from './winter-guide'
import TripMap from './trip-map'
import {stays,valleyMapDays,winterMapDays,winterPlaces} from './winter-map'
import {miyiDay,winterDays} from './winter-data'

function Valley(){
  return <figure>
    <svg viewBox="0 0 540 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="540" height="240" fill="#eee1c4"/>
      <circle cx="364" cy="76" r="43" fill="#d67c47"/>
      <path fill="#c6b28a" d="M0 83L94 40 196 97 240 73 328 117 448 61 540 102V240H0Z"/>
      <path fill="#899477" d="M0 53Q93 72 164 108T313 134L407 109 540 59V240H0Z"/>
      <path fill="#546e5f" d="M0 101Q80 95 164 138T346 151L540 94V240H0Z"/>
      <path fill="#e6dabc" d="M300 143Q454 154 282 173T368 240H183Q84 190 258 169T300 143"/>
      <path fill="#344e42" d="M0 144L93 162 211 240H0ZM540 131L448 158 322 212 393 240H540Z"/>
    </svg>
    <figcaption>攀枝花 3 晚　／　米易 1 晚　／　西昌 2 晚</figcaption>
  </figure>
}

export default function Home(){
  const [day,setDay]=useState(1)
  const [valley,setValley]=useState(false)
  const itinerary=valley?valleyMapDays:winterMapDays
  const days=winterDays.map((d,i)=>i===3&&valley?miyiDay(true):d)
  return <>
    <header className="topbar">
      <a href="#" className="brand"><Mountain/>行间 <small>TRAVEL NOTES</small></a>
      <nav><a href="#itinerary">每日行程</a><a href="#prepare">交通、住宿与门票</a></nav>
      <span className="edition">四川 · 2027 冬</span>
    </header>
    <main>
      <section className="intro">
        <div>
          <p className="eyebrow">SOUTHWEST SICHUAN / JAN 2027</p>
          <h1>川西南，向阳走。</h1>
          <p className="intro-copy">在攀枝花逛早市、走矿区老街，到米易看{valley?"太阳谷":"新山梯田"}。<br/>最后两晚住西昌，清晨看候鸟，周日去礼州赶集。</p>
          <div className="meta"><span><CalendarDays/>暂定 2027.01.25 — 01.31</span><span><BedDouble/>七天六晚</span></div>
        </div>
        <Valley/>
      </section>
      <div className="trip-rule"><span>成都 → 攀枝花 → 米易 → 西昌 → 成都</span><span>城际动车 · 市内公交与步行优先</span></div>
      <section id="itinerary">
        <div className="heading"><div><p className="eyebrow">THE ITINERARY</p><h2>沿途七日</h2></div><span className="muted">点地点名称，在高德地图中查找</span></div>
        <Tabs value={day} onValueChange={v=>setDay(Number(v))}>
          <TabsList className="day-tabs winter-tabs" aria-label="行程日期">
            {winterDays.map((d,i)=><TabsTrigger key={d.short} value={i+1} className="day-tab">
              <span>01 / {25+i}<small>周{'一二三四五六日'[i]}</small></span>{d.short}
            </TabsTrigger>)}
          </TabsList>
          {days.map((d,i)=><TabsContent key={d.short} value={i+1}>
            {i===3&&<div className="miyi-choice" role="group" aria-label="米易下午行程">
              <button type="button" aria-pressed={!valley} onClick={()=>setValley(false)}>主选 · 新山梯田</button>
              <button type="button" aria-pressed={valley} onClick={()=>setValley(true)}>备选 · 太阳谷</button>
            </div>}
            <div className="day-layout">
              <article>
                <div className="daily-title"><span className="large-number">0{i+1}</span><div>
                  <p className="eyebrow">1 月 {25+i} 日 · {d.city}</p><h3>{d.title}</h3>
                </div></div>
                {trains.filter(t=>t.day===i+1).map(t=><a className="winter-ticket" key={t.code} href="#prepare">
                  <strong>{t.code}　{t.time}</strong>　{t.route} · 参考班次 ↓
                </a>)}
                <ol className="timeline winter-events">
                  {d.events.map(([time,title,details,place])=><li key={title}>
                    <time>{time}</time><div><h4>{title}</h4><p>{details}</p>
                    {place&&<a className="place-link" href={'https://uri.amap.com/search?'+new URLSearchParams({keyword:d.city+' '+place,city:d.city==='米易'?'攀枝花':d.city,callnative:'0'})} target="_blank" rel="noreferrer"><MapPin/>{place}<ArrowUpRight/></a>}
                    </div>
                  </li>)}
                </ol>
              </article>
              <aside className="winter-map">
                <div className="winter-travel">
                <div className="map-heading"><span><BusFront/> 当天怎么走</span></div>
                <p>{d.travel}</p>
                {i===2&&<a className="text-link" href="https://www.sohu.com/a/978548403_120713365" target="_blank" rel="noreferrer">查看仁和融媒 2026 年专线公告 ↗</a>}
                <div className="tip"><Coffee/><p>{d.tip}</p></div>
                <p><BedDouble size={17}/> {i===6?'当晚回成都':winterPlaces[stays[i<3?0:i===3?1:2][1]].name}</p>
                </div>
                <TripMap key={String(valley)} day={i+1} itinerary={itinerary} places={winterPlaces}/>
              </aside>
            </div>
          </TabsContent>)}
        </Tabs>
      </section>
      <section id="prepare">
        <div className="heading"><div><p className="eyebrow">BEFORE YOU GO</p><h2>交通、住宿与门票</h2></div>
          <a className="text-link" href="https://www.12306.cn/" target="_blank" rel="noreferrer">打开 12306 <ArrowUpRight/></a>
        </div>
        <WinterGuide/>
        <div className="prepare-grid">
          <article><h3>三处落脚点</h3>
            {stays.map(([date,key,nights])=>{
              const area=winterPlaces[key]
              return <div className="booking-row" key={key}><time>{date}</time><div>
                <strong>{area.city} · {nights}</strong>
                <p>{area.keyword}周边 {area.radius} 米</p><p>{area.travel}</p>
                <a className="place-link" href={'https://uri.amap.com/search?'+new URLSearchParams({keyword:area.city+''+area.keyword+'附近酒店',city:area.city!,callnative:'0'})} target="_blank" rel="noreferrer">查找附近酒店 <ArrowUpRight/></a>
              </div></div>
            })}
            <p className="fine">地图虚线圈为建议选房范围，尚未预订。等位时间为行程预留，非实时排队数据。</p>
          </article>
          <Tickets/>
        </div>
      </section>
      <footer><span><Mountain/> 川西南 · 冬日七日</span><a href="#">回到顶部 ↑</a></footer>
    </main>
  </>
}
