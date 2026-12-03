import React, { useEffect, useState } from "react";
import "@micropasts/glb-model-viewer/style.css";

const ClientOnlyGLBViewer = ({ modelUrl, title, heightMm }) => {
  const [Viewer, setViewer] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    import("@micropasts/glb-model-viewer")
      .then(({ ModelViewer }) => {
        if (active) setViewer(() => ModelViewer);
      })
      .catch(err => {
        if (!active) return;
        console.error("Failed to load 3D Model Viewer:", err);
        setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "650px" }}>
      {error ? (
        <div role="alert">Error loading 3D Model Viewer.</div>
      ) : Viewer ? (
        <Viewer
          modelUrl={modelUrl}
          title={title}
          knownMaxDimensionMm={heightMm || null}
          initialTheme="light"
          enableDeepLink={false}
          enableTextureFilters={false}
          enableAr={true}
        />
      ) : (
        <div role="status">Loading 3D Model Viewer...</div>
      )}
    </div>
  );
};

export default ClientOnlyGLBViewer;
