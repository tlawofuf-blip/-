"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RolePicker, type LoginRole } from "./role-picker";

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<LoginRole | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!role) {
      setError("먼저 매니저 / 관리자 중 하나를 선택해주세요.");
      return;
    }
    if (!password) {
      setError("비밀번호를 입력해주세요.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "비밀번호가 올바르지 않습니다.");
        return;
      }

      router.push(role === "admin" ? "/admin" : "/manager");
      router.refresh();
    } catch {
      setError("로그인 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <RolePicker
        value={role}
        onChange={(next) => {
          setRole(next);
          setError(null);
        }}
      />

      <label className="flex flex-col gap-2 text-left">
        <span className="text-[13px] font-medium text-ink">비밀번호</span>
        <Input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="비밀번호를 입력하세요"
          autoComplete="current-password"
        />
      </label>

      {error && <p className="text-[13px] font-medium text-memo-red">{error}</p>}

      <Button type="submit" disabled={loading}>
        {loading ? "확인 중..." : "로그인"}
      </Button>
    </form>
  );
}
