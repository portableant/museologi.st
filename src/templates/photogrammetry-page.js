import { graphql, withPrefix } from "gatsby";
import * as React from "react";
import Layout from "../components/layouts/layout";
import { Container, Col } from "react-bootstrap";
import HeaderImage from "../components/elements/headerImage";
import Map from "../components/elements/map";
import FairData from "../components/elements/fair-data";
import Tags from '../components/elements/tag';
import Seo from "../components/structure/SEO";
import HeaderWithBreadcrumbs from "../components/structure/headerWithBreadcrumbs";
import GLBSection from "../components/structure/GLBSection";

const PhotogrammetryPageTemplate = React.memo(({ data: { markdownRemark }, pageContext }) => {
    const { frontmatter, glbUrls, html } = markdownRemark;
    const isSSR = typeof window === "undefined";
    const breadcrumb = pageContext?.breadcrumb;

    // Memoize the FairData props to prevent unnecessary re-renders
    const fairDataProps = React.useMemo(() => ({
        zenodo_doi: frontmatter.zenodo_doi,
        github_repo: frontmatter.github_repo,
        project_website: frontmatter.project_website,
        deposited_archive: frontmatter.deposited_archive
    }), [
        frontmatter.zenodo_doi,
        frontmatter.github_repo,
        frontmatter.project_website,
        frontmatter.deposited_archive
    ]);

    return (
        <Layout>
            <HeaderImage backgroundImage={frontmatter.background} />
            <HeaderWithBreadcrumbs
                    breadcrumbs={breadcrumb?.crumbs || []}
                    title={frontmatter.title}
                    date={frontmatter.date}
                    narrow
                />
            <Container>
                <Col xs={12}>
                    <div
                        className="post-body bg-white text-black p-4"
                        dangerouslySetInnerHTML={{ __html: html }}
                    />
                </Col>
            </Container>

            {frontmatter.glb && frontmatter.glb.length > 0 && (
                <GLBSection models={frontmatter.glb
                    .map((model, idx) => ({
                        model,
                        resolvedUrl: glbUrls?.[idx]
                    }))
                    .filter(({ model }) => model && model.file)
                    .map(({ model, resolvedUrl }) => {
                        const fileUrl = resolvedUrl || model.file;
                        return {
                            url: fileUrl.startsWith("/") && !fileUrl.startsWith("//")
                                ? withPrefix(fileUrl)
                                : fileUrl,
                            title: model.title || frontmatter.title,
                            height: model.height
                        };
                    })} />
            )}

            <Container fluid className="project-details-section">
                <Container className="project-details-inner">
                    <FairData {...fairDataProps} />
                </Container>
            </Container>

            <Tags tags={frontmatter.tags} />

            {!isSSR && frontmatter.geo_lat && (
                <Map
                    geo_lat={frontmatter.geo_lat}
                    geo_lon={frontmatter.geo_lon}
                />
            )}
        </Layout>
    );
});

// Add display name for debugging
PhotogrammetryPageTemplate.displayName = 'PhotogrammetryPageTemplate';

export default PhotogrammetryPageTemplate;
// GraphQL fragments and queries - imported automatically by Gatsby from src/fragments/commonFragments.js
export const pageQuery = graphql`
    query ($id: String!) {
        markdownRemark(id: { eq: $id }) {
            ...MarkdownContent
            frontmatter {
                glb {
                    file
                    title
                    height
                }
            }
            glbUrls
        }
    }
`;

export function Head({ data: { markdownRemark } }) {
    const { frontmatter } = markdownRemark;
    return (
        <Seo
            title={frontmatter.title}
            featured={frontmatter.featuredImg}
            description={frontmatter.description}
        />
    );
}
