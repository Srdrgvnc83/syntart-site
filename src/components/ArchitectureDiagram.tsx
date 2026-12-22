import type { ReactNode } from "react";

/* İzometrik üç katman. Her yüzey 200x200'lük düz bir alanda çizilir, matris onu yatırır. */
const CX = 172;
const HALF_W = 164;
const HALF_H = 82;
const DEPTH = 14;
const centers = [98, 232, 366];

const COPPER = "#C86432";
const LINE = "#7E8B99";
const PAPER = "#F6F7F8";

const QR = [
  "111111101011101111111",
  "100000100100101000001",
  "101110101101001011101",
  "101110100011101011101",
  "101110101010001011101",
  "100000100110101000001",
  "111111101010101111111",
  "000000001101100000000",
  "110101110010111010110",
  "011010001110010110011",
  "101101101001101001101",
  "010010010111010110010",
  "110111101100101101011",
  "000000001011011010100",
  "111111101101001101101",
  "100000100010110111010",
  "101110101110101001011",
  "101110100101011110100",
  "101110101011100101101",
  "100000100110011010011",
  "111111101001101101101",
];

function Plate({ cy, highlight, children }: { cy: number; highlight?: boolean; children: ReactNode }) {
  const left = CX - HALF_W;
  const right = CX + HALF_W;
  const bottom = cy + HALF_H;
  return (
    <g>
      <path d={`M${left} ${cy}L${CX} ${bottom}V${bottom + DEPTH}L${left} ${cy + DEPTH}Z`} fill={highlight ? "#9A4B24" : "#28313C"} />
      <path d={`M${right} ${cy}L${CX} ${bottom}V${bottom + DEPTH}L${right} ${cy + DEPTH}Z`} fill={highlight ? "#7D3B1B" : "#1F2730"} />
      <g transform={`matrix(${HALF_W / 200} ${HALF_H / 200} ${-HALF_W / 200} ${HALF_H / 200} ${CX} ${cy - HALF_H})`}>
        {children}
      </g>
    </g>
  );
}

export function ArchitectureDiagram({ title, layers }: { title: string; layers: string[] }) {
  return (
    <figure className="mx-auto w-full max-w-xl">
      <figcaption className="tag mb-3 border-b border-ink-line pb-3 text-mist">{title}</figcaption>
      <svg viewBox="0 0 566 468" className="block w-full" role="img" aria-label={`${title}: ${layers.join(", ")}`}>
        {/* katmanları bağlayan dikey akslar */}
        <g stroke={LINE} strokeWidth="1.5" strokeDasharray="3 6">
          <path d={`M${CX - HALF_W} ${centers[0]}V${centers[2]}M${CX + HALF_W} ${centers[0]}V${centers[2]}`} />
          <path d={`M${CX} ${centers[0]}V${centers[2]}`} />
        </g>

        {/* 03 hafif web aracı */}
        <Plate cy={centers[2]}>
          <rect width="200" height="200" fill="#36424F" />
          <rect x="18" y="18" width="164" height="34" fill="#28313C" />
          <rect x="28" y="30" width="70" height="10" fill={PAPER} />
          {[66, 98, 130].map((y, i) => (
            <g key={y}>
              <rect x="18" y={y} width="164" height="24" fill="#28313C" />
              <rect x="26" y={y + 6} width="12" height="12" fill={i < 2 ? COPPER : "none"} stroke={COPPER} strokeWidth="2" />
              <rect x="50" y={y + 9} width={[92, 68, 106][i]} height="6" fill="#AEB8C3" />
            </g>
          ))}
          <rect x="18" y="164" width="164" height="20" fill={COPPER} />
        </Plate>

        {/* 02 QR kart */}
        <Plate cy={centers[1]} highlight>
          <rect width="200" height="200" fill={COPPER} />
          <rect x="22" y="22" width="156" height="156" fill={PAPER} />
          <path
            fill="#11161C"
            d={QR.flatMap((row, y) =>
              [...row].map((cell, x) => (cell === "1" ? `M${37 + x * 6} ${37 + y * 6}h6v6h-6z` : "")),
            ).join("")}
          />
        </Plate>

        {/* 01 çok dilli web */}
        <Plate cy={centers[0]}>
          <rect width="200" height="200" fill={PAPER} />
          <rect width="200" height="22" fill="#D5DBE2" />
          <circle cx="13" cy="11" r="4" fill="#7E8B99" />
          <circle cx="27" cy="11" r="4" fill="#7E8B99" />
          <rect x="42" y="6" width="146" height="10" fill="#FFFFFF" />
          <g fontFamily="IBM Plex Mono, monospace" fontSize="15" fontWeight="500" textAnchor="middle">
            {["TR", "EN", "DE", "AR", "RU"].map((code, i) => (
              <g key={code}>
                <rect x={12 + i * 36} y="34" width="32" height="24" fill={i === 0 ? COPPER : "#E3E7EC"} />
                <text x={28 + i * 36} y="51" fill="#11161C">
                  {code}
                </text>
              </g>
            ))}
          </g>
          <rect x="12" y="72" width="104" height="14" fill="#11161C" />
          <rect x="12" y="94" width="84" height="7" fill="#AEB8C3" />
          <rect x="12" y="107" width="92" height="7" fill="#AEB8C3" />
          <rect x="126" y="70" width="62" height="50" fill="#36424F" />
          {[12, 74, 136].map((x) => (
            <rect key={x} x={x} y="134" width="52" height="52" fill="#FFFFFF" stroke="#C3CBD4" strokeWidth="2" />
          ))}
        </Plate>

        {/* etiketler */}
        <g fontFamily="IBM Plex Mono, monospace" fontSize="19" fontWeight="500" fill={PAPER}>
          {centers.map((cy, i) => (
            <g key={cy}>
              <path d={`M${CX + HALF_W} ${cy}h28`} stroke={COPPER} strokeWidth="2" />
              <circle cx={CX + HALF_W} cy={cy} r="4" fill={COPPER} />
              <text x={CX + HALF_W + 38} y={cy + 6}>
                {layers[i]}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </figure>
  );
}
