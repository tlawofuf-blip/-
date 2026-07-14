import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크허브",
  description: "매장 매니저 · 관리자용 통합 링크허브",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/*
          Pretendard 웹폰트 CDN 링크.
          이 클라우드 작업환경은 외부 네트워크가 제한돼 있어 미리보기에서는 폰트가 기본 폰트로
          보일 수 있지만, 실제 로컬/배포 환경(인터넷 정상)에서는 정상 로드됩니다.
          사내망이라 CDN 접속이 막혀 있다면 이 <link>를 지우고 @font-face로 자체 폰트 파일을
          등록하세요. (LGSMHAR.TTF 등 _참고자료 폰트 파일이 준비되면 같이 등록)
        */}
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
