import React, { useEffect, useRef, useState } from "react";

const ClientOnlyIIIFViewer = ({ manifestId }) => {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    let viewer;
    setStatus("loading");

    import("@micropasts/iiif-viewer")
      .then(({ IIIFViewer }) => {
        if (!active) return;
        viewer = new IIIFViewer(containerRef.current, {
          manifestUrl: manifestId,
          showUrlInput: false,
          allowManifestDrop: false,
          theme: "light"
        });
        setStatus("ready");
      })
      .catch(error => {
        if (!active) return;
        console.error("Failed to load IIIF Viewer:", error);
        setStatus("error");
      });

    return () => {
      active = false;
      if (viewer) viewer.destroy();
    };
  }, [manifestId]);

  return (
    <>
      {status === "loading" && <div role="status">Loading IIIF Viewer...</div>}
      {status === "error" && <div role="alert">Error loading IIIF Viewer.</div>}
      <div ref={containerRef} />
    </>
  );
};

export default ClientOnlyIIIFViewer;
