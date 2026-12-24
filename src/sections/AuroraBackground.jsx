export default function AuroraBackground() {
  return <div className="hero-aurora" aria-hidden="true">
    <div className="hero-aurora-field hero-aurora-field-one"/>
    <div className="hero-aurora-field hero-aurora-field-two"/>
    <div className="hero-aurora-field hero-aurora-field-three"/>
    <svg className="hero-aurora-refraction" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" focusable="false">
      <defs>
        <linearGradient id="aurora-reflection" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity="0"/><stop offset=".46" stopColor="currentColor" stopOpacity=".44"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient>
      </defs>
      <g className="hero-aurora-refraction-layer"><path d="M145 476C302 405 355 427 466 340c102-81 217-66 361-151"/><path d="M220 529c119-100 231-96 346-162 81-47 164-74 286-61"/><path d="M348 154c142 25 232 94 317 82 76-10 135-50 209-27"/></g>
    </svg>
  </div>
}
