#!/bin/bash
echo "Updating SPIN, please wait."

cd ~
cd tanyaje-spin
git pull
cd backend
npm install
rm -rf dist
npm run build
npx prisma migrate dev
cd ../frontend
npm install
rm -rf build
npm run build

echo "Update finished. Enjoy!"