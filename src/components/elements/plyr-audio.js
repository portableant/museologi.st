import React from "react";
import PropTypes from "prop-types"
import {Container, Row, Col} from "react-bootstrap";

// Lazy
const Plyr = React.lazy(() =>
    import("plyr-react").then((mod) => ({
        default: mod.default || mod.Plyr || mod,
    }))
)

function PlyrAudio({audio = []}) {
    const isSSR = typeof window === "undefined"
    if (!Array.isArray(audio) || audio.length === 0) return null

    return (
        <section className="audio-section">
            <Container className="audio-section-inner">
                        <p className="section-eyebrow">Listen</p>
                        <h3 className="audio-section-title">Audio files</h3>
                        <p className="audio-section-intro">These recordings are shared under CC-BY.</p>
                        <Row className="g-4">
                            {audio.map((item) => (
                                <Col md={6} key={`${item.location}-${item.title}`}>
                                    {!isSSR && (
                                        <React.Suspense fallback={<div/>}>
                                            <Plyr source={
                                                {
                                                    type: 'audio',
                                                    title: item.title,
                                                    sources: [
                                                        {
                                                            src: item.location,
                                                            type: item.type
                                                        }
                                                    ]
                                                }}
                                                  options={{
                                                      hideControls: true,
                                                      controls: ['play', 'progress', 'current-time', 'volume', 'download', 'airplay'],
                                                      settings: true,
                                                  }}

                                            />
                                        </React.Suspense>
                                    )}
                                    <div className="audio-caption">
                                        <strong>{item.title}</strong>
                                        <span>{item.author}{item.project && ` · ${item.project}`}</span>
                                    </div>
                                </Col>
                            ))}
                        </Row>
            </Container>
        </section>)
}

PlyrAudio.propTypes = {
    audio: PropTypes.arrayOf(PropTypes.shape({
        location: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        author: PropTypes.string,
        project: PropTypes.string,
    }))
}

export default PlyrAudio