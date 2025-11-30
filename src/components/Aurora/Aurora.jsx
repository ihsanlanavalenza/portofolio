import React, { useRef, useEffect } from "react";

const Aurora = ({ 
  colorStops = ["#00DC82", "#36E4DA", "#0047FF"], 
  blend = 0.5, 
  amplitude = 1.0, 
  speed = 0.5 
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = () => {
      time += 0.01 * speed;
      
      // Clear canvas with fade effect
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - blend})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw aurora waves
      for (let i = 0; i < colorStops.length; i++) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);

        for (let x = 0; x <= canvas.width; x += 10) {
          const y = canvas.height * 0.5 + 
            Math.sin(x * 0.01 + time + i) * (50 * amplitude) +
            Math.sin(x * 0.02 + time * 1.5 + i) * (30 * amplitude) +
            Math.sin(x * 0.005 + time * 0.5 + i) * (80 * amplitude);
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, `${colorStops[i]}00`);
        gradient.addColorStop(0.5, `${colorStops[i]}40`);
        gradient.addColorStop(1, `${colorStops[i]}00`);

        ctx.fillStyle = gradient;
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [colorStops, blend, amplitude, speed]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
};

export default Aurora;
