# Hi, I’m Mickey

[My portfolio](https://micklesk.github.io/) · [GitHub](https://github.com/MickLesk) · [LinkedIn](https://www.linkedin.com/in/micklesk/)

I’m **MickLesk** on GitHub. I work at levelbuild AG in Germany as a DevOps Engineer and Lead Technical Consultant, helping teams decide how to run and maintain their infrastructure.

I spend a lot of my time on what happens *after* a service is up and running. Can I update it without losing my data? If the update fails, will the log tell me why?

## Behind a one-line install

I founded [community-scripts](https://github.com/community-scripts) and maintain the [Proxmox VE Helper-Scripts](https://github.com/community-scripts/ProxmoxVE) alongside the community, building on [tteck’s original work](https://github.com/tteck/Proxmox).

Take [Jellyfin](https://github.com/community-scripts/ProxmoxVE/blob/main/install/jellyfin-install.sh). My part of the installer runs inside the container. It sets up the package repository, installs Jellyfin and FFmpeg, and configures hardware acceleration. The shared [Core](https://github.com/community-scripts/core) libraries handle the host side, so I can use the same installer on [Incus](https://github.com/community-scripts/Incus).

I test new scripts with other contributors in [DevScripts](https://github.com/community-scripts/DevScripts). The released scripts are available at [community-scripts.org](https://community-scripts.org/).

## Two updates I worked on

**SoulSync** kept its video and audiobook databases in a directory that the updater replaced. Even the backups lived there. I [changed the updater](https://github.com/community-scripts/ProxmoxVE/pull/19465) to move the existing files to persistent storage and point SoulSync at their new location.

**The LXC updater** had a different problem. When an upgrade failed, cleanup messages pushed the actual APT error out of the last few lines of the log. To keep the error visible, I [changed the script to clean up only after a successful upgrade](https://github.com/community-scripts/ProxmoxVE/pull/19468).

## What I build for Home Assistant

**[Maintenance Dashboard](https://github.com/MickLesk/maintenance-dashboard)** helps me answer “When did I last change that filter, and which one did I buy?” I can schedule the next change by date or operating hours and keep the part number, cost and a photo with the job.

**[Pinboard Card](https://github.com/MickLesk/pinboard-card)** gives a dashboard tile a second side. I can put a kitchen photo on the front and a shared shopping list on the back. When I tick off an item, Home Assistant keeps the list in sync across devices. [Try the live demo](https://micklesk.github.io/pinboard-card/demo/).

## My portfolio

[![My profile, GitHub activity and community-scripts projects](preview.png)](https://micklesk.github.io/)
