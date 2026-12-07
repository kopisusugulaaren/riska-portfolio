// Simple line illustrations used instead of product photos.
// Replace with <img src="..."> once real photography is available.
const SHAPES = {
  vase: <path d="M44 20h32v8c0 8 14 14 14 34s-12 38-30 38-30-18-30-38 14-26 14-34z" />,
  lamp: <><path d="M30 20h60L102 62H18z" /><path d="M60 62v40M42 104h36" /></>,
  mug: <><path d="M30 34h52v44a18 18 0 0 1-18 18H48a18 18 0 0 1-18-18z" /><path d="M82 46h8a12 12 0 0 1 0 24h-8" /></>,
  throw: <><path d="M24 30h72v64H24z" /><path d="M24 46h72M24 62h72M24 78h72" opacity=".5" /><path d="M30 94v8M42 94v8M54 94v8M66 94v8M78 94v8M90 94v8" /></>,
  candle: <><path d="M36 44h48v52H36z" /><path d="M60 44v-8" /><path d="M60 22c6 6 6 10 0 14-6-4-6-8 0-14z" /></>,
  chair: <><path d="M30 30c0-6 60-6 60 0v34H30z" /><path d="M24 64h72v14H24zM30 78l-6 26M90 78l6 26" /></>,
  bowl: <><path d="M18 56h84c0 22-18 36-42 36S18 78 18 56z" /><path d="M48 92h24" /></>,
  pendant: <><path d="M60 12v22" /><path d="M60 34c26 0 38 20 38 40H22c0-20 12-40 38-40z" /><path d="M50 74c0 8 20 8 20 0" /></>
};

export default function ProductArt({ art, tone, className = "" }) {
  return (
    <div className={`grid place-items-center overflow-hidden ${className}`} style={{ background: tone }} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-3/5 w-3/5" fill="none" stroke="#2A2420" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity=".8">
        {SHAPES[art]}
      </svg>
    </div>
  );
}
