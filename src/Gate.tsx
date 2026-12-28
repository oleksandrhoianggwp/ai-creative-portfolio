// One frame, two readings: the finished photograph and the drawing it is built on. The line moves toward the room you point at.
function Stage({ lines }: { lines?: boolean }) {
  const suffix = lines ? '-lines' : '';
  return <div className="stage">
    <picture><source media="(max-aspect-ratio: 1/1)" srcSet={'/gate/tall' + suffix + '.webp'} width={941} height={1672} />
      <img src={'/gate/wide' + suffix + '.webp'} width={1672} height={941} alt="" fetchPriority="high" /></picture>
    <div className="stage-label"><b>Truce</b><span>The Barrier Balm</span></div>
    {lines && <><p className="tag tag-lid">Photograph</p><p className="tag tag-label">Live text layer</p></>}
  </div>;
}

export function Gate() {
  return <div className="gate">
    <div className="gate-layer gate-photo" aria-hidden="true"><Stage /><p className="gate-name">Oleksandr Hoian</p></div>
    <div className="gate-layer gate-lines" aria-hidden="true"><Stage lines /><p className="gate-name">Oleksandr Hoian</p></div>
    <h1 className="sr-only">Oleksandr Hoian: AI creator and developer</h1>
    <a className="gate-door to-creator" href="/creator/"><h2>Creator</h2><p>24 ads for six brands, motion ads and cartoons, made with AI</p><span>See the ads</span></a>
    <a className="gate-door to-developer" href="/developer/"><h2>Developer</h2><p>Voice AI, retrieval and automation, with demos you can run</p><span>Try the demos</span></a>
  </div>;
}
