"use client";

import { useEffect } from "react";

export default function ModelViewer({ src }) {
  useEffect(() => {
    import("@google/model-viewer");
  }, []);

  return (
    <model-viewer
      src={src}
      alt="3D Model"
      camera-controls
      auto-rotate
      auto-rotate-delay="0"
      rotation-per-second="20deg"
      ar
      ar-modes="webxr scene-viewer quick-look"
      ar-scale="auto"
      ar-placement="floor"
      environment-image="legacy"
      exposure="1.5"
      shadow-intensity="1"
      shadow-softness="0.8"
      interaction-prompt="auto"
      style={{
        width: "100%",
        height: "300px",
        backgroundColor: "#141210",
        borderRadius: "20px",
      }}
    />
  );
}