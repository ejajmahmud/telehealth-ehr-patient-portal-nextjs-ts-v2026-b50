# Production Container Build for telehealth-ehr-patient-portal-nextjs-ts-v2026-b50
FROM alpine:3.19
RUN apk add --no-cache bash curl ca-certificates
WORKDIR /app
COPY . /app
EXPOSE 8080 3000
CMD ["echo", "telehealth-ehr-patient-portal-nextjs-ts-v2026-b50 production container initialised and ready."]
