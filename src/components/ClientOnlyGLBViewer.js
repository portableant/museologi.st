import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "@reach/router";
import "@micropasts/glb-model-viewer/style.css";

const VIEWER_THEME = {
  accent: "#ff6b57",
  accentContrast: "#07121f",
  focus: "#7a8cff",
  surface: "#07121f",
};

const VIEWER_LOGO = {
  src: "https://micropasts.org/static/a6f6fbeb8c296b607de13a09a47603a7/cbcd2/MP_SOCIALMEDIA.webp",
  alt: "MicroPasts",
  href: "https://micropasts.org/",
  width: 36,
  height: 36,
};

const ClientOnlyGLBViewer = ({ models = [], modelUrl, title, heightMm }) => {
  const { pathname } = useLocation();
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
  const selectedModel =
    playlist.find(model => model.modelUrl === selectedModelUrl) || playlist[0];

  const handleSelectModel = useCallback(model => {
    if (model?.modelUrl) {
      setSelectedModelUrl(model.modelUrl);
    }
  }, []);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (!playlist.some(model => model.modelUrl === selectedModelUrl)) {
      setSelectedModelUrl(playlist[0]?.modelUrl);
    }
  }, [playlist, selectedModelUrl]);

  const hasPlaylist = playlist.length > 1;

  return (
    <div key={pathname} style={{ width: "100%", height: "650px" }}>
      {error ? (
        <div role="alert">Error loading 3D Model Viewer.</div>
      ) : Viewer && selectedModel ? (
        <Viewer
          modelUrl={selectedModel.modelUrl}
          title={selectedModel.title}
          knownMaxDimensionMm={selectedModel.knownMaxDimensionMm}
          theme={VIEWER_THEME}
          initialTheme="light"
          initialBackground="#111827"
          enableDeepLink={false}
          enableTextureFilters={false}
          enableAR
          desktopRailControls
          initialTitleCardCollapsed={true}
          playlist={hasPlaylist ? playlist : undefined}
          showFilmstrip={hasPlaylist}
          onSelectModel={hasPlaylist ? handleSelectModel : undefined}
          logo={VIEWER_LOGO}
        />
      ) : (
        <div role="status">Loading 3D Model Viewer...</div>
      )}
    </div>
  );
};

export default ClientOnlyGLBViewer;
