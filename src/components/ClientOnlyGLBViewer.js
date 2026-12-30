import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "@reach/router";
import "@micropasts/glb-model-viewer/style.css";

const ClientOnlyGLBViewer = ({ models = [], modelUrl, title, heightMm }) => {
  const { pathname } = useLocation();
  const [hasMounted, setHasMounted] = useState(false);
  const [Viewer, setViewer] = useState(null);
  const [error, setError] = useState(false);
  const playlist = useMemo(() => {
    const sourceModels = models.length > 0
      ? models
      : [{ url: modelUrl, title, height: heightMm }];

    return sourceModels
      .filter(model => model?.url)
      .map((model, idx) => ({
        id: model.id || model.url || `model-${idx}`,
        label: model.title || `3D model ${idx + 1}`,
        modelUrl: model.url,
        title: model.title,
        knownMaxDimensionMm: model.height || null,
      }));
  }, [models, modelUrl, title, heightMm]);
  const [selectedModelUrl, setSelectedModelUrl] = useState(playlist[0]?.modelUrl);
  const selectedModel = playlist.find(model => model.modelUrl === selectedModelUrl) || playlist[0];

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) return undefined;

    let active = true;

    import("@micropasts/glb-model-viewer")
      .then(({ ModelViewer }) => {
        if (active) {
          setViewer(() => ModelViewer);
        }
      })
      .catch(err => {
        if (!active) return;
        console.error("Failed to load 3D Model Viewer:", err);
        setError(true);
      });

    return () => {
      active = false;
    };
  }, [hasMounted]);

  useEffect(() => {
    if (!playlist.some(model => model.modelUrl === selectedModelUrl)) {
      setSelectedModelUrl(playlist[0]?.modelUrl);
    }
  }, [playlist, selectedModelUrl]);

  return (
    <div key={pathname} style={{ width: "100%", height: "650px" }}>
      {error ? (
        <div role="alert">Error loading 3D Model Viewer.</div>
      ) : hasMounted && Viewer && selectedModel ? (
        <Viewer
          key={selectedModel.modelUrl}
          {...selectedModel}
          theme={{
            accent: "#ff6b57",
            accentContrast: "#07121f",
            focus: "#7a8cff",
            surface: "#07121f",
          }}
          initialTheme="light"
          initialBackground="#111827"
          enableDeepLink={false}
          enableTextureFilters={false}
          enableAR
          desktopRailControls
          initialTitleCardCollapsed={true}
          playlist={playlist.length > 1 ? playlist : undefined}
          showFilmstrip={playlist.length > 1}
          onSelectModel={playlist.length > 1
            ? model => setSelectedModelUrl(model.modelUrl)
            : undefined}
          logo={{
            src: "https://micropasts.org/static/a6f6fbeb8c296b607de13a09a47603a7/cbcd2/MP_SOCIALMEDIA.webp",
            alt: "MicroPasts",
            href: "https://micropasts.org/",
            width: 36,
            height: 36,
          }}
        />
      ) : (
        <div role="status">Loading 3D Model Viewer...</div>
      )}
    </div>
  );
};

export default ClientOnlyGLBViewer;
