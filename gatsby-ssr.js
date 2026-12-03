import React from "react";

export const onRenderBody = (gatsbyUtils) => {
    const {
        pathname = "/",
        setHeadComponents,
        setHtmlAttributes,
    } = gatsbyUtils;

    const pageUrl = new URL(pathname, "https://museologi.st");

    setHtmlAttributes({ lang: "en" });
    setHeadComponents([
        <link
            rel="canonical"
            href={pageUrl.href}
            key={pageUrl.href}
        />,
    ]);
};