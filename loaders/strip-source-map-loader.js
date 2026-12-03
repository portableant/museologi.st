module.exports = function stripSourceMapLoader(source) {
    return source.replace(/\/\*# sourceMappingURL=.*?\*\//g, "");
};
