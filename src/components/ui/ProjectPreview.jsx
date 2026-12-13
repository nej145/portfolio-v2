export default function ProjectPreview({ kind, compact = false }) {
  if (kind === 'dashboard') return <div className={`project-preview preview-dashboard ${compact ? 'compact' : ''}`} aria-label="Illustrative ChronoVue interface preview">
    <div className="preview-browser"><span /><span /><span /><b>CHRONOVUE / INTERFACE CONCEPT</b></div>
    <div className="dashboard-shell"><div className="dashboard-sidebar"><b>CV<span>™</span></b><i /><i /><i /><i /></div><div className="dashboard-main"><div className="dashboard-topline"><span>ATTENDANCE OVERVIEW</span><small>MON 08:42</small></div><strong>Good morning.</strong><div className="dashboard-stats"><div><small>TOTAL CHECK-INS</small><b>—</b><span /></div><div><small>ON-SITE TODAY</small><b>—</b><span /></div><div><small>STATUS</small><b>LIVE</b><span /></div></div><div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div></div></div>
    <span className="preview-note">ILLUSTRATIVE VISUAL · NO LIVE DATA</span>
  </div>
  if (kind === 'elsewhere') return <div className="project-preview preview-elsewhere" aria-label="Illustrative Elsewhere personal website preview"><span>ELSEWHERE</span><small>PERSONAL GAMING DASHBOARD / REACT LEARNING PROJECT</small></div>
  return <div className={`project-preview preview-game ${compact ? 'compact' : ''}`} aria-label="Illustrative SIKLAB game preview">
    <div className="game-sun" /><div className="game-mountain mountain-back" /><div className="game-mountain mountain-front" /><div className="game-arch arch-left" /><div className="game-arch arch-right" /><div className="game-logo">SIKLAB<span>THE STORY CONTINUES</span></div><span className="game-coordinates">14°35′ N / 120°59′ E</span><span className="preview-note">ILLUSTRATIVE VISUAL · GAME IN DEVELOPMENT</span>
  </div>
}
