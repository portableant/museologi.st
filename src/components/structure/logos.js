import React from 'react';
import { useStaticQuery, graphql } from "gatsby";
import { Container, Col, Row } from "react-bootstrap";

const Logos = ({ logos }) => (
  <Container fluid className="partners-section">
    <Container>
      <div className="partners-heading">
        <div>
          <p className="section-eyebrow">Working across culture & technology</p>
          <h2 className="partners-title">Affiliations & collaborations</h2>
        </div>
        <p className="partners-intro">
          Research and delivery partnerships spanning museums, universities,
          heritage organisations and digital innovation.
        </p>
      </div>
      <Row className="partners-grid justify-content-center align-items-center g-4">
        {logos.nodes.map(({ name, logo }) => (
          <Col xl="auto" lg={3} md={4} sm={6} className="partner-logo" key={name}>
            <img
              src={logo.publicURL}
              alt={name}
              className={logo.extension === "png" ? "partner-logo-raster" : ""}
              loading="lazy"
            />
          </Col>
        ))}
      </Row>
    </Container>
  </Container>
);

const LogoComponent = () => {
  const data = useStaticQuery(graphql`
    query PartnerQuery {
      allPartnersJson {
        nodes {
          name
          logo {
            publicURL
            extension
          }
        }
      }
    }
  `);

  return <Logos logos={data.allPartnersJson} />;
};

export default LogoComponent;