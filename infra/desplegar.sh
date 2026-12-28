#!/usr/bin/env bash
# Compila la landing y la sube a S3 + invalida la caché de CloudFront.
# Uso (desde la raíz del repo, en Git Bash): bash infra/desplegar.sh
set -euo pipefail

raiz="$(cd "$(dirname "$0")/.." && pwd)"
cd "$raiz"

bucket="$(terraform -chdir=infra output -raw bucket)"
distribucion="$(terraform -chdir=infra output -raw distribucion_id)"

echo "→ Compilando…"
npm run build

echo "→ Subiendo archivos con hash (caché de 1 año)…"
aws s3 sync dist/ "s3://$bucket/" \
  --delete \
  --exclude "index.html" \
  --cache-control "public, max-age=31536000, immutable"

echo "→ Subiendo index.html (sin caché)…"
aws s3 cp dist/index.html "s3://$bucket/index.html" \
  --cache-control "no-cache" \
  --content-type "text/html; charset=utf-8"

echo "→ Invalidando caché de CloudFront…"
aws cloudfront create-invalidation \
  --distribution-id "$distribucion" \
  --paths "/index.html" "/" \
  --query "Invalidation.Id" --output text

echo "✓ Listo: $(terraform -chdir=infra output -raw url)"
