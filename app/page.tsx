"use client";

import { useRef, useState, useEffect, useCallback } from "react";

type RecorderState = "idle" | "recording" | "processing" | "done";

export default function HomePage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [recorderState, setRecorderState] = useState<RecorderState>("idle");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isPreviewing, setIsPreviewing] = useState(false);

  const width = 1920; // 16:9
  const height = 1080; // 16:9
  const durationSeconds = 12; // final video duration
  const targetFps = 60;

  const drawFrame = useCallback((ctx: CanvasRenderingContext2D, t: number) => {
    // t in seconds
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;

    // Background gradient sky
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, "#0b1225");
    gradient.addColorStop(1, "#1e2761");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    // Radiant aura
    const auraRadius = Math.max(w, h) * 0.45;
    for (let i = 0; i < 8; i++) {
      const phase = (i / 8) * Math.PI * 2 + t * 0.6;
      const cx = w * 0.5 + Math.cos(phase) * 30;
      const cy = h * 0.5 + Math.sin(phase) * 20;
      const rad = auraRadius * (0.7 + 0.3 * Math.sin(t * 0.9 + i));
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(255, 230, 150, 0.25)");
      g.addColorStop(1, "rgba(255, 230, 150, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Lotus throne (stylized)
    const lotusCenterX = w * 0.5;
    const lotusCenterY = h * 0.72;
    const petalCount = 16;
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2 + Math.sin(t * 0.6) * 0.08;
      const radius = 220 + 8 * Math.sin(t * 2 + i * 0.7);
      const x = lotusCenterX + Math.cos(angle) * radius;
      const y = lotusCenterY + Math.sin(angle) * radius * 0.55;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      const petalLen = 160 + 12 * Math.sin(t * 1.7 + i);
      const petalWid = 70;
      const grd = ctx.createLinearGradient(0, 0, 0, petalLen);
      grd.addColorStop(0, "#ff8bb0");
      grd.addColorStop(1, "#ff4d7a");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(petalWid * 0.8, petalLen * 0.25, 0, petalLen);
      ctx.quadraticCurveTo(-petalWid * 0.8, petalLen * 0.25, 0, 0);
      ctx.closePath();
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.restore();
    }

    // Goddess (abstract, respectful silhouette and golden radiance)
    ctx.save();
    ctx.translate(w * 0.5, h * 0.47);

    // Golden halo
    for (let r = 0; r < 5; r++) {
      const rr = 170 + r * 20 + Math.sin(t * 1.2 + r) * 4;
      ctx.strokeStyle = `rgba(255, 212, 121, ${0.25 - r * 0.04})`;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 0, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Silhouette
    const bodyGradient = ctx.createLinearGradient(0, -220, 0, 240);
    bodyGradient.addColorStop(0, "#ffe39a");
    bodyGradient.addColorStop(1, "#f2b84c");
    ctx.fillStyle = bodyGradient;
    ctx.beginPath();
    ctx.moveTo(0, -220);
    ctx.bezierCurveTo(80, -160, 90, -40, 40, 60);
    ctx.bezierCurveTo(10, 130, -10, 130, -40, 60);
    ctx.bezierCurveTo(-90, -40, -80, -160, 0, -220);
    ctx.closePath();
    ctx.globalAlpha = 0.95;
    ctx.fill();

    // Veena (stylized instrument)
    ctx.save();
    ctx.rotate(-0.08);
    ctx.translate(-120, 10);
    ctx.strokeStyle = "#7a4c1e";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-200, -40);
    ctx.quadraticCurveTo(-60, -20, 160, 10);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#e9c06b";
    for (let s = 0; s < 4; s++) {
      ctx.beginPath();
      ctx.moveTo(-180, -30 + s * 12);
      ctx.lineTo(150, -10 + s * 8);
      ctx.stroke();
    }
    ctx.restore();

    // Books of wisdom
    ctx.save();
    ctx.translate(140, 90);
    const bookW = 120;
    const bookH = 60;
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = ["#d5e2ff", "#ffdcdc", "#eaffd5"][b];
      ctx.strokeStyle = "#ffffff";
      ctx.globalAlpha = 0.9;
      ctx.fillRect(-bookW / 2, -bookH / 2 - b * 18, bookW, bookH);
      ctx.strokeRect(-bookW / 2, -bookH / 2 - b * 18, bookW, bookH);
    }
    ctx.restore();

    // Swan (abstract, near lotus)
    ctx.save();
    ctx.translate(-360, 200);
    ctx.scale(1.1, 1.1);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-40, 0);
    ctx.quadraticCurveTo(-10, -60, 40, -10);
    ctx.quadraticCurveTo(10, 10, -40, 0);
    ctx.stroke();
    ctx.restore();

    // Particles (knowledge light)
    const particleCount = 180;
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + t * 0.5;
      const radius = 40 + (i % 60) * 6 + Math.sin(t * 1.3 + i) * 3;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      const alpha = 0.4 + 0.4 * Math.sin(t * 2 + i);
      ctx.fillStyle = `rgba(255, 240, 200, ${alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Subtle stars in background
    ctx.save();
    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 140; i++) {
      const sx = ((i * 127) % w) + ((Math.sin(t * 0.2 + i) * 0.5 + 0.5) * 3);
      const sy = ((i * 337) % h);
      const twinkle = 0.5 + 0.5 * Math.sin(t * 3 + i * 0.7);
      ctx.fillStyle = `rgba(255,255,255,${0.1 + twinkle * 0.4})`;
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.restore();
  }, []);

  // Animation loop for preview and when recording
  useEffect(() => {
    let rafId = 0;
    let startTs = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = (ts: number) => {
      if (startTs === 0) startTs = ts;
      const t = (ts - startTs) / 1000;
      drawFrame(ctx, t);
      if (isPreviewing || recorderState === "recording") {
        rafId = requestAnimationFrame(loop);
      }
    };

    if (isPreviewing || recorderState === "recording") {
      rafId = requestAnimationFrame(loop);
    }

    return () => cancelAnimationFrame(rafId);
  }, [isPreviewing, recorderState, drawFrame]);

  const startPreview = () => setIsPreviewing(true);
  const stopPreview = () => setIsPreviewing(false);

  const recordVideo = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!("captureStream" in canvas)) {
      alert("Canvas captureStream not supported in this browser.");
      return;
    }

    setVideoUrl(null);
    setRecorderState("recording");
    setIsPreviewing(false);

    const stream = (canvas as any).captureStream(targetFps) as MediaStream;
    const supportedType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : MediaRecorder.isTypeSupported("video/webm;codecs=vp8")
      ? "video/webm;codecs=vp8"
      : "video/webm";

    const recorder = new MediaRecorder(stream, {
      mimeType: supportedType,
      videoBitsPerSecond: 8_000_000,
    });

    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      setRecorderState("processing");
      const blob = new Blob(chunks, { type: supportedType });
      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
      setRecorderState("done");
    };

    // Drive deterministic animation during recording
    let frame = 0;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const totalFrames = Math.floor(durationSeconds * targetFps);

    const renderNext = () => {
      const t = frame / targetFps;
      drawFrame(ctx, t);
      frame++;
      if (frame < totalFrames) {
        // Use setTimeout to better pace frames independent of rAF
        setTimeout(renderNext, 1000 / targetFps);
      } else {
        recorder.stop();
      }
    };

    recorder.start();
    renderNext();
  };

  return (
    <main className="container">
      <header className="header">
        <h1>Goddess Saraswati ? 16:9 Animated Video</h1>
        <p className="subtitle">Generate a respectful, stylized animation and export a WebM video.</p>
      </header>

      <section className="canvasWrap">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="canvas"
        />
      </section>

      <section className="controls">
        {isPreviewing ? (
          <button className="btn" onClick={stopPreview}>Stop Preview</button>
        ) : (
          <button className="btn" onClick={startPreview}>Play Preview</button>
        )}

        <button
          className="btn primary"
          disabled={recorderState === "recording"}
          onClick={recordVideo}
        >
          {recorderState === "recording" ? "Recording?" : `Render ${durationSeconds}s Video (WebM)`}
        </button>

        {recorderState === "processing" && <span className="status">Processing?</span>}
        {videoUrl && (
          <a className="btn secondary" href={videoUrl} download={`saraswati_${Date.now()}.webm`}>
            Download Video
          </a>
        )}
      </section>

      <footer className="footer">
        <span>1920?1080 (16:9) ? {targetFps} fps ? WebM</span>
      </footer>
    </main>
  );
}
