# Nixon Nasrat · Engineering portfolio

A responsive React portfolio for software and embedded systems internships in Brisbane. [Visit the portfolio](https://nixon-nasrat.onrender.com) · [ParcelFlow source](https://github.com/nixonnasrat/ParcelFlow)

## Local preview
Use Node 24. Run these commands from the project root.

```sh
npm ci
npm run build
python -m http.server 8000 --directory dist
```

Open http://localhost:8000. The site uses React, esbuild, Lucide icons and locally hosted fonts. No API keys are required. The email link opens the visitor's mail client.

## Editing
Update content in app.jsx, the interactive SVG in Board.jsx and responsive styling in site.css. Keep public/Nixon-Nasrat-Resume.pdf free of private details. Screenshots show fictional data from ParcelFlow's restricted recruiter view.

Render builds the main branch with npm ci && npm run build and publishes dist.
