import {winterDays} from './winter-data'
import type {MapDay, Place} from './trip-map'

// 高德地点检索返回 GCJ-02 坐标，直接用于 JS API。
function stop(city:string,name:string,lng:number,lat:number,travel:string,keyword=name):Place {
  return {city,name,lng,lat,travel,keyword,gcj:true,note:city+' · 高德地点参考，出发前确认入口。',
    source:'https://uri.amap.com/marker?position='+lng+','+lat+'&name='+encodeURIComponent(name)}
}
const p='攀枝花市', m='米易县', x='西昌市'
export const winterPlaces = {
  noodles:restaurant(p,'小倪羊肉米线馆',101.740365,26.487541,'土城南街中楼2号','南站出发约 3.7 km，先查公交。'),
  song:restaurant(p,'宋艳华餐馆（凤凰美食城店）',101.710401,26.579687,'人民街与凤凰东街交叉口附近','从渡口桥南乘公交去凤凰美食城。','宋艳华餐厅'),
  farm:restaurant(p,'迤沙拉郑家姐妹农家菜',101.872522,26.216415,'平地镇迤沙拉村四组3号','村内步行前往，午餐时确认观景台接驳。'),
  jelly:restaurant(m,'撒莲曾凉粉（桥东店）',102.110582,26.884818,'桥东街20号','米易东站乘公交到县城，不去撒莲镇总店。'),
  pot:restaurant(m,'幺妹铜火锅',102.109479,26.892641,'激情广场步行街附近','下山直接到激情广场，餐后步行去河滨公园。'),
  bbq:restaurant(x,'李小肠烧烤（建昌古城店）',102.271778,27.892067,'涌泉街6-7-9号','大通门旁步行约 120 米。','老号李小肠古城店'),
  fish:restaurant(x,'湖光山色·邛海鱼庄',102.276543,27.831149,'海滨中路131号','从观鸟岛沿湖步行或乘公交去邛海公园。'),
  yi:restaurant(x,'彝风人家（创业园区店）',102.274827,27.875424,'东南街40号','日落后乘公交回城区用餐。'),
  panStay:area(p,'竹湖园公园',101.723493,26.576286,800,'优先攀枝花大道东段公交站附近，方便去九附六和凤凰美食城。'),
  miStay:area(m,'河滨公园公交站',102.108597,26.886902,600,'找安宁河沿岸靠桥东街的住处，方便步行吃饭、沿河散步。'),
  xiStay:area(x,'大成商业广场',102.261692,27.887511,700,'优先龙眼井街沿线，兼顾古城和大成站。确认退房后能寄存行李。'),
  south:stop(p,'攀枝花南站',101.748066,26.468081,'出站先到仁和吃米线，再进城。'),
  mine:stop(p,'兰谱路',101.732939,26.600256,'公交到兰尖社区附近，沿街步行。'),
  market:stop(p,'九附六农贸市场',101.731875,26.573875,'公交到市场附近，步行逛早市。'),
  museum:stop(p,'攀枝花中国三线建设博物馆',101.733389,26.520756,'从市场乘公交跨区，预留换乘时间。'),
  street:stop(p,'大渡口街',101.70084,26.549438,'午休后乘公交到大渡口，再步行。'),
  bridge:stop(p,'新渡口大桥',101.698343,26.553821,'从老街步行到桥南看江景。'),
  yintai:stop(p,'银泰城公交站',101.72726,26.509863,'从紫荆巷乘 63 路或从竹湖园·攀大附院乘 9 路，下车核对专线站牌。'),
  village:stop(p,'迤沙拉历史文化景区',101.871641,26.219146,'银泰城换旅游专线，到村先问返程上车点。'),
  canyon:stop(p,'金沙江观景台',101.875412,26.19415,'先确认风车公园门口的观景台专线是否从村内发车，不能衔接就只逛古村。','迤沙拉金沙江大峡谷观景台'),
  east:stop(m,'米易东站',102.128306,26.905952,'公交到县城，先吃凉粉再寄存行李。'),
  terraces:stop(m,'新山傈僳梯田',102.157198,26.809014,'从县城预约往返车，约定 16:20 接回。','米易梯田'),
  valley:stop(m,'金杯半山·米易太阳谷',102.112858,26.822469,'先确认访客入口，再约车往返，16:50 下山。','米易太阳谷'),
  river:stop(m,'河滨公园',102.108585,26.889938,'从县城步行到安宁河畔。'),
  west:stop(x,'西昌西站',102.161793,27.868233,'进出城区先查公交，带行李预留换乘时间。'),
  shops:stop(x,'上顺城街',102.268777,27.891705,'公交到顺城街口后步行。'),
  gate:stop(x,'大通门',102.270994,27.891409,'从顺城街步行进建昌古城。'),
  birds:stop(x,'观鸟岛湿地公园',102.269169,27.846182,'公交到观鸟岛附近，步行观鸟。'),
  wetland:stop(x,'烟雨鹭洲湿地公园',102.276929,27.863202,'备选湿地，和观鸟岛二选一。'),
  bus:stop(x,'大成站',102.261158,27.886407,'城区公交参考起点，去礼州前确认发车站。','大成公交站'),
  fair:stop(x,'礼州古镇',102.17687,28.05089,'公交到礼州后步行，提前核实赶集日。'),
}

function restaurant(city:string,name:string,lng:number,lat:number,address:string,travel:string,keyword=name):Place {
  return {...stop(city,name,lng,lat,travel,keyword),kind:'restaurant',note:city+' · '+address}
}
function area(city:string,anchor:string,lng:number,lat:number,radius:number,travel:string):Place {
  return {...stop(city,anchor+'住宿圈',lng,lat,travel,anchor),kind:'hotel',area:true,radius,
    note:anchor+'周边 '+radius+' 米内选酒店。路线暂按中心地标计算，尚未选定酒店。'}
}

type Key=keyof typeof winterPlaces
export const stays = [
  ['01.25 — 28','panStay','3 晚'],
  ['01.28 — 29','miStay','1 晚'],
  ['01.29 — 31','xiStay','2 晚'],
] as const
const stops:Key[][]=[
  ['south','noodles','panStay','mine','panStay'],
  ['panStay','market','museum','panStay','street','bridge','song','panStay'],
  ['panStay','yintai','village','farm','canyon','village','yintai','panStay'],
  ['east','jelly','miStay','terraces','pot','river','miStay'],
  ['west','xiStay','shops','gate','bbq','xiStay'],
  ['xiStay','birds','wetland','fish','yi'],
  ['xiStay','bus','fair','bus','xiStay','west']
]
const meals:[Key,string,string,string,string][][]=[
  [['noodles','13:15','午餐','盐边羊肉米线，试试青花椒和薄荷。','10–15']],
  [['market','07:30','早市','早餐随摊选，看看时令果蔬。','10'],
   ['song','17:45','晚餐','老盐边豆笙、盐边牛肉、油底肉，配时蔬。','20–40']],
  [['farm','12:00','午餐','问当天农家菜，选土鸡和时令蔬菜。','15–30']],
  [['jelly','11:30','午餐','撒莲凉粉，搭配县城小吃。','10'],
   ['pot','17:30','晚餐','两人先点小锅，试试土鸡、腊猪蹄和丸子。','30']],
  [['bbq','17:45','晚餐','老号李小肠，点烤小肠、小猪肉和烤小瓜。','30–60']],
  [['fish','11:30','午餐','先问鱼种、斤价和重量，搭配时蔬。','15–30'],
   ['yi','18:30','晚餐','小份坨坨肉、苦荞粑粑和酸菜洋芋汤。','20–30']],
  [['fair','08:00','赶集','礼州油糕和集市小吃，出发前确认集期。','10']]
]
export const winterMapDays:MapDay[]=winterDays.map(({city},i)=>({
  segmentModes:i===3?['transit','walk','drive','drive','walk','walk']:undefined,city,places:stops[i],
  food:meals[i].map(([place,time,role,note,minutes])=>({
    place,time,role,note,name:winterPlaces[place].name,wait:'预留 '+minutes+' 分钟等候'
  })),
  segments:i===5?[['xiStay','birds'],['birds','fish'],['fish','yi'],['yi','xiStay'],
    ['xiStay','wetland'],['wetland','fish']]:undefined,
}))

export const valleyMapDays= winterMapDays.map((day,i)=>i===3
  ? {...day,places:day.places.map(key=>key==='terraces'?'valley':key)}
  : day)
