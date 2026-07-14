"use client";

import type { LucideIcon } from "lucide-react";
import { ShieldCheck, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { playClickSound } from "@/lib/sound/click";

export type LoginRole = "manager" | "admin";

interface RoleOption {
  id: LoginRole;
  label: string;
  description: string;
  icon: LucideIcon;
}

// 붙여주신 AvatarPicker 원본 소스가 없어서, 같은 "선택형 카드" UX를
// 매니저/관리자 역할 선택 용도로 새로 구현했습니다. 실제 프로필 이미지가 필요하면
// icon 자리를 <img>로 교체하면 됩니다.
const ROLES: RoleOption[] = [
  { id: "manager", label: "매니저", description: "매장 매니저용 로그인", icon: UserRound },
  { id: "admin", label: "관리자", description: "본사 관리자용 로그인", icon: ShieldCheck },
];

interface RolePickerProps {
  value: LoginRole | null;
  onChange: (role: LoginRole) => void;
}

export function RolePicker({ value, onChange }: RolePickerProps) {
  return (
    <div role="radiogroup" aria-label="로그인 유형 선택" className="grid grid-cols-2 gap-3">
      {ROLES.map(({ id, label, description, icon: Icon }) => {
        const selected = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => {
              playClickSound();
              onChange(id);
            }}
            className={cn(
              "flex flex-col items-center gap-2 rounded-control border bg-white px-4 py-5 text-center transition-all hover:-translate-y-0.5",
              selected
                ? "border-primary bg-primary-soft shadow-[0_6px_18px_rgba(0,0,0,.07)] ring-1 ring-primary"
                : "border-black/10 hover:border-black/20 hover:shadow-[0_4px_14px_rgba(0,0,0,.05)]",
            )}
          >
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-full",
                selected ? "bg-primary text-white" : "bg-black/5 text-ink",
              )}
            >
              <Icon size={22} strokeWidth={2} />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">{label}</span>
            <span className="text-[12px] text-black/45">{description}</span>
          </button>
        );
      })}
    </div>
  );
}
