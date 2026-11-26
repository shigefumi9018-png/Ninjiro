import { company } from '../lib/content';

/** Hoshimi brand: a round gradient "star" badge with the kanji 星 and an orbiting dot. */
export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" className="logo" onClick={onClick} aria-label={`${company.name} home`}>
      <span className="logo-badge" aria-hidden>
        <span className="logo-kanji">星</span>
        <span className="logo-orbit" />
      </span>
      <span className="logo-word">
        hoshimi<span className="logo-dot">.ai</span>
      </span>
    </a>
  );
}
