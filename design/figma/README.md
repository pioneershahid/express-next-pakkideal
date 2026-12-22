# PakkiDeal Figma design kit

## Import the design screens

1. Download and extract the ZIP.
2. Open Figma Design and create a new design file.
3. Drag the SVG files onto the canvas. Each SVG is a separate artboard.
4. Select the imported group and convert it to a frame. Rename each frame using the filename.
5. The vector shapes, text and photos are separate layers within each SVG. Text import behavior depends on Figma and the installed fonts. Install DM Sans for the intended typography.
6. Use the design-system artboard to create Figma colour variables, text styles and reusable components. Set Auto Layout on the corresponding groups and link the prototype flows.

The kit includes seven desktop screens, three mobile screens and one design-system artboard. It uses the project palette, existing marketplace photo assets and representative sample content. SVGs are static design assets; Figma components, Auto Layout, prototype interactions and live data need to be configured in Figma.

## Clone the repository using Figma Make or a code layer

Repository: https://github.com/pioneershahid/express-next-pakkideal

In Figma Make, choose Clone repository, connect GitHub, authorize the project and select the repository and desired branch. In Figma Design, a code layer can also use GitHub or local code.

The project has two Node applications: frontend (Next.js, port 4306) and backend (Express, port 3000). A remote preview may need mock API responses or an accessible backend because the Floci instance runs on a private LAN. Keep local environment files and credentials outside the design file. Changes in the working directory need to be committed and pushed to GitHub before a remote clone sees them.

Suggested Figma Make prompt:

> Use the frontend folder as the Next.js app. Preserve the existing PakkiDeal green palette, DM Sans typography, current component structure and routes. Use the supplied artboards as the visual reference. Improve responsive layouts, component consistency, accessibility and empty/loading/error states. Preserve existing authentication and API contracts. Chat must only allow new messages for accepted or completed offers. Use mock data for previews if the private Floci backend is unavailable. Work on a separate branch.

Official Figma instructions:
https://help.figma.com/hc/en-us/articles/44220165255063-Use-Git-with-Figma-Make-and-code-layers
https://help.figma.com/hc/en-us/articles/44193259600535-Code-layers-in-Figma-Design
