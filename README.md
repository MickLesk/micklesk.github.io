# Mickey Leskowitz · MickLesk

[Portfolio](https://micklesk.github.io/) · [GitHub](https://github.com/MickLesk) · [LinkedIn](https://www.linkedin.com/in/micklesk/) · [community-scripts](https://community-scripts.org/)

I maintain the [Proxmox VE Helper-Scripts](https://github.com/community-scripts/ProxmoxVE) and founded [community-scripts](https://github.com/community-scripts). This site brings together my work on virtualization, self-hosting and Home Assistant.

[![Desktop preview of the portfolio with selected repositories and GitHub activity](preview.png)](https://micklesk.github.io/)

## Run locally

Open **index.html** in a browser. The site uses plain HTML, CSS and JavaScript. The font, images and GitHub statistics are served locally. Language and theme preferences stay in the browser.

## Data and deployment

The [Portfolio workflow](../../actions/workflows/portfolio.yml) runs on pushes to main, daily at 04:17 UTC and on manual dispatch. It reads the six project links from the page and queries the GitHub GraphQL API for stars, forks and contribution counts. The calendar shows up to 53 weeks. Each bar represents one calendar week, including the current partial week.

The workflow validates the response before updating the snapshot in **activity.js** and **index.html**. Only changed snapshots are committed. A failed refresh leaves the previous deployment online. GitHub Pages receives only the site files.

To refresh from a local checkout, use Node.js and the authenticated GitHub CLI.

```sh
node scripts/refresh.mjs
```

Local results reflect the permissions of the signed-in account. Use the workflow for public updates.

## Credits

[DM Sans](OFL.txt) is distributed under the SIL Open Font License.
