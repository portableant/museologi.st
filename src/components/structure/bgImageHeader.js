import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled from "styled-components"
import { GatsbyImage } from "gatsby-plugin-image"
import { Badge, Button, Col, Container, Row, Stack } from "react-bootstrap"

const StyledContainer = styled(Container)`
  position: relative;
  min-height: 78vh;
  display: flex;
  align-items: center;
  overflow: hidden;
`

const BackgroundImage = styled(GatsbyImage)`
  position: absolute !important;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  
  & > div {
    position: static !important;
  }
`

const ContentOverlay = styled(Col)`
  position: relative;
  z-index: 1;
  text-align: left;
`

const MainHeading = styled.h1`
  font-size: clamp(3.25rem, 8vw, 7.25rem);
  font-weight: 800;
  color: white;
  letter-spacing: -0.06em;
  line-height: 0.9;
  margin-bottom: 1.5rem;
`

const SubHeading = styled.h2`
  max-width: 12ch;
  font-size: clamp(1.35rem, 3vw, 2.25rem);
  font-weight: 500;
  color: white;
  line-height: 1.25;
`

export default function HeroTop() {
    const { file } = useStaticQuery(graphql`
        query BackgroundImageHeaderQuery {
            file(relativePath: { eq: "DSC00019.JPG" }) {
                childImageSharp {
                    gatsbyImageData(
                        layout: FULL_WIDTH
                        quality: 90
                        backgroundColor: "black"
                        jpgOptions: { quality: 95 }
                        transformOptions: {
                            fit: COVER
                            cropFocus: CENTER
                            duotone: {
                                highlight: "#77a6a0"
                                shadow: "#000000"
                                opacity: 90
                            }
                        }
                    )
                }
            }
        }
    `)

    return (
        <StyledContainer fluid className="hero-home">
            <BackgroundImage
                image={file.childImageSharp.gatsbyImageData}
                alt="An image of Kyoto"
                loading="eager"
            />
            <Row className="w-100 g-0 hero-inner">
                <ContentOverlay lg={8} className="px-4 px-lg-0">
                    <Badge className="hero-eyebrow mb-4">Museums · Archaeology · Digital heritage</Badge>
                    <MainHeading>Museologi.st</MainHeading>
                    <SubHeading>Researching the past. Building tools for its future.</SubHeading>
                    <Stack direction="horizontal" gap={3} className="mt-4 flex-wrap">
                        <Button as="a" href="/projects/" className="hero-cta">
                            Explore projects
                        </Button>
                        <Button as="a" href="/blog/" variant="outline-light" className="hero-cta-secondary">
                            Read the blog
                        </Button>
                    </Stack>
                </ContentOverlay>
            </Row>
        </StyledContainer>
    )
}