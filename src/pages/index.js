import React from "react";
import HomeLayout from "../components/layouts/homeLayout";
import { Container } from "react-bootstrap";
import Seo from "../components/structure/SEO";
import BlogFrontPage from "../components/structure/blogFrontPage";
import Logos from "../components/structure/logos";
import LatestProjects from "../components/structure/projectsFrontPage";
import LatestPapers from "../components/structure/papersFrontPage";
import HeroTop from "../components/structure/bgImageHeader";
//import Video from "../components/elements/video";

const sections = [
    {
        title: "Latest Projects",
        eyebrow: "Making & researching",
        link: "/projects/",
        Component: LatestProjects,
    },
    {
        title: "Latest Papers",
        eyebrow: "Ideas in print",
        link: "/papers/",
        Component: LatestPapers,
    },
    {
        title: "Latest Blog Posts",
        eyebrow: "Notes from the field",
        link: "/blog/",
        Component: BlogFrontPage,
    },
];

const IndexPage = () => (
    <HomeLayout>
        <HeroTop />
        {sections.map(({ title, eyebrow, link, Component }, idx) => (
            <Container
                fluid
                className={`content-section py-5 ${idx % 2 ? "content-section-alt" : ""}`}
                key={title}
            >
                <Container>
                    <div className="section-heading">
                        <div>
                            <p className="section-eyebrow">{eyebrow}</p>
                            <h2>{title}</h2>
                        </div>
                        <a href={link} className="section-link">View all <span aria-hidden="true">↗</span></a>
                    </div>
                    <Component />
                </Container>
            </Container>
        ))}
        <Logos />

    </HomeLayout>
);

export default IndexPage;

export const Head = () => (
    <Seo title="Daniel Pett, Museologi.st" description="A website about Daniel Pett and his work" />
);