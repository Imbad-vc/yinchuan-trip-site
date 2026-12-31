export const trains = [
  {day:1, sale:11, route:'成都南 → 攀枝花南', code:'D651', time:'07:04–12:39', alt:'D5851 成都东 09:20–14:08。改乘这班就缩短矿区散步，午餐在车上解决。'},
  {day:4, sale:14, route:'攀枝花南 → 米易东', code:'D654', time:'10:08–10:42', alt:'D576 08:53–09:33。想早点存行李、沿河散步可选这班。'},
  {day:5, sale:15, route:'米易东 → 西昌西', code:'D684', time:'13:50–14:41', alt:'若午后班次调整，优先查 11:30 左右直达车，午餐改在西昌吃。'},
  {day:7, sale:17, route:'西昌西 → 成都南', code:'D640', time:'17:29–20:25', alt:'D5878 16:17–19:47。选早班须按时离开礼州，先取行李再进站。'}
]

export function WinterGuide(){
  return <div className="winter-guide">
    <h3>四段直达动车</h3>
    <p>按 2026 年 12 月时刻表推荐，2027 年 1 月班次尚待确认。按含当天 15 天预售期推算，提前一天在 12306 查出发站起售时间。</p>
    <div className="prepare-grid">
      {trains.map(t=><article key={t.code}>
        <p className="eyebrow">1 月 {24+t.day} 日乘车 · 预计 1 月 {t.sale} 日开售</p>
        <h3>{t.route}</h3>
        <strong>{t.code}　{t.time}</strong>
        <p>{t.alt}</p>
      </article>)}
    </div>
    <a className="text-link" href="https://hzfw.12306.cn/zgzfw/resources/h5/qssjcx-h5.html" target="_blank" rel="noreferrer">查询各站起售时间 ↗</a>
  </div>
}

export function Tickets(){
  return <article className="hotel">
    <h3>预约与购票清单</h3>
    <p><strong>1/26　中国三线建设博物馆</strong><br/>常设展免费。周二通常 09:00–17:00 开放，16:30 停止入馆。散客带身份证，按以往规则现场领券，团体提前预约。出发前一天致电 <a href="tel:08123343331">0812-3343331</a> 确认是否改为线上预约。</p>
    <p><strong>1/27　迤沙拉红墙与峡谷</strong><br/>未查到村落街巷需提前购票的通知。先确认旅游专线、峡谷接驳的售票点和返程，再决定是否去观景台。车费另计。</p>
    <p><strong>1/28　新山梯田 · 备选太阳谷</strong><br/>提前确认梯田灌水情况和上下山路况，约好返程车。改去太阳谷时先问清非住客入园范围和费用。</p>
    <p><strong>1/29–31　建昌古城、邛海、礼州</strong><br/>古城街巷和集市暂不安排预购票。邛海湿地以往可扫码免费入园，带手机和身份证，预留 15 分钟看入口指引。游船、演出等另计。周六再核实礼州周日是否开集。</p>
    <p className="fine">以上按散客自由行整理，临时限流和开放安排以当天公告为准。</p>
  </article>
}
