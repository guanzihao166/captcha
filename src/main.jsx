import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Button,
  Card,
  Divider,
  Input,
  Message,
  Progress,
  Select,
  Statistic,
  Switch,
  Tag,
  Tooltip,
} from '@arco-design/web-react';
import {
  Activity,
  Check,
  ChevronRight,
  CircleHelp,
  Code2,
  Gauge,
  Globe2,
  KeyRound,
  MousePointer2,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Wifi,
} from 'lucide-react';
import '@arco-design/web-react/dist/css/arco.css';
import './styles.css';

const modes = [
  { key: 'click', label: '点击验证', note: '明确的人机确认', icon: MousePointer2 },
  { key: 'invisible', label: '无感验证', note: '风险评分驱动', icon: Sparkles },
  { key: 'slider', label: '滑动验证', note: '图像位置校验', icon: SlidersHorizontal },
];

const activitySeed = [
  ['09:42:18', 'challenge.created', 'Singapore · 203.0.113.42', 'blue'],
  ['09:41:55', 'verify.passed', 'Tokyo · 198.51.100.9', 'green'],
  ['09:41:26', 'risk.scored', 'Frankfurt · 192.0.2.17', 'orange'],
];

function App() {
  const [mode, setMode] = useState('click');
  const [verified, setVerified] = useState(false);
  const [slider, setSlider] = useState(18);
  const [risk, setRisk] = useState(12);
  const [auto, setAuto] = useState(true);
  const [siteKey, setSiteKey] = useState('site_demo_7f4a…');
  const [activity, setActivity] = useState(activitySeed);
  const dragRef = useRef(false);

  useEffect(() => {
    setVerified(false);
    setSlider(18);
    if (mode === 'invisible' && auto) {
      const timer = setTimeout(() => {
        setRisk(4);
        setVerified(true);
        setActivity((items) => [['09:42:31', 'verify.passed', 'Edge runtime · score 0.96', 'green'], ...items].slice(0, 4));
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [mode, auto]);

  const current = useMemo(() => modes.find((item) => item.key === mode), [mode]);

  const setSliderFromPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const next = Math.max(6, Math.min(92, ((event.clientX - rect.left) / rect.width) * 100));
    setSlider(next);
    if (next > 80 && Math.abs(next - 86) < 5) setVerified(true);
  };

  const beginClickCheck = () => {
    setVerified(false);
    setTimeout(() => {
      setVerified(true);
      setActivity((items) => [['09:42:35', 'verify.passed', 'Click signal · 184 ms', 'green'], ...items].slice(0, 4));
    }, 350);
  };

  const refreshChallenge = () => {
    setVerified(false);
    setSlider(18);
    Message.info('已生成新的滑动挑战');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><ShieldCheck size={19} /></div><div><div className="brand-name">captcha</div><div className="brand-sub">EDGE CONSOLE</div></div></div>
        <div className="workspace-switch"><div className="workspace-dot">C</div><div><div className="workspace-title">captcha / production</div><div className="workspace-meta">Workspace · 华东 1</div></div><ChevronRight size={15} /></div>
        <nav className="nav"><div className="nav-section">工作区</div><a className="nav-item active"><Gauge size={16} />验证概览</a><a className="nav-item"><Activity size={16} />实时事件 <span className="nav-badge">24</span></a><a className="nav-item"><Globe2 size={16} />站点配置</a><div className="nav-section nav-gap">开发</div><a className="nav-item"><Code2 size={16} />集成文档</a><a className="nav-item"><KeyRound size={16} />密钥管理</a></nav>
        <div className="sidebar-bottom"><div className="edge-status"><span className="pulse"></span><div><strong>Edge runtime</strong><small>所有区域运行正常</small></div><Tooltip content="边缘节点状态"><CircleHelp size={15} /></Tooltip></div><div className="user-row"><div className="avatar">M</div><div><strong>Mingderlin</strong><small>管理员</small></div><span className="user-more">•••</span></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div><div className="eyebrow"><span className="crumb">Workspace</span><ChevronRight size={13} /><span>验证概览</span></div><h1>验证工作台</h1><p className="subtitle">在发布到边缘节点前，快速检查每一种人机验证体验。</p></div><div className="top-actions"><Tag color="green" bordered={false}><span className="tag-dot"></span>服务正常</Tag><Button icon={<Terminal size={15} />} type="secondary">API 控制台</Button><div className="top-avatar">M</div></div></header>

        <section className="stats-grid"><Stat icon={<Activity size={17} />} label="今日验证请求" value="128,430" change="+18.6%" tone="blue" /><Stat icon={<Check size={17} />} label="通过率" value="98.72%" change="+0.8%" tone="green" /><Stat icon={<Gauge size={17} />} label="平均响应" value="84 ms" change="-12 ms" tone="purple" /><Stat icon={<Wifi size={17} />} label="活跃边缘节点" value="42" change="全球" tone="orange" /></section>

        <section className="content-grid">
          <Card className="verification-card" bordered={false}>
            <div className="card-heading"><div><div className="section-kicker">INTERACTIVE PREVIEW</div><h2>验证体验预览</h2></div><Tag color="arcoblue" bordered={false}>v2.4.0</Tag></div>
            <div className="mode-tabs">{modes.map(({ key, label, note, icon: Icon }) => <button key={key} className={`mode-tab ${mode === key ? 'selected' : ''}`} onClick={() => setMode(key)}><span className="mode-icon"><Icon size={17} /></span><span><strong>{label}</strong><small>{note}</small></span>{mode === key && <Check size={15} className="mode-check" />}</button>)}</div>
            <Divider />
            <div className="challenge-panel">
              {mode === 'click' && <ClickChallenge verified={verified} onVerify={beginClickCheck} />}
              {mode === 'invisible' && <InvisibleChallenge verified={verified} risk={risk} auto={auto} setAuto={setAuto} />}
              {mode === 'slider' && <SliderChallenge verified={verified} slider={slider} onPointer={setSliderFromPointer} onRefresh={refreshChallenge} dragRef={dragRef} />}
            </div>
            <div className="challenge-footer"><span><ShieldCheck size={14} />隐私优先 · 不存储个人数据</span><span className="challenge-id">Challenge ID: ch_8a41…</span></div>
          </Card>

          <div className="right-stack"><Card className="config-card" bordered={false}><div className="card-heading"><div><div className="section-kicker">RUNTIME CONFIG</div><h2>运行配置</h2></div><Button type="text" icon={<RefreshCw size={15} />} onClick={() => Message.success('配置已同步')} /></div><div className="config-row"><div><strong>自动模式</strong><small>根据风险评分选择挑战</small></div><Switch checked={auto} onChange={setAuto} /></div><div className="config-row"><div><strong>站点密钥</strong><small>用于前端初始化 SDK</small></div><Input value={siteKey} onChange={setSiteKey} size="small" className="key-input" /></div><div className="config-row"><div><strong>失败策略</strong><small>挑战失败后的处理方式</small></div><Select defaultValue="retry" size="small" options={[{ value: 'retry', label: '允许重试' }, { value: 'block', label: '直接拦截' }]} /></div><Button long type="primary" icon={<Code2 size={15} />}>查看接入代码</Button></Card><Card className="score-card" bordered={false}><div className="card-heading"><div><div className="section-kicker">LIVE SIGNAL</div><h2>实时风险信号</h2></div><span className="live-dot">LIVE</span></div><div className="score-content"><div className="score-ring"><Progress percent={100 - risk} type="circle" size={96} strokeWidth={7} color="#1b5cff" showText={false} /><div className="score-value"><strong>{(1 - risk / 100).toFixed(2)}</strong><small>可信度</small></div></div><div className="score-details"><div><span>设备指纹</span><strong className="ok">低风险</strong></div><div><span>行为轨迹</span><strong className="ok">自然</strong></div><div><span>网络信誉</span><strong>良好</strong></div></div></div></Card></div>
        </section>

        <section className="activity-section"><div className="section-title-row"><div><div className="section-kicker">RECENT ACTIVITY</div><h2>最近验证事件</h2></div><Button type="text" icon={<Activity size={15} />}>查看全部</Button></div><Card className="activity-card" bordered={false}><div className="activity-head"><span>时间</span><span>事件</span><span>来源</span><span>状态</span></div>{activity.map(([time, event, source, color]) => <div className="activity-row" key={`${time}-${event}`}><span className="muted">{time}</span><span className="event-name"><span className={`event-icon ${color}`}><Activity size={13} /></span>{event}</span><span className="muted">{source}</span><Tag color={color === 'green' ? 'green' : color === 'orange' ? 'orange' : 'arcoblue'} bordered={false}>{color === 'green' ? '已通过' : color === 'orange' ? '已评分' : '已创建'}</Tag></div>)}</Card></section>
        <footer className="footer"><span>captcha edge console · API v2</span><span><a>状态页</a><a>开发者文档</a><a>隐私政策</a></span></footer>
      </main>
    </div>
  );
}

function Stat({ icon, label, value, change, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className={`stat-change ${tone}`}>{change}</div></div>; }
function ClickChallenge({ verified, onVerify }) { return <div className="challenge-center"><div className={`verify-box ${verified ? 'verified' : ''}`} onClick={onVerify}>{verified ? <Check size={27} /> : <span className="checkbox-ui"></span>}<span>{verified ? '验证通过' : '我不是机器人'}</span></div><p className="challenge-hint">点击复选框完成验证</p></div>; }
function InvisibleChallenge({ verified, risk, auto, setAuto }) { return <div className="invisible-view"><div className={`invisible-orbit ${verified ? 'done' : ''}`}><div className="orbit-core">{verified ? <Check size={29} /> : <Sparkles size={28} />}</div><i></i><i></i><i></i></div><div className="invisible-copy"><h3>{verified ? '验证已在后台完成' : '正在分析访问环境'}</h3><p>{verified ? '低风险访问，无需打扰用户' : '设备、网络与行为信号正在边缘节点上实时评估'}</p><div className="signal-bar"><span style={{ width: `${100 - risk}%` }}></span></div><small>当前可信度 {(1 - risk / 100).toFixed(2)} · {auto ? '自动模式开启' : '等待触发'}</small></div><Switch checked={auto} onChange={setAuto} className="invisible-switch" /></div>; }
function SliderChallenge({ verified, slider, onPointer, onRefresh, dragRef }) { return <div className="slider-view"><div className="slider-instruction"><div><h3>将拼图滑到正确位置</h3><p>拖动下方滑块，完成图像校验</p></div><Tooltip content="刷新挑战"><Button type="text" icon={<RefreshCw size={16} />} onClick={onRefresh} /></Tooltip></div><div className={`puzzle-image ${verified ? 'verified' : ''}`}><div className="puzzle-slot" style={{ left: '76%' }}></div><div className="puzzle-piece" style={{ left: `${slider}%` }}></div><div className="image-overlay">{verified && <span><Check size={16} />位置匹配</span>}</div></div><div className="slider-track" onPointerDown={(e) => { dragRef.current = true; e.currentTarget.setPointerCapture(e.pointerId); onPointer(e); }} onPointerMove={(e) => dragRef.current && onPointer(e)} onPointerUp={() => { dragRef.current = false; }}><div className="slider-progress" style={{ width: `${slider}%` }}></div><div className="slider-thumb" style={{ left: `${slider}%` }}><ChevronRight size={17} /></div><span>向右滑动完成验证</span></div></div>; }

createRoot(document.getElementById('root')).render(<App />);
