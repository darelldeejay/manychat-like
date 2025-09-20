#!/bin/sh
set -e
echo "Prisma migrate deploy..."
npx prisma migrate deploy
echo "Starting API..."
node dist/main.js
