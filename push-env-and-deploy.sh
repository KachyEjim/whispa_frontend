#!/bin/bash
# Push all environment variables from .env to Vercel production and deploy

ENV_FILE=".env"

if [ ! -f "$ENV_FILE" ]; then
  echo "Error: $ENV_FILE not found."
  exit 1
fi

while IFS= read -r line; do
  # Skip comments and empty lines
  if [[ "$line" =~ ^#.*$ ]] || [[ -z "$line" ]]; then
    continue
  fi
  NAME=$(echo $line | cut -d= -f1)
  VALUE=$(echo $line | cut -d= -f2-)
  vercel env add $NAME "$VALUE" production < /dev/null
done < "$ENV_FILE"

vercel --prod
