FROM node:20-alpine
WORKDIR /app
# The app needs only the Node runtime, not npm. Removing npm drops its bundled
# dependencies (cross-spawn, glob, minimatch, tar) that carry known CVEs.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx \
 && rm -rf /opt/yarn* /usr/local/bin/yarn /usr/local/bin/yarnpkg
COPY package.json server.js ./
ENV PORT=3000
EXPOSE 3000
USER node
CMD ["node", "server.js"]
