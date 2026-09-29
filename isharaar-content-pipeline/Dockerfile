# Transcode worker / pipeline CLI image.
#
# Licensing note: the spec's encode recipe uses libx264, which is GPL-only, so no LGPL FFmpeg
# build can run it. Running a GPL ffmpeg inside our own servers is not distribution; publishing
# this image would be, and would need GPL source offers. Legal to confirm (see README).
FROM node:22.19-trixie-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
COPY db ./db

USER node
ENV NODE_ENV=production ISHARAAR_ENV=staging
# Node 22.18+ runs the TypeScript sources directly (type stripping); there is no build step.
ENTRYPOINT ["node", "src/cli/main.ts"]
CMD ["worker:transcode"]
