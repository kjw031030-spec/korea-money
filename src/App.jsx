import React, { useState, useEffect, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Settings,
  Plus,
  Trash2,
  X,
  Calendar,
  BarChart3,
  Newspaper,
  Database,
  Check,
  Copy,
  Sun,
  Moon,
  AlertCircle,
  ExternalLink,
  Search
} from 'lucide-react';

const DEFAULT_STOCKS = [
  { ticker: '005930', name: '삼성전자', market: 'KOSPI' },
  { ticker: '000660', name: 'SK하이닉스', market: 'KOSPI' },
  { ticker: '035420', name: 'NAVER', market: 'KOSPI' },
  { ticker: '005380', name: '현대차', market: 'KOSPI' },
  { ticker: '373220', name: 'LG에너지솔루션', market: 'KOSPI' },
  { ticker: '105560', name: 'KB금융', market: 'KOSPI' },
  { ticker: '247540', name: '에코프로비엠', market: 'KOSDAQ' },
  { ticker: '196170', name: '알테오젠', market: 'KOSDAQ' }
];

const INITIAL_BRIEFINGS = {
  '2026-12-26': {
    date: '2026-12-26',
    updatedAt: '16:05 KST',
    items: [
      {
        ticker: '005930',
        name: '삼성전자',
        market: 'KOSPI',
        closePrice: 54200,
        changeAmount: 900,
        changeRate: 1.69,
        volume: 18423100,
        foreignNet: 4120000,
        institutionNet: 1250000,
        individualNet: -5370000,
        reason: '연말 반도체 저가 매수세 유입과 외국인 순매수 전환으로 반등 마감했습니다.',
        news: ['외국인, 전기전자 업종 4거래일 만에 순매수 전환', '차세대 HBM 공급 확대 기대감 지속'],
        checkpoints: ['원/달러 환율 안정 여부', '연말 배당락 이후 수급 흐름']
      },
      {
        ticker: '000660',
        name: 'SK하이닉스',
        market: 'KOSPI',
        closePrice: 176500,
        changeAmount: 4200,
        changeRate: 2.44,
        volume: 3912400,
        foreignNet: 890000,
        institutionNet: 310000,
        individualNet: -1200000,
        reason: '글로벌 AI 서버 투자 확대 전망에 따른 기관·외국인 동반 매수로 강세를 보였습니다.',
        news: ['AI 메모리 수요 견조 확인, 내년 실적 눈높이 상향'],
        checkpoints: ['미국 빅테크 실적 가이던스', 'HBM4 개발 일정']
      },
      {
        ticker: '035420',
        name: 'NAVER',
        market: 'KOSPI',
        closePrice: 201500,
        changeAmount: -1500,
        changeRate: -0.74,
        volume: 642100,
        foreignNet: -85000,
        institutionNet: -42000,
        individualNet: 127000,
        reason: '최근 반등에 따른 단기 차익실현 매물이 출회되며 소폭 하락 마감했습니다.',
        news: ['연말 플랫폼 광고 성수기 효과 기대'],
        checkpoints: ['AI 검색 서비스 수익화 속도']
      },
      {
        ticker: '005380',
        name: '현대차',
        market: 'KOSPI',
        closePrice: 214000,
        changeAmount: 2500,
        changeRate: 1.18,
        volume: 518900,
        foreignNet: 112000,
        institutionNet: 64000,
        individualNet: -176000,
        reason: '환율 수혜 및 배당 매력 부각으로 외국인 매수세가 유입되었습니다.',
        news: ['하이브리드 판매 호조 지속', '주주환원 정책 기대감'],
        checkpoints: ['북미 관세 정책 동향', '1월 글로벌 판매량']
      },
      {
        ticker: '373220',
        name: 'LG에너지솔루션',
        market: 'KOSPI',
        closePrice: 358000,
        changeAmount: -6500,
        changeRate: -1.78,
        volume: 289400,
        foreignNet: -62000,
        institutionNet: -19000,
        individualNet: 81000,
        reason: '전기차 수요 둔화 우려가 이어지며 2차전지 섹터 전반이 약세를 보였습니다.',
        news: ['리튬 가격 약보합 지속에 따른 단기 부담'],
        checkpoints: ['ESS 수주 확대 여부', '유럽 전기차 보조금 정책']
      },
      {
        ticker: '105560',
        name: 'KB금융',
        market: 'KOSPI',
        closePrice: 86700,
        changeAmount: 1100,
        changeRate: 1.29,
        volume: 984200,
        foreignNet: 215000,
        institutionNet: 98000,
        individualNet: -313000,
        reason: '밸류업 및 연말 배당 수요가 맞물리며 안정적인 상승세를 기록했습니다.',
        news: ['금융지주 자사주 매입·소각 기조 유지'],
        checkpoints: ['금리 인하 속도에 따른 NIM 변화']
      },
      {
        ticker: '247540',
        name: '에코프로비엠',
        market: 'KOSDAQ',
        closePrice: 121400,
        changeAmount: -3100,
        changeRate: -2.49,
        volume: 812600,
        foreignNet: -143000,
        institutionNet: -87000,
        individualNet: 230000,
        reason: '양극재 판가 하락 부담과 코스닥 수급 약화로 하락 마감했습니다.',
        news: ['북미 신규 공장 가동률 추이 주목'],
        checkpoints: ['전방 고객사 재고 조정 마무리 시점']
      },
      {
        ticker: '196170',
        name: '알테오젠',
        market: 'KOSDAQ',
        closePrice: 318500,
        changeAmount: 9500,
        changeRate: 3.07,
        volume: 691300,
        foreignNet: 158000,
        institutionNet: 74000,
        individualNet: -232000,
        reason: '기술수출 마일스톤 기대감과 바이오 투자심리 개선으로 강한 상승세를 보였습니다.',
        news: ['코스닥 제약·바이오 대장주 수급 집중'],
        checkpoints: ['글로벌 파트너사 임상·허가 일정']
      }
    ]
  }
};

const STORAGE_WATCHLIST = 'kstock_watchlist_v1';
const STORAGE_HISTORY = 'kstock_history_v1';

const formatNum = (n) => (n == null ? '-' : Number(n).toLocaleString('ko-KR'));
const formatSigned = (n) => {
  if (n == null) return '-';
  const num = Number(n);
  return `${num > 0 ? '+' : ''}${num.toLocaleString('ko-KR')}`;
};

const SUPABASE_SQL = `-- K-STOCK DAILY Supabase 스키마
create table if not exists public.watchlist_stocks (
  id uuid primary key default gen_random_uuid(),
  ticker text not null unique,
  name text not null,
  market text not null check (market in ('KOSPI', 'KOSDAQ')),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.daily_briefings (
  id uuid primary key default gen_random_uuid(),
  briefing_date date not null,
  ticker text not null references public.watchlist_stocks(ticker) on delete cascade,
  close_price numeric(12, 2),
  change_amount numeric(12, 2),
  change_rate numeric(6, 2),
  volume bigint,
  foreign_net bigint,
  institution_net bigint,
  individual_net bigint,
  summary_reason text,
  news_items jsonb not null default '[]'::jsonb,
  checkpoints jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (briefing_date, ticker)
);

alter table public.watchlist_stocks enable row level security;
alter table public.daily_briefings enable row level security;
create policy "Public read watchlist" on public.watchlist_stocks for select using (true);
create policy "Public read briefings" on public.daily_briefings for select using (true);`;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('today'); // today | history | deploy
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WATCHLIST);
      return saved ? JSON.parse(saved) : DEFAULT_STOCKS;
    } catch {
      return DEFAULT_STOCKS;
    }
  });
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HISTORY);
      return saved ? JSON.parse(saved) : INITIAL_BRIEFINGS;
    } catch {
      return INITIAL_BRIEFINGS;
    }
  });
  const [selectedDate, setSelectedDate] = useState(() => Object.keys(INITIAL_BRIEFINGS)[0]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [showManageModal, setShowManageModal] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // 종목 추가 폼
  const [newTicker, setNewTicker] = useState('');
  const [newName, setNewName] = useState('');
  const [newMarket, setNewMarket] = useState('KOSPI');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_WATCHLIST, JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
  }, [history]);

  const sortedDates = useMemo(
    () => Object.keys(history).sort((a, b) => b.localeCompare(a)),
    [history]
  );

  const currentBriefing = history[selectedDate] || history[sortedDates[0]];

  // 현재 관심 종목 기준으로 필터링 + 미분석 종목 보완
  const displayItems = useMemo(() => {
    const map = new Map((currentBriefing?.items || []).map((it) => [it.ticker, it]));
    return watchlist.map((w) => {
      const existing = map.get(w.ticker);
      if (existing) return existing;
      return {
        ticker: w.ticker,
        name: w.name,
        market: w.market,
        closePrice: null,
        changeAmount: 0,
        changeRate: 0,
        volume: null,
        foreignNet: null,
        institutionNet: null,
        individualNet: null,
        reason: '아직 분석 기록이 없습니다. 상단의 "오늘의 브리핑 업데이트" 버튼을 눌러 데이터를 갱신하세요.',
        news: [],
        checkpoints: []
      };
    });
  }, [watchlist, currentBriefing]);

  const summary = useMemo(() => {
    const valid = displayItems.filter((d) => d.closePrice != null);
    const avgRate = valid.length
      ? valid.reduce((acc, d) => acc + Number(d.changeRate || 0), 0) / valid.length
      : 0;
    const up = valid.filter((d) => d.changeRate > 0).length;
    const down = valid.filter((d) => d.changeRate < 0).length;
    const flat = valid.filter((d) => d.changeRate === 0).length;
    return { avgRate, up, down, flat };
  }, [displayItems]);

  const handleAddStock = (e) => {
    e.preventDefault();
    setFormError('');
    if (watchlist.length >= 8) {
      setFormError('관심 종목은 최대 8개까지 등록할 수 있습니다.');
      return;
    }
    const ticker = newTicker.trim();
    const name = newName.trim();
    if (!/^\d{6}$/.test(ticker)) {
      setFormError('종목코드는 6자리 숫자로 입력해 주세요. (예: 005930)');
      return;
    }
    if (!name) {
      setFormError('종목명을 입력해 주세요.');
      return;
    }
    if (watchlist.some((w) => w.ticker === ticker)) {
      setFormError('이미 등록된 종목코드입니다.');
      return;
    }
    setWatchlist((prev) => [...prev, { ticker, name, market: newMarket }]);
    setNewTicker('');
    setNewName('');
  };

  const handleRemoveStock = (ticker) => {
    setWatchlist((prev) => prev.filter((w) => w.ticker !== ticker));
  };

  const handleResetDefault = () => {
    setWatchlist(DEFAULT_STOCKS);
  };

  const handleSimulateUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
      const today = new Date().toISOString().slice(0, 10);
      const updatedItems = watchlist.map((w) => {
        const prev = (currentBriefing?.items || []).find((i) => i.ticker === w.ticker);
        const basePrice = prev?.closePrice || 50000;
        const rate = Number(((Math.random() - 0.48) * 6).toFixed(2));
        const diff = Math.round((basePrice * rate) / 100 / 100) * 100;
        return {
          ticker: w.ticker,
          name: w.name,
          market: w.market,
          closePrice: Math.max(1000, basePrice + diff),
          changeAmount: diff,
          changeRate: rate,
          volume: Math.floor(Math.random() * 5000000) + 100000,
          foreignNet: Math.floor((Math.random() - 0.5) * 800000),
          institutionNet: Math.floor((Math.random() - 0.5) * 400000),
          individualNet: Math.floor((Math.random() - 0.5) * 800000),
          reason:
            rate >= 0
              ? '외국인·기관 수급 개선 및 업종 투자심리 회복으로 상승 마감했습니다. (데모 업데이트 데이터)'
              : '단기 차익실현 매물과 대외 변수 경계감으로 하락 마감했습니다. (데모 업데이트 데이터)',
          news: [`${w.name} 관련 최신 수급·실적 이슈 체크`],
          checkpoints: ['거래량 동반 여부', '외국인 연속 수급 확인']
        };
      });
      setHistory((prev) => ({
        ...prev,
        [today]: {
          date: today,
          updatedAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) + ' KST',
          items: updatedItems
        }
      }));
      setSelectedDate(today);
      setIsUpdating(false);
    }, 600);
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SQL);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 1800);
    } catch {}
  };

  const bg = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const card = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const subText = darkMode ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className={`min-h-screen transition-colors ${bg}`} style={{ fontFamily: 'Pretendard, system-ui, sans-serif' }}>
      {/* 헤더 */}
      <header className={`sticky top-0 z-20 border-b backdrop-blur-md ${darkMode ? 'bg-slate-950/85 border-slate-800' : 'bg-white/85 border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-sm tracking-tight">
              K8
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight">K-STOCK DAILY</h1>
              <p className={`text-xs ${subText}`}>매일 16:00 KST 장 마감 후 관심 8종목 브리핑</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateUpdate}
              disabled={isUpdating}
              className="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 transition disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${isUpdating ? 'animate-spin' : ''}`} />
              <span>{isUpdating ? '업데이트 중...' : '오늘의 브리핑 업데이트'}</span>
            </button>
            <button
              onClick={() => setShowManageModal(true)}
              className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-1.5 transition ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
            >
              <Settings className="w-4 h-4" />
              <span>종목 관리 ({watchlist.length}/8)</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg border transition ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
              title="테마 전환"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* 탭 바 */}
        <div className="max-w-6xl mx-auto px-4 flex gap-6 text-sm font-medium">
          {[
            { id: 'today', label: '오늘의 브리핑', icon: BarChart3 },
            { id: 'history', label: '날짜별 기록', icon: Calendar },
            { id: 'deploy', label: '배포·SQL 가이드', icon: Database }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 border-b-2 flex items-center gap-1.5 transition ${
                  active
                    ? 'border-red-600 text-red-600'
                    : `border-transparent ${subText} hover:text-slate-700`
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* 상단 요약 */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className={`p-4 rounded-xl border ${card}`}>
                <p className={`text-xs ${subText}`}>기준일</p>
                <p className="text-lg font-bold mt-1">{currentBriefing?.date || '-'}</p>
                <p className={`text-[11px] mt-0.5 ${subText}`}>{currentBriefing?.updatedAt || ''}</p>
              </div>
              <div className={`p-4 rounded-xl border ${card}`}>
                <p className={`text-xs ${subText}`}>평균 등락률</p>
                <p
                  className={`text-xl font-bold mt-1 ${
                    summary.avgRate > 0 ? 'text-red-600' : summary.avgRate < 0 ? 'text-blue-600' : ''
                  }`}
                >
                  {summary.avgRate > 0 ? '▲ ' : summary.avgRate < 0 ? '▼ ' : ''}
                  {summary.avgRate.toFixed(2)}%
                </p>
              </div>
              <div className={`p-4 rounded-xl border ${card}`}>
                <p className={`text-xs ${subText}`}>상승 / 하락</p>
                <p className="text-xl font-bold mt-1">
                  <span className="text-red-600">{summary.up}</span>
                  <span className={`mx-1.5 text-sm ${subText}`}>/</span>
                  <span className="text-blue-600">{summary.down}</span>
                </p>
              </div>
              <div className={`p-4 rounded-xl border ${card}`}>
                <p className={`text-xs ${subText}`}>등록 종목 수</p>
                <p className="text-xl font-bold mt-1">{watchlist.length} / 8</p>
              </div>
            </section>

            {/* 종목 카드 그리드 */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {displayItems.map((stock) => {
                const isUp = stock.changeRate > 0;
                const isDown = stock.changeRate < 0;
                const colorClass = isUp ? 'text-red-600' : isDown ? 'text-blue-600' : subText;
                const badgeBg = isUp
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : isDown
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200';

                return (
                  <article
                    key={stock.ticker}
                    onClick={() => setSelectedStock(stock)}
                    className={`p-4 rounded-xl border cursor-pointer hover:shadow-md transition flex flex-col justify-between ${card}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h2 className="font-bold text-base">{stock.name}</h2>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                              {stock.market}
                            </span>
                          </div>
                          <p className={`text-xs ${subText}`}>{stock.ticker}</p>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded-md border ${badgeBg}`}>
                          {isUp ? '▲' : isDown ? '▼' : '-'} {Math.abs(stock.changeRate || 0).toFixed(2)}%
                        </span>
                      </div>

                      <div className="mt-3">
                        <p className="text-xl font-bold tracking-tight">
                          {stock.closePrice != null ? `${formatNum(stock.closePrice)}원` : '대기 중'}
                        </p>
                        <p className={`text-xs font-medium ${colorClass}`}>
                          {stock.closePrice != null ? `${formatSigned(stock.changeAmount)}원` : '-'}
                        </p>
                      </div>

                      <p className={`text-xs mt-3 line-clamp-2 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {stock.reason}
                      </p>
                    </div>

                    {stock.volume != null && (
                      <div className={`mt-4 pt-3 border-t text-[11px] grid grid-cols-2 gap-1 ${darkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                        <span className={subText}>외국인:</span>
                        <span className={`text-right font-medium ${stock.foreignNet > 0 ? 'text-red-600' : stock.foreignNet < 0 ? 'text-blue-600' : ''}`}>
                          {formatSigned(stock.foreignNet)}
                        </span>
                        <span className={subText}>기관:</span>
                        <span className={`text-right font-medium ${stock.institutionNet > 0 ? 'text-red-600' : stock.institutionNet < 0 ? 'text-blue-600' : ''}`}>
                          {formatSigned(stock.institutionNet)}
                        </span>
                      </div>
                    )}
                  </article>
                );
              })}
            </section>
          </div>
        )}

        {activeTab === 'history' && (
          <section className={`p-5 rounded-xl border ${card}`}>
            <h2 className="font-bold text-base mb-4">저장된 날짜별 분석 기록</h2>
            <div className="flex flex-wrap gap-2 mb-5">
              {sortedDates.map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setSelectedDate(d);
                    setActiveTab('today');
                  }}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition ${
                    selectedDate === d
                      ? 'bg-red-600 text-white border-red-600'
                      : darkMode
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <p className={`text-xs ${subText}`}>
              날짜를 클릭하면 해당 일자의 브리핑 화면으로 이동합니다. 기록은 브라우저 localStorage에 자동 보관됩니다.
            </p>
          </section>
        )}

        {activeTab === 'deploy' && (
          <section className={`p-5 rounded-xl border ${card} space-y-4`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Supabase SQL 스키마</h2>
              <button
                onClick={handleCopySql}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSql ? '복사 완료' : 'SQL 복사'}
              </button>
            </div>
            <pre className={`p-4 rounded-lg text-xs overflow-x-auto leading-relaxed ${darkMode ? 'bg-slate-950 text-slate-300' : 'bg-slate-900 text-slate-100'}`}>
              {SUPABASE_SQL}
            </pre>
          </section>
        )}
      </main>

      {/* 상세 리포트 모달 */}
      {selectedStock && (
        <div className="fixed inset-0 z-30 bg-black/50 flex items-center justify-center p-4" onClick={() => setSelectedStock(null)}>
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-xl ${card}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold">{selectedStock.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700">{selectedStock.market}</span>
                </div>
                <p className={`text-xs ${subText}`}>{selectedStock.ticker}</p>
              </div>
              <button onClick={() => setSelectedStock(null)} className="p-1 rounded-lg hover:bg-slate-200/50">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold">
                {selectedStock.closePrice != null ? `${formatNum(selectedStock.closePrice)}원` : '-'}
              </span>
              <span className={`text-sm font-bold ${selectedStock.changeRate > 0 ? 'text-red-600' : selectedStock.changeRate < 0 ? 'text-blue-600' : subText}`}>
                {selectedStock.changeRate > 0 ? '▲' : selectedStock.changeRate < 0 ? '▼' : ''} {formatSigned(selectedStock.changeAmount)}원 ({selectedStock.changeRate?.toFixed(2)}%)
              </span>
            </div>

            <div className={`mt-4 p-3 rounded-lg text-sm leading-relaxed ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
              <p className="font-semibold text-xs mb-1">핵심 등락 이유</p>
              {selectedStock.reason}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`p-2.5 rounded-lg border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={subText}>외국인</p>
                <p className={`font-bold mt-1 ${selectedStock.foreignNet > 0 ? 'text-red-600' : selectedStock.foreignNet < 0 ? 'text-blue-600' : ''}`}>
                  {formatSigned(selectedStock.foreignNet)}
                </p>
              </div>
              <div className={`p-2.5 rounded-lg border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={subText}>기관</p>
                <p className={`font-bold mt-1 ${selectedStock.institutionNet > 0 ? 'text-red-600' : selectedStock.institutionNet < 0 ? 'text-blue-600' : ''}`}>
                  {formatSigned(selectedStock.institutionNet)}
                </p>
              </div>
              <div className={`p-2.5 rounded-lg border ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <p className={subText}>개인</p>
                <p className={`font-bold mt-1 ${selectedStock.individualNet > 0 ? 'text-red-600' : selectedStock.individualNet < 0 ? 'text-blue-600' : ''}`}>
                  {formatSigned(selectedStock.individualNet)}
                </p>
              </div>
            </div>

            {selectedStock.news?.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold mb-1.5 flex items-center gap-1">
                  <Newspaper className="w-3.5 h-3.5" /> 관련 뉴스
                </p>
                <ul className={`text-xs space-y-1 list-disc list-inside ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedStock.news.map((n, idx) => (
                    <li key={idx}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 종목 관리 모달 */}
      {showManageModal && (
        <div className="fixed inset-0 z-30 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowManageModal(false)}>
          <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-xl ${card}`} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">관심 종목 관리 ({watchlist.length}/8)</h3>
              <button onClick={() => setShowManageModal(false)} className="p-1 rounded-lg hover:bg-slate-200/50">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStock} className="grid grid-cols-1 sm:grid-cols-12 gap-2 mb-3">
              <input
                type="text"
                placeholder="코드 (예: 035720)"
                value={newTicker}
                onChange={(e) => setNewTicker(e.target.value)}
                maxLength={6}
                className={`sm:col-span-4 px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              />
              <input
                type="text"
                placeholder="종목명 (예: 카카오)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className={`sm:col-span-4 px-3 py-2 rounded-lg border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              />
              <select
                value={newMarket}
                onChange={(e) => setNewMarket(e.target.value)}
                className={`sm:col-span-2 px-2 py-2 rounded-lg border text-sm ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}
              >
                <option value="KOSPI">KOSPI</option>
                <option value="KOSDAQ">KOSDAQ</option>
              </select>
              <button
                type="submit"
                className="sm:col-span-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium py-2 flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {formError && (
              <p className="text-xs text-red-600 mb-3 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {formError}
              </p>
            )}

            <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {watchlist.map((item) => (
                <li
                  key={item.ticker}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg border text-sm ${darkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}
                >
                  <div>
                    <span className="font-semibold">{item.name}</span>
                    <span className={`ml-2 text-xs ${subText}`}>{item.ticker} · {item.market}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveStock(item.ticker)}
                    className="text-slate-400 hover:text-red-600 p-1"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex justify-between items-center pt-3 border-t border-slate-200/50">
              <button onClick={handleResetDefault} className={`text-xs underline ${subText}`}>
                기본 8종목으로 초기화
              </button>
              <button
                onClick={() => setShowManageModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium"
              >
                완료
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
