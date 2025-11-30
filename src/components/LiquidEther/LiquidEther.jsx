import React, { useRef, useEffect } from "react";

const LiquidEther = ({ 
  colors = ["#00DC82", "#36E4DA", "#0047FF"],
  mouseForce = 20,
  cursorSize = 100,
  autoDemo = true,
  autoSpeed = 0.5,
  autoIntensity = 2.2
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    let animationId;
    let time = 0;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const blobs = colors.map((color, i) => ({
      x: Math.random() * (canvas.width || 800),
      y: Math.random() * (canvas.height || 600),
      radius: 150 + Math.random() * 100,
      color,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      offset: i * 2
    }));

    const draw = () => {
      time += 0.01 * autoSpeed;
      
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blobs.forEach((blob) => {
        // Auto movement
        if (autoDemo) {
          blob.x += Math.sin(time + blob.offset) * autoIntensity;
          blob.y += Math.cos(time + blob.offset * 0.5) * autoIntensity;
        }

        // Move blobs
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Bounce off walls
        if (blob.x < 0 || blob.x > canvas.width) blob.vx *= -1;
        if (blob.y < 0 || blob.y > canvas.height) blob.vy *= -1;

        // Keep in bounds
        blob.x = Math.max(0, Math.min(canvas.width, blob.x));
        blob.y = Math.max(0, Math.min(canvas.height, blob.y));

        // Mouse interaction
        const dx = mouseX - blob.x;
        const dy = mouseY - blob.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < cursorSize * 2) {
          blob.x -= (dx / dist) * mouseForce * 0.1;
          blob.y -= (dy / dist) * mouseForce * 0.1;
        }

        // Organic movement
        const offsetX = Math.sin(time + blob.offset) * 50;
        const offsetY = Math.cos(time + blob.offset) * 50;

        // Draw gradient blob
        const gradient = ctx.createRadialGradient(
          blob.x + offsetX, blob.y + offsetY, 0,
          blob.x + offsetX, blob.y + offsetY, blob.radius
        );
        gradient.addColorStop(0, blob.color + "80");
        gradient.addColorStop(0.5, blob.color + "40");
        gradient.addColorStop(1, blob.color + "00");

        ctx.beginPath();
        ctx.arc(blob.x + offsetX, blob.y + offsetY, blob.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [colors, mouseForce, cursorSize, autoDemo, autoSpeed, autoIntensity]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        filter: "blur(100px)",
        pointerEvents: "none",
      }}
    />
  );
};

export default LiquidEther;