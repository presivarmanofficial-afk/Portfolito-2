export function ProfileArtwork({ image }: { image?: string }) {
  return <div className="profile-art" aria-label={image ? undefined : "Abstract lavender geometric profile artwork"} role={image ? undefined : "img"}>
    <svg className="orbit-art" viewBox="0 0 440 440" aria-hidden="true">
      <defs>
        <linearGradient id="orb" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#D7C9FF"/><stop offset=".48" stopColor="#A28BE9"/><stop offset="1" stopColor="#6551B8"/></linearGradient>
        <linearGradient id="facet" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#C4B4FF"/><stop offset="1" stopColor="#7564C8"/></linearGradient>
        <clipPath id="orbclip"><circle cx="220" cy="214" r="121"/></clipPath>
      </defs>
      <g fill="none" stroke="#B8A7F5" opacity=".45">
        <circle cx="220" cy="214" r="155"/><circle cx="220" cy="214" r="180" strokeDasharray="2 7"/>
        <ellipse cx="220" cy="214" rx="204" ry="72" transform="rotate(-30 220 214)"/>
        <ellipse cx="220" cy="214" rx="204" ry="72" transform="rotate(35 220 214)"/>
      </g>
      <circle cx="220" cy="214" r="121" fill="url(#orb)"/>
      <g clipPath="url(#orbclip)">
        <path d="M72 278 228 85 360 235 210 351Z" fill="url(#facet)" opacity=".7"/>
        <path d="M99 256 260 108 338 168 154 335Z" fill="#C9BAFF" opacity=".45"/>
        <g fill="none" stroke="#E5DCFF" opacity=".5">
          {Array.from({length: 12}, (_, i) => <path key={i} d={`M${60+i*13} 344 Q ${165+i*13} 210 ${295+i*13} 81`}/>)}
        </g>
      </g>
      <g fill="#D8CCFF"><circle cx="64" cy="132" r="4"/><circle cx="374" cy="280" r="4"/><circle cx="292" cy="49" r="3"/></g>
      <g stroke="#B8A7F5" opacity=".7"><path d="M44 318h14m-7-7v14M373 103h12m-6-6v12"/></g>
    </svg>
    {image && <img className="profile-photo" src={image} alt="Sangeetha K."/>}
    <span className="art-index" aria-hidden="true">SK / 01</span>
  </div>;
}

export function ProjectArtwork({ kind }: { kind: "form" | "records" }) {
  return <div className={`project-art ${kind}`} aria-hidden="true">
    <svg viewBox="0 0 440 210">
      <g fill="none" stroke="currentColor" opacity=".18">
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${i*65-60} 0v210`}/>)}
        {Array.from({length: 5}, (_, i) => <path key={i} d={`M0 ${i*52}h440`}/>)}
      </g>
      {kind === "form" ? <g transform="translate(127 20) rotate(-5 90 85)">
        <rect x="8" y="9" width="180" height="166" rx="13" fill="#7865BD" opacity=".5"/>
        <rect width="180" height="166" rx="13" fill="#F1EBFF" stroke="#8D79D1" strokeWidth="2"/>
        <rect x="16" y="17" width="70" height="9" rx="4" fill="#7561BC"/>
        {[0,1,2].map(i => <g key={i}><rect x="16" y={43+i*34} width="11" height="11" rx="3" fill="#B8A7F5"/><rect x="36" y={44+i*34} width="121" height="8" rx="4" fill="#D3C9F1"/></g>)}
      </g> : <g transform="translate(110 30)">
        {[2,1,0].map(i => <g key={i} transform={`translate(${i*16} ${i*12})`}>
          <rect width="172" height="112" rx="12" fill={["#DCE4FF","#A9B9EC","#8093CE"][i]} stroke="#6477B0" strokeWidth="2"/>
          <rect x="15" y="15" width="38" height="8" rx="4" fill="#7185BD"/>
          {[0,1,2].map(j => <rect key={j} x="15" y={37+j*20} width={139-j*14} height="6" rx="3" fill="#8CA0D3"/>)}
        </g>)}
      </g>}
    </svg>
  </div>;
}
