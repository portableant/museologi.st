# Personal website

This is a personal website created using [GatsbyJS](https://www.gatsbyjs.com) (current) and React. I have a blog that is updated very sporadically,
and a portfolio on research and work projects.

It is a pretty simple system, powered off markdown files, pulling remote images occasionally and using a few plugins to render maps and 
iframed content.

I use:

* LeafletJS for maps
* Sketchfab embeds for 3d models
* Bootstrap 5 for styling
* Graphql for querying the markdown files

Text and image content is stored within the `content` folder, with each section having its own folder. 
Images are stored in the `content/images` folder, with each year having its own folder. Some video is rendered
directly, but most is embedded from YouTube.

## Development and deployment

The commands below have been tested with Node.js 20.20.2 and npm 10.8.2.

### :wrench: Development
Install the locked dependencies and start Gatsby:

```shell
npm ci
npm run develop
```

If installation fails while Sharp tries to compile against a broken system
libvips installation, retry with `SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm ci`.
This tells Sharp to use its bundled libvips instead. `npm ci` replaces the
existing `node_modules` directory.

### :hammer: Building

Mermaid rendering requires Playwright's Chromium headless shell. Install it
before building or opening pages containing Mermaid diagrams:

```shell
npx playwright install chromium --only-shell
npm run build
```

To test the build locally, run:

```shell
npm run serve
```

### :rocket: Deployment

To deploy to github pages, I use the following command:

```shell
npm run deploy
```
This aliases to `gh-pages -d public` and will deploy the site to the `gh-pages` branch of the repository.

### :mechanical_arm: Automation via actions

This site is automatically built and deployed using GitHub Actions. The workflow
is in `.github/workflows/deploy-on-commit.yml` and is triggered on push to the
`main` branch. Its setup should be reviewed: it currently assumes a `.husky`
directory exists, installs Playwright at `latest` rather than using the lockfile,
and does not pin a Node.js version.

## License

The code for this site is licensed under the MIT license, which you can find in the LICENSE file.
The content for this site is CC0 licensed, unless otherwise stated (some images will have stronger licenses, but I will 
try to make this clear in the post itself).
