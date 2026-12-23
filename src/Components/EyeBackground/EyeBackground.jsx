import { useEffect, useRef } from 'react';
import toothlessFrame from '../../assets/toothless-frame.png';
import toothlessIris from '../../assets/toothless-iris.png';
import toothlessPupil from '../../assets/toothless-pupil.png';

const VIEW_W = 1024;
const VIEW_H = 556;
const IRIS_SIZE = 340;
const PUPIL_W = 160;
const PUPIL_H = 180;

// Exact eye center coordinates measured in the 1024x556 upright image
const EYES = [
  { id: 'left', cx: 262, cy: 188, maxX: 30, maxY: 18 },
  { id: 'right', cx: 761, cy: 188, maxX: 30, maxY: 18 },
];

const EyeBackground = () => {
  const wrapperRef = useRef(null);
  const svgRef = useRef(null);
  const irisRefs = useRef([]);
  const pupilRefs = useRef([]);
  const glintRefs = useRef([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
    const eyeState = EYES.map(() => ({ x: 0, y: 0 }));
    const headState = { x: 0, y: 0 };
    let rafId = null;

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const tick = () => {
      const svg = svgRef.current;
      if (svg) {
        const rect = svg.getBoundingClientRect();
        const scaleX = rect.width / VIEW_W;
        const scaleY = rect.height / VIEW_H;

        const normX = pointer.active ? (pointer.x / window.innerWidth - 0.5) * 2 : 0;
        const normY = pointer.active ? (pointer.y / window.innerHeight - 0.5) * 2 : 0;
        headState.x += (normX * 7 - headState.x) * 0.06;
        headState.y += (normY * 4 - headState.y) * 0.06;

        if (wrapperRef.current) {
          wrapperRef.current.style.transform = `translate3d(${headState.x.toFixed(2)}px, ${headState.y.toFixed(2)}px, 0)`;
        }

        EYES.forEach((eye, i) => {
          let tx = 0;
          let ty = 0;

          if (pointer.active && rect.width > 0 && rect.height > 0) {
            const eyeScreenX = rect.left + eye.cx * scaleX;
            const eyeScreenY = rect.top + eye.cy * scaleY;
            const dx = pointer.x - eyeScreenX;
            const dy = pointer.y - eyeScreenY;
            const dist = Math.hypot(dx, dy);

            const maxRadius = Math.max(window.innerWidth, window.innerHeight) * 0.36;
            const strength = Math.min(1, dist / Math.max(120, maxRadius));
            const eased = Math.pow(strength, 0.72);
            const angle = Math.atan2(dy, dx);

            tx = Math.cos(angle) * eye.maxX * eased;
            ty = Math.sin(angle) * eye.maxY * eased;
          }

          eyeState[i].x += (tx - eyeState[i].x) * 0.14;
          eyeState[i].y += (ty - eyeState[i].y) * 0.14;

          const ex = eyeState[i].x;
          const ey = eyeState[i].y;

          const irisEl = irisRefs.current[i];
          if (irisEl) {
            irisEl.setAttribute('transform', `translate(${(ex * 0.42).toFixed(2)} ${(ey * 0.42).toFixed(2)})`);
          }

          const pupilEl = pupilRefs.current[i];
          if (pupilEl) {
            pupilEl.setAttribute('transform', `translate(${ex.toFixed(2)} ${ey.toFixed(2)})`);
          }

          const glintEl = glintRefs.current[i];
          if (glintEl) {
            glintEl.setAttribute('transform', `translate(${(ex * 0.76).toFixed(2)} ${(ey * 0.76).toFixed(2)})`);
          }
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="eye-background pointer-events-none fixed inset-0 z-[1] flex items-center justify-center overflow-hidden"
    >
      <div
        ref={wrapperRef}
        className="eye-background-inner relative w-[min(100vw,1280px)] max-h-[92vh] will-change-transform"
        style={{
          aspectRatio: `${VIEW_W} / ${VIEW_H}`,
          opacity: 0.78,
          WebkitMaskImage: 'radial-gradient(ellipse 68% 72% at 50% 48%, #000 52%, transparent 98%)',
          maskImage: 'radial-gradient(ellipse 68% 72% at 50% 48%, #000 52%, transparent 98%)',
        }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-full w-full select-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="glintBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="0.9" />
            </filter>
            <clipPath id="leftEyeRegion">
              <rect x="110" y="85" width="275" height="225" />
            </clipPath>
            <clipPath id="rightEyeRegion">
              <rect x="640" y="85" width="275" height="225" />
            </clipPath>
          </defs>

          {EYES.map((eye, i) => (
            <g key={eye.id} clipPath={`url(#${eye.id}EyeRegion)`}>
              <g ref={(el) => { irisRefs.current[i] = el; }}>
                <image
                  href={toothlessIris}
                  x={eye.cx - IRIS_SIZE / 2}
                  y={eye.cy - IRIS_SIZE / 2}
                  width={IRIS_SIZE}
                  height={IRIS_SIZE}
                />
              </g>
              <g ref={(el) => { pupilRefs.current[i] = el; }}>
                <image
                  href={toothlessPupil}
                  x={eye.cx - PUPIL_W / 2}
                  y={eye.cy - PUPIL_H / 2}
                  width={PUPIL_W}
                  height={PUPIL_H}
                />
              </g>
              <g ref={(el) => { glintRefs.current[i] = el; }} filter="url(#glintBlur)">
                <rect
                  x={eye.cx - 23}
                  y={eye.cy - 26}
                  width="14"
                  height="16"
                  rx="4"
                  fill="rgba(235, 245, 255, 0.9)"
                />
                <circle
                  cx={eye.cx + 15}
                  cy={eye.cy + 24}
                  r="3.2"
                  fill="rgba(200, 235, 255, 0.28)"
                />
              </g>
            </g>
          ))}

          <image
            href={toothlessFrame}
            x="0"
            y="0"
            width={VIEW_W}
            height={VIEW_H}
          />
        </svg>
      </div>
    </div>
  );
};

export default EyeBackground;
