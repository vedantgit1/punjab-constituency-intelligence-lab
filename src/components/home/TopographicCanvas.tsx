'use client';

import React, { useEffect, useRef } from 'react';
import { ALL_117_CONSTITUENCIES } from '@/lib/data/punjab-geo';

interface TopographicCanvasProps {
  isTransitioning?: boolean;
}

export const TopographicCanvas: React.FC<TopographicCanvasProps> = ({ isTransitioning = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Coordinate grid lines spacing
    const gridSize = 80;
    let pulseAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle background grid coordinate lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Center Punjab Cartographic Boundary Nodes (117 AC centroids projected)
      const scale = Math.min(width, height) * 0.75;
      const offsetX = width / 2 - scale * 0.5;
      const offsetY = height / 2 - scale * 0.45;

      pulseAngle += 0.015;
      const pulseFactor = 0.5 + Math.sin(pulseAngle) * 0.3;

      // 3. Draw inter-constituency triangulation contours
      ctx.strokeStyle = `rgba(217, 119, 6, ${0.08 + pulseFactor * 0.05})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let i = 0; i < ALL_117_CONSTITUENCIES.length; i += 3) {
        const c1 = ALL_117_CONSTITUENCIES[i];
        const nextIdx = (i + 4) % ALL_117_CONSTITUENCIES.length;
        const c2 = ALL_117_CONSTITUENCIES[nextIdx];

        const x1 = offsetX + (c1.mapX / 1000) * scale;
        const y1 = offsetY + (c1.mapY / 1000) * scale;
        const x2 = offsetX + (c2.mapX / 1000) * scale;
        const y2 = offsetY + (c2.mapY / 1000) * scale;

        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
      }
      ctx.stroke();

      // 4. Draw regional boundary contour loops (Majha, Doaba, Malwa)
      ['MAJHA', 'DOABA', 'MALWA'].forEach((rCode, idx) => {
        const regionPts = ALL_117_CONSTITUENCIES.filter(c => c.regionCode === rCode);
        if (regionPts.length > 2) {
          ctx.strokeStyle = rCode === 'MAJHA' 
            ? 'rgba(16, 185, 129, 0.18)' 
            : rCode === 'DOABA' 
            ? 'rgba(99, 102, 241, 0.18)' 
            : 'rgba(245, 158, 11, 0.18)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          regionPts.forEach((pt, pIdx) => {
            const px = offsetX + (pt.mapX / 1000) * scale;
            const py = offsetY + (pt.mapY / 1000) * scale;
            if (pIdx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.stroke();
        }
      });

      // 5. Draw 117 Constituency Centroid Points with subtle pulses
      ALL_117_CONSTITUENCIES.forEach((c, idx) => {
        const cx = offsetX + (c.mapX / 1000) * scale;
        const cy = offsetY + (c.mapY / 1000) * scale;

        // Node dot
        const color = c.regionCode === 'MAJHA'
          ? 'rgba(16, 185, 129, 0.65)'
          : c.regionCode === 'DOABA'
          ? 'rgba(99, 102, 241, 0.65)'
          : 'rgba(245, 158, 11, 0.65)';

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx, cy, 2, 0, Math.PI * 2);
        ctx.fill();

        // Pulsing ring for key battleground seats (e.g. Amritsar East #18, Lambi #84, Chamkaur Sahib #51)
        if ([18, 51, 84, 107].includes(c.acNumber)) {
          ctx.strokeStyle = `rgba(245, 158, 11, ${0.4 * pulseFactor})`;
          ctx.beginPath();
          ctx.arc(cx, cy, 6 + pulseFactor * 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // 6. Subtle atmospheric latitude/longitude labels
      ctx.fillStyle = 'rgba(100, 116, 139, 0.4)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText('31.1471° N, 75.3412° E (PUNJAB TRANS-HIMALAYAN PLAIN)', 30, height - 30);
      ctx.fillText('DELIMITATION: 117 ACs / 23 DISTRICTS / 3 REGIONS', width - 360, height - 30);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isTransitioning]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none transition-transform duration-1000 ease-out z-0 ${
        isTransitioning ? 'scale-125 opacity-40' : 'scale-100 opacity-90'
      }`}
    />
  );
};
