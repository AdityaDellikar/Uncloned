import React, { useRef, useEffect } from "react";

const Orb = () => {
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Handle high-DPI screens
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    ctx.scale(ratio, ratio);

    let width = window.innerWidth;
    let height = window.innerHeight;

    let orbX = width / 2;
    let orbY = height / 2;
    let baseRadius = 160;
    let pulse = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const radius = baseRadius + Math.sin(pulse) * 10;

      // Glowing orb gradient
      const gradient = ctx.createRadialGradient(orbX, orbY, radius * 0.25, orbX, orbY, radius);
      gradient.addColorStop(0, "rgba(168, 85, 247, 0.85)");
      gradient.addColorStop(0.4, "rgba(139, 92, 246, 0.4)");
      gradient.addColorStop(1, "rgba(79, 70, 229, 0)");

      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.shadowBlur = 40;
      ctx.shadowColor = "rgba(168, 85, 247, 0.5)";
      ctx.arc(orbX, orbY, radius, 0, Math.PI * 2);
      ctx.fill();

      pulse += 0.05;
    };

    const animate = () => {
      draw();
      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const dx = e.clientX - orbX;
      const dy = e.clientY - orbY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const interactionRadius = baseRadius * 1.2;

      if (distance < interactionRadius) {
        // Stronger pull when close
        orbX += dx * 0.12;
        orbY += dy * 0.12;
      } else {
        // Smooth return to center
        orbX += (width / 2 - orbX) * 0.02;
        orbY += (height / 2 - orbY) * 0.02;
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-none blur-sm"
    />
  );
};

export default Orb;