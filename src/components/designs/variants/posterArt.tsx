import React from 'react';

/**
 * One flat drawing for each article, on a 200 x 200 field.
 * `a` and `b` are the two art colours of the poster, `bg` is the colour of the paper.
 */
interface ArtColours {
  a: string;
  b: string;
  bg: string;
}

type Art = (colours: ArtColours) => React.ReactNode;

const INVADER = ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'];

const ART: Record<string, Art> = {
  'the-year-pull-requests-died': ({ a, b, bg }) => (
    <>
      <path d="M38 200V92a62 62 0 0 1 124 0v108z" fill={a} />
      <g fill="none" stroke={bg} strokeWidth="9">
        <circle cx="78" cy="88" r="11" /><circle cx="78" cy="152" r="11" /><circle cx="122" cy="152" r="11" />
        <path d="M78 99v42M122 141v-32a20 20 0 0 0-20-20h-6" />
      </g>
      <path d="M10 188h180v12H10z" fill={b} />
    </>
  ),
  'misalignment-at-openai': ({ a, b }) => (
    <>
      {Array.from({ length: 25 }, (_, i) => i !== 13 && (
        <rect key={i} x={18 + (i % 5) * 35} y={18 + Math.floor(i / 5) * 35} width="24" height="24" fill={a} />
      ))}
      <circle cx="142" cy="92" r="19" fill={b} />
    </>
  ),
  'level-7-the-team-captain': ({ a, b, bg }) => (
    <>
      <path d="M100 38L34 92l26 78h80l26-78z" fill="none" stroke={a} strokeWidth="7" />
      {[[34, 92], [166, 92], [60, 170], [140, 170]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="20" fill={a} />)}
      <circle cx="100" cy="42" r="36" fill={b} />
      <path d="M86 26h30l-17 34" fill="none" stroke={bg} strokeWidth="9" />
    </>
  ),
  'closing-the-loop': ({ a, b }) => (
    <>
      <path d="M150 58a65 65 0 1 0 14 56" fill="none" stroke={a} strokeWidth="26" />
      <path d="M118 74l58 8V24z" fill={b} />
    </>
  ),
  'mcp-to-restrict-agents': ({ a, b }) => (
    <>
      <circle cx="100" cy="100" r="66" fill={b} />
      {[18, 56, 94, 132, 170].map((x) => <rect key={x} x={x} y="10" width="12" height="180" fill={a} />)}
      <path d="M8 34h184v12H8zM8 154h184v12H8z" fill={a} />
    </>
  ),
  agentdeps: ({ a, b }) => (
    <>
      <path d="M100 20l72 38-72 38-72-38z" fill={b} />
      <path d="M28 66l66 35v84l-66-35z" fill={a} />
      <path d="M172 66l-66 35v84l66-35z" fill={a} opacity=".6" />
    </>
  ),
  'demystifying-the-agent': ({ a, b }) => (
    <>
      <circle cx="100" cy="52" r="38" fill={b} />
      <path d="M20 108h72v72H20z" fill={a} />
      <path d="M144 106l42 74h-84z" fill={a} />
    </>
  ),
  'kotlin-lsp-frustration': ({ a, b }) => (
    <g fill="none" strokeWidth="20">
      <path d="M86 62H54a38 38 0 0 0 0 76h32" stroke={a} />
      <path d="M114 62h32a38 38 0 0 1 0 76h-32" stroke={a} />
      <path d="M100 20v34M74 26l12 26M126 26l-12 26M100 146v34M74 174l12-26M126 174l-12-26" stroke={b} strokeWidth="8" />
    </g>
  ),
  'creating-games-with-my-son': ({ a, b }) => (
    <>
      {INVADER.flatMap((row, y) => row.split('').map((cell, x) => cell === '#' && <rect key={`${x}-${y}`} x={12 + x * 16} y={24 + y * 16} width="16.4" height="16.4" fill={a} />))}
      <path d="M92 160h16v30H92z" fill={b} />
    </>
  ),
  'ralph-wiggum-agentic-loops': ({ a, b }) => (
    <g fill="none" strokeWidth="13">
      <circle cx="100" cy="100" r="80" stroke={a} /><circle cx="100" cy="108" r="58" stroke={b} />
      <circle cx="100" cy="116" r="36" stroke={a} /><circle cx="100" cy="124" r="14" stroke={b} />
    </g>
  ),
  'the-reviewer': ({ a, b, bg }) => (
    <>
      <path d="M6 100c44-70 144-70 188 0-44 70-144 70-188 0z" fill={a} />
      <circle cx="100" cy="100" r="42" fill={b} /><circle cx="100" cy="100" r="18" fill={bg} />
    </>
  ),
  'technical-deflation-clean-code': ({ a, b }) => (
    <>
      {[150, 116, 84, 54, 28].map((height, i) => <rect key={height} x={12 + i * 36} y={188 - height} width="28" height={height} fill={i === 4 ? b : a} />)}
    </>
  ),
  'java-vs-kotlin-ai': ({ a, b }) => (
    <>
      <path d="M16 16h84L16 100z" fill={b} /><path d="M100 16h84L16 184v-84z" fill={a} /><path d="M100 100l84 84H16z" fill={b} />
    </>
  ),
  'infographics-comparison': ({ a, b }) => (
    <>
      <path d="M92 40a58 58 0 1 0 58 58H92z" fill={a} /><path d="M104 28v58h58a58 58 0 0 0-58-58z" fill={b} />
      <path d="M20 172h160v14H20z" fill={a} />
    </>
  ),
  'the-ai-coding-ladder': ({ a, b }) => (
    <>
      <path d="M52 6h16v194H52zM132 6h16v194h-16z" fill={a} />
      {[22, 54, 86, 118, 150, 182].map((y, i) => <rect key={y} x="52" y={y} width="96" height="12" fill={i === 0 ? b : a} />)}
    </>
  ),
  'my-ai-workflow': ({ a, b }) => (
    <>
      <path d="M20 30h160v16H20zM92 8h16v60H92z" fill={a} />
      <path d="M32 46v70M168 46v52M100 68v66" stroke={a} strokeWidth="4" />
      <path d="M8 116h48v48H8zM144 98h48v48h-48z" fill={a} /><circle cx="100" cy="160" r="28" fill={b} />
    </>
  ),
  'the-death-of-the-ide': ({ a, b, bg }) => (
    <>
      <path d="M12 28h176v144H12z" fill={a} /><path d="M22 58h156v104H22z" fill={bg} />
      <circle cx="30" cy="43" r="6" fill={bg} /><circle cx="50" cy="43" r="6" fill={bg} /><circle cx="70" cy="43" r="6" fill={bg} />
      <path d="M68 78l64 64M132 78l-64 64" stroke={b} strokeWidth="18" />
    </>
  ),
  'ai-tools-are-funny': ({ a, b }) => (
    <>
      <circle cx="58" cy="60" r="22" fill={b} /><path d="M124 60h44" stroke={b} strokeWidth="18" />
      <path d="M20 104h160a80 80 0 0 1-160 0z" fill={a} />
    </>
  ),
  'when-ai-assistants-reach-for-cli-tools': ({ a, b }) => (
    <>
      <path d="M24 48l56 52-56 52" fill="none" stroke={a} strokeWidth="26" /><path d="M100 142h80v26h-80z" fill={b} />
    </>
  ),
  'the-new-website': ({ a, b }) => (
    <>
      <path d="M14 20h172v112H14z" fill={a} /><path d="M96 80l78 34-34 12-12 34z" fill={b} transform="translate(8 18)" />
    </>
  ),
  'unraveling-the-code-kotlin-edge-over-java-streams': ({ a, b }) => (
    <g fill="none" strokeWidth="15">
      {[28, 64, 100, 136, 172].map((y, i) => <path key={y} d={`M0 ${y}q25-32 50 0t50 0 50 0 50 0`} stroke={i === 2 ? b : a} />)}
    </g>
  ),
  'how-does-limitrate-work-in-reactor': ({ a, b }) => (
    <>
      <path d="M10 14h180l-66 86v80l-48 14V100z" fill={a} /><circle cx="100" cy="42" r="14" fill={b} />
    </>
  ),
  'how-to-use-groupby-in-reactor': ({ a, b }) => (
    <>
      {[34, 78, 122, 166].map((y, row) => [30, 65, 100, 135, 170].map((x, col) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="14" fill={row === 1 ? b : a} opacity={row > 1 && col > 5 - row ? 0.3 : 1} />
      )))}
    </>
  ),
  'debugging-demand-in-reactor': ({ a, b }) => (
    <>
      <path d="M58 14l44 54H76v118H40V68H14z" fill={a} /><path d="M142 186l-44-54h26V14h36v118h26z" fill={b} />
    </>
  ),
  'starting-inspired-it': ({ a, b }) => (
    <>
      <path d="M58 12h48v48H58z" fill={b} /><path d="M58 76h48v116H58z" fill={a} />
    </>
  ),
};

const FALLBACK: Art = ({ a, b }) => (
  <>
    <circle cx="100" cy="100" r="80" fill={a} /><path d="M100 20a80 80 0 0 1 0 160z" fill={b} />
  </>
);

interface PosterArtProps extends ArtColours {
  slug: string;
  className?: string;
}

export default function PosterArt({ slug, className, ...colours }: PosterArtProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {(ART[slug] || FALLBACK)(colours)}
    </svg>
  );
}
