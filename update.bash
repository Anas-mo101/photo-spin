#!/bin/bash
echo "Updating SPIN, please wait."


git pull
docker compose down
docker compose up -d --build

echo "Update finished. Enjoy!"