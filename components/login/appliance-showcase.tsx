// 로그인 화면 배경 장식용 가전제품 이미지입니다. 실제 협력사(LG전자) 제품 이미지를
// 배경만 제거한 원본 컬러로 배치합니다.
// 왼쪽 영역(화면 왼쪽 끝 ~ 카드 왼쪽 끝)의 가로 중앙에 냉장고·세탁건조기를 공백 없이
// 바짝 붙여서 배치하고, 오른쪽 영역(카드 오른쪽 끝 ~ 화면 오른쪽 끝)의 가로 중앙에
// 공기청정기·식기세척기·무선청소기를 같은 방식으로 배치합니다.
// 둘 다 화면 세로 중앙(카드 높이) 기준입니다.
// 좁은 화면에서는 카드와 겹치므로 큰 화면(lg 이상)에서만 노출합니다.
const LARGE_HEIGHT = "h-56 xl:h-72 w-auto";
const MEDIUM_HEIGHT = "h-44 xl:h-60 w-auto";

export function ApplianceShowcase() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      {/* 왼쪽 영역 가로 중앙: 냉장고 · 세탁건조기 — 공백 없이 바짝 붙여, 바닥선 맞춰 */}
      <div className="absolute left-[calc(25%-95px)] top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-end gap-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/appliances/KakaoTalk_20260714_125303201.png"
          alt=""
          className={`${LARGE_HEIGHT} drop-shadow-[0_10px_16px_rgba(0,0,0,.12)]`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/appliances/KakaoTalk_20260714_125320068.png"
          alt=""
          className={`${LARGE_HEIGHT} drop-shadow-[0_10px_16px_rgba(0,0,0,.12)]`}
        />
      </div>

      {/* 오른쪽 영역 가로 중앙: 공기청정기 · 식기세척기 · 무선청소기 — 공백 없이 바짝 붙여, 바닥선 맞춰 */}
      <div className="absolute left-[calc(75%+50px)] top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-end gap-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/appliances/KakaoTalk_20260714_125240598.png"
          alt=""
          className={`${LARGE_HEIGHT} drop-shadow-[0_8px_14px_rgba(0,0,0,.12)]`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/appliances/KakaoTalk_20260714_125600420.png"
          alt=""
          className={`${MEDIUM_HEIGHT} drop-shadow-[0_8px_14px_rgba(0,0,0,.12)]`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/brand/appliances/KakaoTalk_20260714_125539295.png"
          alt=""
          className={`${MEDIUM_HEIGHT} drop-shadow-[0_8px_14px_rgba(0,0,0,.12)]`}
        />
      </div>
    </div>
  );
}
