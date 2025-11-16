FROM node:20-alpine

ENV CI=true

RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

COPY . /usr/src/app/

ENV HOST=0.0.0.0
ENV PORT=1337
ENV APP_KEYS=i4itWm5SMUwhVcyWhHN/tQ==,M1vQhdLN+y26QZopUOa5CQ==,LcfkMghYMYeO7kuH+85lOw==,AUXfG60WkMWw+HGee3PWAg==
ENV TRANSFER_TOKEN_SALT=8tdRW073tAxqXjNfEng/Xw==
ENV JWT_SECRET=+P4HWmY/Z8KBxCZ02XjXhA==
ENV DATABASE_CLIENT=postgres
ENV DATABASE_HOST=postgres-service.default.svc.cluster.local
ENV DATABASE_PORT=5432
ENV DATABASE_NAME=strapi
ENV DATABASE_USERNAME=admin
ENV DATABASE_PASSWORD=admin
ENV DATABASE_SSL=false
ENV API_TOKEN_SALT=r9t0CLfogCklGI2R7GM8kQ==
ENV ADMIN_JWT_SECRET=J0B1hF6c7HSSLoCjEZjRsA==
ENV ENCRYPTION_KEY=Rtr5XCgdcdVqIm+/pqtUeQ==


RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile --dangerously-allow-all-builds
RUN pnpm run build

EXPOSE 1337

CMD [ "pnpm", "run", "start" ]
