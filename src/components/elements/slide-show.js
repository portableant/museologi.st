import React from "react";
import PropTypes from "prop-types";
import { Carousel } from "react-bootstrap";
import { GatsbyImage } from "gatsby-plugin-image";

const SlideShow = ({ images = [] }) => (
    <div className="images-carousel">
        {images.length > 0 && (
            <Carousel
                interval={null}
                indicators={images.length > 1}
                controls={images.length > 1}
                aria-label="Project images"
            >
                {images.map((item, i) => (
                    <Carousel.Item className="images-carousel-item" key={item.caption || i}>
                        <GatsbyImage
                            className="images-carousel-image"
                            image={item.image.childImageSharp.gatsbyImageData}
                            alt={item.caption || "Slide image"}
                            objectFit="contain"
                            objectPosition="center"
                        />
                        {item.caption && (
                            <Carousel.Caption>
                                <p>{item.caption}</p>
                            </Carousel.Caption>
                        )}
                    </Carousel.Item>
                ))}
            </Carousel>
        )}
    </div>
);

SlideShow.propTypes = {
    images: PropTypes.arrayOf(
        PropTypes.shape({
            image: PropTypes.object.isRequired,
            caption: PropTypes.string,
        })
    ),
};

export default SlideShow;