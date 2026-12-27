/** Building-site machines. The parts marked data-layer are moved by site.tsx. */
const Eyes = ({ x, y }: { x: number; y: number }) => (
  <>
    {[0, 30].map((dx) => (
      <g key={dx}><circle cx={x + dx} cy={y} r="12" fill="#fff" /><circle cx={x + dx - 3} cy={y + 2} r="7" fill="#26303a" /><circle cx={x + dx - 5} cy={y - 1} r="2.5" fill="#fff" /></g>
    ))}
  </>
);
const Smile = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y}C${x + 8} ${y + 11} ${x + 24} ${y + 11} ${x + 32} ${y}`} fill="none" stroke="#6b4708" strokeWidth="5" strokeLinecap="round" />;

const Tracks = ({ x, y, width }: { x: number; y: number; width: number }) => (
  <>
    <rect x={x} y={y} width={width} height="50" rx="25" fill="#39424c" />
    <rect x={x + 9} y={y + 9} width={width - 18} height="32" rx="16" fill="#58646f" />
    {Array.from({ length: 4 }, (_, i) => <circle key={i} cx={x + 27 + (i * (width - 54)) / 3} cy={y + 25} r="12" fill="#aeb8c1" stroke="#39424c" strokeWidth="4" />)}
  </>
);

export const Excavator = ({ working }: { working?: boolean }) => (
  <svg viewBox="0 0 420 300" aria-hidden="true">
    <Tracks x={190} y={248} width={200} />
    <rect x="262" y="228" width="56" height="26" fill="#58646f" />
    <path d="M200 232V196C200 180 210 172 226 172H380C396 172 404 182 404 198V232Z" fill="#ffb81f" stroke="#c98500" strokeWidth="4" />
    <path d="M330 172H404V214H330Z" fill="#e09a0c" /><path d="M344 184V206M360 184V206M376 184V206" stroke="#a86f00" strokeWidth="6" strokeLinecap="round" />
    <g data-layer={working ? 'arm' : undefined} style={{ transformOrigin: '226px 190px' }}>
      <path d="M232 196L150 66L86 118" fill="none" stroke="#c98500" strokeWidth="36" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M232 196L150 66L86 118" fill="none" stroke="#ffc53d" strokeWidth="28" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M200 176L166 104" stroke="#8f9aa5" strokeWidth="9" strokeLinecap="round" />
      <circle cx="150" cy="66" r="10" fill="#8a5c00" />
      <g data-layer={working ? 'bucket' : undefined} style={{ transformOrigin: '86px 118px' }}>
        <path d="M86 112L74 176" stroke="#c98500" strokeWidth="24" strokeLinecap="round" />
        <path d="M44 168H112C116 200 100 224 72 226C46 224 34 200 44 168Z" fill="#6d7883" stroke="#454f59" strokeWidth="4" /><path d="M42 192L26 200L44 206M46 210L32 222L56 222" fill="#454f59" />
      </g>
    </g>
    <path d="M228 174V112C228 98 236 90 250 90H312C324 90 330 98 330 110V174Z" fill="#ffc53d" stroke="#c98500" strokeWidth="4" />
    <path d="M238 156V116C238 106 242 102 252 102H316V156Z" fill="#bfe6f5" stroke="#7ba9bd" strokeWidth="3" />
    <Eyes x={262} y={130} /><Smile x={262} y={196} />
  </svg>
);

const wheel = (x: number) => <g key={x}><circle cx={x} cy="262" r="36" fill="#39424c" /><circle cx={x} cy="262" r="17" fill="#c5ced6" /><circle cx={x} cy="262" r="6" fill="#58646f" /></g>;

export const DumpTruck = ({ working }: { working?: boolean }) => (
  <svg viewBox="0 0 420 300" aria-hidden="true">
    <path d="M24 226H400V252H24Z" fill="#58646f" />
    <g data-layer={working ? 'bed' : undefined} style={{ transformOrigin: '24px 224px' }}>
      <g data-layer={working ? 'load' : undefined}><path d="M30 104C60 60 96 84 122 58C156 34 190 66 216 70C244 76 256 92 262 112Z" fill="#9a6b42" /><g fill="#b3bdc7"><circle cx="92" cy="88" r="17" /><circle cx="158" cy="72" r="20" /><circle cx="214" cy="94" r="16" /></g></g>
      <path d="M8 104H274L262 222H36Z" fill="#ff7a2e" stroke="#c24f0d" strokeWidth="5" strokeLinejoin="round" /><path d="M72 108L82 220M138 108V220M206 108L200 220" stroke="#c24f0d" strokeWidth="8" />
    </g>
    <path d="M284 236V116C284 102 292 94 306 94H350C366 94 374 100 380 114L396 158C406 162 412 168 412 180V236Z" fill="#ffc53d" stroke="#c98500" strokeWidth="4" />
    <path d="M298 158V118C298 110 302 106 310 106H346C356 106 362 110 366 120L380 158Z" fill="#bfe6f5" stroke="#7ba9bd" strokeWidth="3" />
    <Eyes x={322} y={134} /><Smile x={324} y={186} /><rect x="396" y="190" width="16" height="22" rx="5" fill="#fff6c9" stroke="#c98500" strokeWidth="3" />
    {[74, 156, 346].map(wheel)}
  </svg>
);

export const Bulldozer = () => (
  <svg viewBox="0 0 420 300" aria-hidden="true">
    <path d="M70 214H190M70 252H190" stroke="#58646f" strokeWidth="16" strokeLinecap="round" />
    <Tracks x={140} y={236} width={250} />
    <path d="M150 232V176C150 162 158 154 172 154H380C394 154 400 162 400 176V232Z" fill="#ffd02e" stroke="#c98500" strokeWidth="4" />
    <path d="M168 172V206M186 172V206M204 172V206" stroke="#a86f00" strokeWidth="7" strokeLinecap="round" /><rect x="176" y="106" width="16" height="50" rx="5" fill="#58646f" />
    <path d="M238 156V82H366V156Z" fill="#ffd02e" stroke="#c98500" strokeWidth="4" /><rect x="226" y="66" width="154" height="20" rx="8" fill="#e09a0c" />
    <path d="M250 146V96H354V146Z" fill="#bfe6f5" stroke="#7ba9bd" strokeWidth="3" /><Eyes x={274} y={120} /><Smile x={266} y={182} />
    <path d="M44 142C82 170 84 250 34 292H76C104 252 104 172 78 142Z" fill="#8f9aa5" stroke="#58646f" strokeWidth="5" strokeLinejoin="round" />
  </svg>
);
