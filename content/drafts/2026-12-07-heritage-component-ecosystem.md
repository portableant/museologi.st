---
title: Building a Modular Component Ecosystem for Heritage Platforms
date: 2026-12-07
last_modified_at: 2026-12-07
description: "Applying Cambridge Judge Business School ecosystem theory to cultural heritage: how interlinked open-source tools like @micropasts/iiif-viewer and @micropasts/glb-model-viewer combine to power @micropasts/chrono-manifest"
section: blog
slug: /blog/heritage-component-ecosystem/
featuredImg: ../images/2025/07/default-2.jpg
background: ../images/2025/07/default-2.jpg
tags:
  - ecosystems
  - digital-transformation
  - iiif
  - 3d
  - micropasts
  - museums
  - architecture
---

Over my career I have spent a lot of time building, focused open-source technology for museums, archaeology, and digital heritage. In my [previous post on setting up an IIIF stack](/blog/iiif-directus-cantaloupe/), I walked through stitching together Cantaloupe, Directus, S3, and GitHub Pages to serve standards-compliant images and manifests. That post solved an infrastructure problem. What followed was a much more interesting strategic question: how do you turn a collection of standalone heritage tools into a genuine, reusable **ecosystem** rather than yet another brittle, bespoke museum website?

Much of my thinking on this has been shaped by business school theory on digital platforms and ecosystems—specifically the frameworks taught on the **Cambridge Judge Business School (CJBS)** digital transformation courses (such as *Digital Transformation: From Strategy to Execution* and *Platforms, Ecosystems and AI-Driven Strategies*). When you strip away the corporate jargon and apply those ideas to cultural heritage, they explain almost everything that goes wrong with traditional museum IT procurement—and point directly towards a much more sustainable way of building.

<div class="alert alert-primary" role="alert">
This post blends digital strategy theory with practical front-end architecture. Grab a coffee—it is another long one!
</div>

To put the theory into practice, I have been building and publishing a suite of interlinked, open-source packages under the `@micropasts` scope on npm, all designed to work independently or snap together. All of these have been built from a structured plan, using Agile methodologies to iterate quickly while maintaining modularity and adherence to open standards - user stories, sprints, and continuous integration are all employed to ensure quality and adaptability. Assuming you, as the reader, know nothing about MicroPasts - this was an AHRC funded project that focused on micro-scale digital heritage research and engagement, providing tools and frameworks for museums, archaeologists, and researchers to document, visualise, and interact with cultural heritage data in a modular and reusable way. An ideal synonym for this approach is **component-based heritage infrastructure**.

Over the last two weeks I have built, released and iterated 19 packages including these core components - which were all designed to be consumed for a rebuild of my Portable Antiquities Scheme systems as a new framework (this is done - release soon). All of these products are centred around well documented, shared standards - linked open data, IIIF, Web Annotations, open formats eg GLB/glTF, CSV, JSON and use modular, reusable design patterns to ensure interoperability and long-term sustainability (built in React). Packages have automated testing (Unit and E2E), continuous integration, and thorough documentation to facilitate adoption and contribution by the wider heritage community - will they want to use them is the big question!

* **[@micropasts/iiif-viewer](https://github.com/MicroPasts/iiif-viewer)** — Framework-agnostic IIIF Presentation 2.x, 3.0 & 4.0 viewer (2D deep-zoom, 3D scenes, maps, audio/video, annotations) — open source (MPL-2.0)
* **[@micropasts/glb-model-viewer](https://github.com/micropasts/glb-viewer)** — High-precision Three.js GLB/glTF 3D artefact viewer with physical scale calibration, spatial annotations, and slicing — open source (MIT)
* **[@micropasts/provenance-timeline](https://github.com/micropasts/provenance-timeline)** — Interactive provenance viewer, displaying sections of Linked Art json — open source (MIT)
* **Supporting standards & adapters** — IIIF Presentation APIs, W3C Web Annotations, `navDate` / `navPlace`, and Shadow DOM Web Components — open standards
* **[@micropasts/chrono-manifest](https://github.com/micropasts/chrono-manifest)** — The orchestrating layer that composes these interlinked components into chronological, multimedia heritage narratives — open source

Below, I outline the ecosystem theory that underpins this work, how each component is architected to act as a modular building block, and how they converge to power `@micropasts/chrono-manifest`.

## Why Museums Struggle with Monoliths: The Ecosystem Perspective

For decades, cultural heritage organisations have procured digital platforms as **linear pipelines** (to borrow the language of platform strategy). A museum commissions an agency to build a monolithic website or collections portal; data flows in one direction from a Collections Management System (CMS) to a tightly coupled front end; three to five years later, the agency moves on, the stack rots, and the whole thing is binned and rebuilt from scratch and the digital and IT team who procured it are left to pick up the pieces and blame is passed around.

### What is a Digital Ecosystem?

In the digital transformation curricula taught at **Cambridge Judge Business School**, organisations are encouraged to stop viewing digital products as isolated silos and instead design for **business and innovation ecosystems**. Drawing on foundational management scholarship—including **Ron Adner’s** work on ecosystem alignment, **Michael Jacobides, Carmelo Cennamo, and Annabelle Gawer** on modularity and complementarities, and **Yoo, Henfridsson, and Lyytinen** on **Layered Modular Architecture (LMA)**—several core principles stand out:

### Key Concepts from Business School Ecosystem Theory

- **Pipelines vs. Platforms:** Traditional pipelines create value linearly inside a single organisation. Platform ecosystems create value by orchestrating interactions and enabling reuse across a wider community of developers, curators, and researchers.
- **Modularity & Standardised Interfaces:** Complex systems scale when they are decomposed into loosely coupled modules that communicate through open, predictable contracts (APIs, JSON schemas, Web Components). Each module can evolve independently without breaking the whole.
- **Complementarity (Unique & Supermodular):** In Jacobides et al.’s framing, ecosystems thrive when Component A makes Component B more valuable. A 3D artefact viewer is useful on its own; an IIIF manifest viewer is useful on its own; when they share W3C Web Annotation schemas and IIIF 3D/Presentation standards, combining them creates capabilities neither had alone.
- **Layered Modular Architecture (LMA):** Digital products operate across decoupled layers—storage/infrastructure (S3, Cantaloupe), data/metadata (Directus, IIIF manifests), presentation components (`iiif-viewer`, `glb-model-viewer`), and narrative orchestration (`chrono-manifest`). Swapping one layer does not require rewriting the others.
- **Open Innovation & Governance:** A recurring theme in Judge’s digital transformation courses is balancing **openness** (inviting external adoption, contributions, and remixing) with **governance** (maintaining quality, accessibility, clear licensing, and predictable interfaces).
- **Overcoming Organisational Inertia:** Incumbent institutions—whether Fortune 500 firms or national museums—often fail at digital transformation not because the technology is unavailable, but because funding models, procurement rules, and risk-averse cultures reward closed, one-off projects over shared, modular infrastructure.

### Typical Heritage Use Cases

- Embedding calibrated 3D photogrammetry scans alongside archival 2D photography without building a custom viewer for every exhibition microsite.
- Allowing a small regional museum, a university archaeology department, and a static personal research site (like this Gatsby site) to consume the exact same maintained packages via npm or a `<script>` tag.
- Composing chronological stories—excavation phases, conservation histories, or object biographies—that pull live IIIF manifests, maps, and 3D models from distributed institutional repositories.

## Mapping the `@micropasts` Component Architecture

In CJBS ecosystem mapping exercises, you start by identifying the core value proposition, the modular building blocks, and the interfaces that bind them together. In the `@micropasts` ecosystem, the architecture follows a clean layered model:

```mermaid
flowchart TD
    subgraph Infra["1. Storage & Standards Layer"]
        IIIF["IIIF Image & Presentation APIs (2.x / 3.0 / 4.0)"]
        GLB["GLB / glTF 3D Assets & Paradata"]
        W3C["W3C Web Annotations & GeoJSON (navPlace)"]
    end

    subgraph Modules["2. Interlinked Component Layer"]
        IV["@micropasts/iiif-viewer\n(2D Deep-Zoom, Maps, A/V, 3D Scenes)"]
        GV["@micropasts/glb-model-viewer\n(Calibrated 3D, Measurements, Slicing)"]
    end

    subgraph Orchestration["3. Narrative & Platform Layer"]
        CM["@micropasts/chrono-manifest\n(Chronological Composition & Storytelling)"]
    end

    subgraph Hosts["4. Host Platforms"]
        Gatsby["Static Sites (Gatsby / Astro / Hugo)"]
        CMS["Museum Portals (Drupal / Laravel / Directus)"]
        Research["Digital Humanities & Teaching Apps"]
    end

    IIIF --> IV
    W3C --> IV
    GLB --> GV
    W3C --> GV
    IV --> CM
    GV --> CM
    CM --> Gatsby
    CM --> CMS
    CM --> Research
    IV --> Gatsby
    GV --> Gatsby
```

Notice the key property of a **Layered Modular Architecture**: a host platform can consume `@micropasts/iiif-viewer` or `@micropasts/glb-model-viewer` directly for single-object pages (as I already do across this site), *or* adopt `@micropasts/chrono-manifest` when it needs to orchestrate them across time and space.

## Component 1: `@micropasts/iiif-viewer`

### What is `@micropasts/iiif-viewer`?

`@micropasts/iiif-viewer` is a framework-agnostic **IIIF Presentation API 2.x, 3.0, and 4.0** viewer built with OpenSeadragon, Three.js, MapLibre GL JS, and Tailwind CSS v4. Because museums run everything from legacy PHP and Drupal to modern React, Vue, and static site generators, keeping the core viewer framework-agnostic lowers the barrier to adoption—a classic platform openness decision. There are plenty of other really high quality systems in this space - Clover, Universal Viewer, Kasane, and Mirador, to name a few. However, I built this as my first big learning exercise using AI to supercharge development. 

### Key Features

- **Multi-Version IIIF Support:** Normalises Presentation 2.x (`sequences`/`canvases`), Presentation 3.0 (`items`/`AnnotationPage`), and Presentation 4.0 (`Scene`/`Model`/`SpecificResource`) manifests seamlessly.
- **Mixed-Media Filmstrip:** Handles tiled 2D deep-zoom images, Presentation 3 audio/video (with WebVTT captions), and Three.js 3D scenes inside a single interface.
- **Temporal & Spatial Awareness:** Supports optional `navDate` timelines for chronological browsing and `navPlace` rendering on a MapLibre map—crucial interfaces for linking into chronological storytelling tools.
- **Comparison & Research Tools:** Includes side-by-side canvas comparison, physical rulers, image filters, annotation inspection (`xywh` focus), IIIF Search API support, and Auth 1 / Auth 2 flows.
- **Scoped Theming & Proxy Routing:** Ships with isolated dark/light styling and configurable proxy rules to handle the inevitable CORS headaches of institutional servers.

### Installing and Mounting `@micropasts/iiif-viewer`

Install the package from npm:

```bash
npm install @micropasts/iiif-viewer
```

Because it exposes a clean JavaScript class alongside ES Module and UMD builds, wrapping it for a React/Gatsby host platform takes only a few lines:

```javascript
import React, { useEffect, useRef } from "react";

export default function IIIFEmbed({ manifestId }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let viewer;
    let active = true;

    import("@micropasts/iiif-viewer").then(({ IIIFViewer }) => {
      if (!active || !containerRef.current) return;
      viewer = new IIIFViewer(containerRef.current, {
        manifestUrl: manifestId,
        showUrlInput: false,
        allowManifestDrop: false,
        theme: "light",
      });
    });

    return () => {
      active = false;
      if (viewer) viewer.destroy();
    };
  }, [manifestId]);

  return <div ref={containerRef} />;
}
```

<!-- TODO: Add screenshot of @micropasts/iiif-viewer interface -->

## Component 2: `@micropasts/glb-model-viewer`

### What is `@micropasts/glb-model-viewer`?

While IIIF Presentation 4.0 brings 3D scenes into the manifest world, archaeological and numismatic research often demands specialist metrological and diagnostic tools. `@micropasts/glb-model-viewer` is a lightweight, high-precision Three.js GLB/glTF viewer built specifically for cultural heritage and scientific inspection.

Crucially, from an ecosystem perspective, it ships **both** as a composable React library *and* as a stylesheet-free **Shadow DOM Web Component** (`@micropasts/glb-model-viewer/web-component`), meaning it can drop into non-React museum CMS templates without CSS collisions.

### Key Features

- **3-Tier Physical Scale Calibration:** Supports database-driven auto-scaling (`knownMaxDimensionMm`), metric sanity checks, and interactive 2-point on-screen calibration for unscaled photogrammetry meshes.
- **Portable 3D Spatial Annotations & Guided Tours:** Uses a backend-agnostic schema with bidirectional adapters (`toW3CWebAnnotations`) for W3C Web Annotations and IIIF 3D `PointSelector` payloads.
- **Archaeological Inspection Tools:** Includes a dynamic zebra photoscale bar with reference silhouettes (AA cell, 330ml can, A4 sheet), BVH-accelerated point-to-point surface measurements (`three-mesh-bvh`), X/Y/Z cross-section slicing, and diagnostic shaders (PBR, Relief, Clay, Normals, Wireframe).
- **Paradata & Multi-Format Export:** Displays capture provenance and allows in-browser export to `.glb`, `.obj`, binary 3D-print-ready `.stl`, `.png`, or a 360° turntable `.webm`.

### Installing and Mounting `@micropasts/glb-model-viewer`

```bash
npm install @micropasts/glb-model-viewer three
```

```jsx
import React from "react";
import { ModelViewer } from "@micropasts/glb-model-viewer";
import "@micropasts/glb-model-viewer/style.css";

export default function ArtefactViewer({ modelUrl, title, heightMm }) {
  return (
    <div style={{ width: "100%", height: "650px" }}>
      <ModelViewer
        modelUrl={modelUrl}
        title={title}
        knownMaxDimensionMm={heightMm}
        initialTheme="light"
        enableAR
        desktopRailControls
      />
    </div>
  );
}
```

> **Tip:** Notice how both viewers respect the same open-standards boundary—W3C Web Annotations, scoped light/dark themes, and accessible keyboard controls. That shared design language is what makes higher-level composition painless.

<!-- TODO: Add screenshot of @micropasts/glb-model-viewer interface -->

## Orchestrating the Ecosystem: `@micropasts/chrono-manifest`

This is where the business school theory of **supermodular complementarity** and **ecosystem orchestration** stops being abstract and becomes tangible code.

Individually, `@micropasts/iiif-viewer` and `@micropasts/glb-model-viewer` solve well-defined viewing problems. However, museum storytelling rarely revolves around a single isolated object frozen in time. Curators, archaeologists, and historians tell **chronological narratives**: how a site was excavated phase by phase, how a monument changed across centuries, or how archival drawings, modern photography, and 3D scans relate to one another across a timeline.

`@micropasts/chrono-manifest` sits at the **orchestration layer** of the ecosystem. Rather than re-implementing a deep-zoom tile renderer or a WebGL photogrammetry engine from scratch, it composes the existing `@micropasts` packages around chronological metadata (such as IIIF `navDate`, structured timeline entries, and linked manifests).

### How the Pieces Link Together

1. **Shared Data Contracts:** Standard IIIF manifests and W3C Web Annotations act as the "API glue" between storage (Cantaloupe, S3, GitHub Pages, or an institutional repository) and the front-end components.
2. **Delegated Rendering:** When a timeline entry references a 2D archival plate, map, or multi-canvas manuscript, `@micropasts/chrono-manifest` delegates rendering to `@micropasts/iiif-viewer`. When an entry features a calibrated 3D artefact scan, it mounts `@micropasts/glb-model-viewer` with its spatial annotations and guided tour state intact.
3. **Compounding Improvements (Network Effects):** Whenever I fix an accessibility issue, add Draco/KTX2 compression support, or improve IIIF 4.0 parsing in one of the underlying viewer packages, `@micropasts/chrono-manifest`—and every other platform consuming those packages—inherits the upgrade via a routine `npm update`.

### Example Composition Pattern

```javascript
// Conceptual composition inside @micropasts/chrono-manifest
import { ChronoManifest } from "@micropasts/chrono-manifest";

const timeline = new ChronoManifest(document.getElementById("story-root"), {
  collectionUrl: "https://manifests.museologi.st/collections/nineveh-timeline.json",
  theme: "light",
  // Components are resolved cleanly via shared manifest & annotation contracts
  viewers: {
    iiif: () => import("@micropasts/iiif-viewer"),
    glb: () => import("@micropasts/glb-model-viewer"),
  },
  onSelectEntry: (entry) => {
    console.log(`Navigated to ${entry.navDate}: ${entry.label}`);
  },
});
```

<!-- TODO: Add screenshot of @micropasts/chrono-manifest combining timeline, IIIF, and 3D views -->

## Governance, Open Innovation, and Avoiding Vendor Lock-In

In the Cambridge Judge Business School frameworks, building the technical architecture is only half the battle; **governance and organisational design** determine whether an ecosystem survives. For the museum and heritage sector, three lessons stand out:

### 1. Openness Without Chaos
Publishing under permissive open-source licences (MIT / MPL-2.0), shipping TypeScript definitions, running automated accessibility and Playwright E2E tests, and minting DOIs via Figshare give institutions the confidence to adopt these tools in production and cite them in academic outputs.

### 2. Escaping Vendor Lock-In
Back in 2018, I wrote about [avoiding vendor lock-in at the Fitzwilliam Museum](/blog/avoiding-vendor-lock-in-at-the-fitzwilliam-museum/). Component ecosystems are the logical evolution of that principle. If a museum builds its digital presence out of decoupled, standards-based packages—whether `@micropasts/*`, Clover IIIF, Mirador, or OpenSeadragon—no single agency or software vendor holds the institution's collections hostage.

### 3. Shifting the Funding Mindset
The hardest part of digital transformation is rarely the JavaScript—it is overcoming **organisational inertia**. Heritage funding still heavily favours shiny, time-limited "project websites" that vanish when the grant ends. Adopting an ecosystem mindset means investing in small, interoperable, well-documented components that outlive any individual exhibition and compound in value every time another institution plugs them in.

## What Comes Next?

The `@micropasts` ecosystem is still evolving. Next steps include tightening the bidirectional handoff between IIIF Presentation 4.0 3D scenes and `@micropasts/glb-model-viewer`, expanding automated testing across host frameworks, and documenting more turnkey recipes for museums running Directus, Drupal, or static sites like Gatsby and Astro.

If you are working in a museum, archive, or university and want to test `@micropasts/iiif-viewer`, `@micropasts/glb-model-viewer`, or `@micropasts/chrono-manifest` against your own collections, the repositories are open on [GitHub](https://github.com/MicroPasts)—pull requests, bug reports, and weird edge-case manifests are always welcome.
