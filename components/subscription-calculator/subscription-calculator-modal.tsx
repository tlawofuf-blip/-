"use client";

import { useState } from "react";
import { X } from "lucide-react";

// 사용자가 제공한 구독계산기.html(정적 프로토타입)을 React 컴포넌트로 이식했습니다.
// DOM 직접 조작 대신 React state로 계산하고, 브랜드 레드(primary) 토큰을 재사용합니다.
// 나머지 아이보리/골드 톤은 원본 디자인 그대로 유지한 이 컴포넌트 전용 색상입니다.
const RECOVERY: Record<string, number> = {
  "정수기/홈브루": 50000,
  "공기청정기/가습기/제습기": 39000,
  "건조기/식물재배기": 62000,
  스타일러: 70000,
  myCup: 60000,
  'TV(49″이하)': 85000,
  'TV(50″이상59″이하)': 90000,
  'TV(60″이상69″이하)': 100000,
  'TV(70″이상79″이하)': 130000,
  'TV(100″이상)': 1400000,
  "STEM/상생장/양문형냉장고": 98500,
  일반냉장고: 56000,
  김치냉장고: 54000,
  "식기세척기/안마의자": 73000,
  "주거용 SAC 3실": 598500,
  'TV(80″이상89″이하)': 180000,
  'TV(90″이상99″이하)': 1100000,
  광파오븐: 44000,
  노트북: 32000,
  모니터: 65000,
  "세탁기(드럼/워시콤보)": 63000,
  "세탁기(통돌이/미니워시)": 50000,
  워시타워: 111000,
  슈케어: 40000,
  "주거용 SAC 4실": 798000,
  전기레인지: 41000,
  환기: 149000,
  '사이니지(75″이하)': 55000,
  '사이니지(86″)': 106000,
  프로젝터: 63000,
  에어컨벽걸이: 65000,
  "에어컨(스탠드, 2in1)": 125000,
  A9청소기: 38000,
  로봇청소기: 123000,
  "주거용 SAC 5실": 997500,
  튀김로봇: 2750000,
  서빙로봇: 133000,
  "상업용 스탠드 에어컨": 198000,
  올인원LED: 3850000,
  바스에어시스템: 70000,
};

interface CalcResult {
  term: number;
  elapsed: number;
  remainMonths: number;
  rate: number;
  remainFee: number;
  penalty: number;
  recovery: number;
  total: number;
}

function won(n: number) {
  return Math.round(n).toLocaleString("ko-KR") + "원";
}

interface SubscriptionCalculatorModalProps {
  open: boolean;
  onClose: () => void;
}

export function SubscriptionCalculatorModal({ open, onClose }: SubscriptionCalculatorModalProps) {
  const [monthly, setMonthly] = useState("");
  const [term, setTerm] = useState("36");
  const [elapsed, setElapsed] = useState("");
  const [productRecovery, setProductRecovery] = useState("0");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalcResult | null>(null);

  if (!open) return null;

  function handleCalc() {
    const monthlyNum = parseFloat(monthly);
    const termNum = parseInt(term, 10);
    const elapsedNum = parseInt(elapsed, 10);
    const recovery = parseFloat(productRecovery) || 0;

    setResult(null);
    setError(null);

    if (Number.isNaN(monthlyNum) || monthlyNum <= 0) {
      setError("월 구독료를 올바르게 입력하세요.");
      return;
    }
    if (Number.isNaN(elapsedNum) || elapsedNum < 0) {
      setError("경과 개월 수를 올바르게 입력하세요.");
      return;
    }
    if (elapsedNum >= termNum) {
      setError("경과 개월 수가 계약 기간보다 같거나 큽니다. (위약금 없음)");
      return;
    }

    const remainMonths = termNum - elapsedNum;
    const remainFee = monthlyNum * remainMonths;
    let rate: number;
    if (elapsedNum < 12) rate = 0.3;
    else if (elapsedNum < 24) rate = 0.2;
    else rate = 0.1;
    const penalty = remainFee * rate;
    const total = penalty + recovery;

    setResult({ term: termNum, elapsed: elapsedNum, remainMonths, rate, remainFee, penalty, recovery, total });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 px-4 py-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[470px] overflow-hidden rounded-[22px] border border-[#e6dcc6] bg-[#fdfaf2] shadow-[0_18px_50px_rgba(151,30,43,.12),0_4px_14px_rgba(0,0,0,.04)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative border-b-2 border-primary bg-[#f7f1e3] px-6 py-6 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 text-black/40 transition-colors hover:text-black/70"
            aria-label="닫기"
          >
            <X size={20} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-vertical.png" alt="더밸류플러스" className="mx-auto h-auto w-[120px]" />
          <h2 className="mt-3 text-[17px] font-extrabold tracking-[-0.3px] text-[#3a3733]">구독 위약금 계산기</h2>
          <p className="mt-1 text-[12px] text-[#a08f72]">월 구독료 · 계약기간 · 경과 개월 · 제품을 입력하세요</p>
        </div>

        <div className="px-5 pb-7 pt-5">
          <div className="mb-1 flex items-center gap-2 rounded-[10px] border border-[#eec5c2] border-l-4 border-l-primary bg-[#fbeceb] px-3 py-3 text-[13px] font-bold text-[#8c1628]">
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-primary text-[14px] font-extrabold text-white">
              !
            </span>
            <span>활성화 금액 적용 전 금액으로 계산</span>
          </div>

          <label className="mb-2 mt-4 block text-[12px] font-bold tracking-[0.4px] text-[#8a7a5e]">
            월 구독료 (원)
          </label>
          <input
            type="number"
            value={monthly}
            onChange={(event) => setMonthly(event.target.value)}
            placeholder="예: 35000"
            min={0}
            inputMode="numeric"
            className="w-full rounded-xl border-[1.5px] border-[#e6dcc6] bg-[#f7f1e3] px-4 py-3.5 text-[16px] text-[#3a3733] outline-none transition-colors focus:border-primary focus:bg-white focus:ring-[3px] focus:ring-primary/10"
          />

          <label className="mb-2 mt-4 block text-[12px] font-bold tracking-[0.4px] text-[#8a7a5e]">계약 기간</label>
          <select
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            className="w-full appearance-none rounded-xl border-[1.5px] border-[#e6dcc6] bg-[#f7f1e3] px-4 py-3.5 text-[16px] text-[#3a3733] outline-none focus:border-primary focus:bg-white"
          >
            <option value="36">3년 (36개월)</option>
            <option value="48">4년 (48개월)</option>
            <option value="60">5년 (60개월)</option>
            <option value="72">6년 (72개월)</option>
          </select>

          <label className="mb-2 mt-4 block text-[12px] font-bold tracking-[0.4px] text-[#8a7a5e]">
            경과 개월 수 (몇 개월차)
          </label>
          <input
            type="number"
            value={elapsed}
            onChange={(event) => setElapsed(event.target.value)}
            placeholder="예: 14"
            min={0}
            inputMode="numeric"
            className="w-full rounded-xl border-[1.5px] border-[#e6dcc6] bg-[#f7f1e3] px-4 py-3.5 text-[16px] text-[#3a3733] outline-none focus:border-primary focus:bg-white"
          />

          <label className="mb-2 mt-4 block text-[12px] font-bold tracking-[0.4px] text-[#8a7a5e]">
            제품 품목 (회수비 자동 적용)
          </label>
          <select
            value={productRecovery}
            onChange={(event) => setProductRecovery(event.target.value)}
            className="w-full appearance-none rounded-xl border-[1.5px] border-[#e6dcc6] bg-[#f7f1e3] px-4 py-3.5 text-[16px] text-[#3a3733] outline-none focus:border-primary focus:bg-white"
          >
            <option value="0">선택 안 함 (회수비 미적용)</option>
            {Object.entries(RECOVERY).map(([name, value]) => (
              <option key={name} value={value}>
                {name} ({value.toLocaleString("ko-KR")}원)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleCalc}
            className="mt-6 w-full rounded-[13px] bg-gradient-to-br from-primary to-[#7a1522] py-4 text-[16px] font-extrabold text-white shadow-[0_8px_22px_rgba(151,30,43,.26)] transition-transform active:scale-[0.97]"
          >
            위약금 계산
          </button>

          {error && <p className="mt-3 text-center text-[13px] font-semibold text-primary">{error}</p>}

          {result && (
            <div className="mt-6 border-t border-[#e6dcc6] pt-5">
              <div className="mb-3.5 grid grid-cols-2 gap-2.5">
                <Stat label="전체 계약" value={`${result.term}개월`} />
                <Stat label="경과 개월" value={`${result.elapsed}개월`} />
                <Stat label="남은 개월" value={`${result.remainMonths}개월`} />
                <Stat label="적용 위약금률" value={`${result.rate * 100}%`} accent />
                <Stat label="남은 구독료" value={won(result.remainFee)} />
                <Stat label="위약금" value={won(result.penalty)} />
                <Stat
                  label="제품 회수비"
                  value={result.recovery > 0 ? won(result.recovery) : "미적용"}
                  accent
                  full
                />
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-primary to-[#7a1522] px-4 py-5 text-center shadow-[0_10px_26px_rgba(151,30,43,.24)]">
                <div className="text-[12px] tracking-[0.5px] text-white/85">
                  최종 청구 금액 (위약금 + 회수비)
                </div>
                <div className="mt-1.5 text-[28px] font-extrabold tracking-[-0.5px] text-white">
                  {won(result.total)}
                </div>
              </div>
              <p className="mt-3 text-center text-[12px] font-bold text-primary">
                ※ 활성화 금액 적용 전 금액으로 계산
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
  full,
}: {
  label: string;
  value: string;
  accent?: boolean;
  full?: boolean;
}) {
  return (
    <div className={`rounded-xl border border-[#e6dcc6] bg-[#f7f1e3] px-3.5 py-3 ${full ? "col-span-2" : ""}`}>
      <div className="text-[11px] tracking-[0.3px] text-[#a08f72]">{label}</div>
      <div className={`mt-1.5 text-[15px] font-bold ${accent ? "text-primary" : "text-[#444]"}`}>{value}</div>
    </div>
  );
}
