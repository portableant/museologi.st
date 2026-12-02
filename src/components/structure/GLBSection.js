import * as React from "react";
import { Container } from "react-bootstrap";
import ClientOnlyGLBViewer from "../ClientOnlyGLBViewer";

/**
 * @param {object} props
 * @param {{url: string, title?: string, height?: number}[]} props.models - Models to display; height is the physical height in mm.
 */
const GLBSection = ({ models }) => {
  if (!models || models.length === 0) {
    return null;
  }

  return (
    <Container className="bg-pastel p-4 mb-4">
      <h2 className="text-black fw-bold mt-4">3D Models</h2>
      {models.map((model, idx) => (
        <div key={model.url || idx} className="my-4">
          <ClientOnlyGLBViewer modelUrl={model.url} title={model.title} heightMm={model.height} />
        </div>
      ))}
    </Container>
  );
};

export default GLBSection;
