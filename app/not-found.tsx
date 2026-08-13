import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="shell narrow-shell">
        <span className="eyebrow">404</span>
        <h1>산업지도를 찾을 수 없습니다.</h1>
        <p>주소가 변경되었거나 아직 공개되지 않은 산업입니다.</p>
        <Link className="button button-primary" href="/#industries">산업 30개 보기</Link>
      </div>
    </section>
  );
}
