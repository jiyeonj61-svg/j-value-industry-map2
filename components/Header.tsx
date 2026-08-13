import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="J개미 가치투자연구소 산업 밸류체인 지도 홈">
          <span className="brand-mark" aria-hidden="true">J</span>
          <span className="brand-copy">
            <strong>J개미 가치투자연구소</strong>
            <small>J VALUE LAB</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="주요 메뉴">
          <Link href="/" className="nav-link">산업지도</Link>
          <Link href="/methodology" className="nav-link">분석 방법</Link>
          <a className="nav-link nav-link-external" href="https://www.jvaluedcf.com/" target="_blank" rel="noreferrer">
            DCF 계산기 <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
