data "aws_caller_identity" "actual" {}

# ---------------------------------------------------------------------------
# Bucket S3 privado con el build de Vite (dist/). Solo CloudFront puede leerlo.
# ---------------------------------------------------------------------------
resource "aws_s3_bucket" "sitio" {
  # El id de la cuenta evita choques: los nombres de bucket son globales.
  bucket = "inivia-landing-${var.ambiente}-${data.aws_caller_identity.actual.account_id}"
}

resource "aws_s3_bucket_public_access_block" "sitio" {
  bucket = aws_s3_bucket.sitio.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_ownership_controls" "sitio" {
  bucket = aws_s3_bucket.sitio.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "sitio" {
  bucket = aws_s3_bucket.sitio.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_versioning" "sitio" {
  bucket = aws_s3_bucket.sitio.id

  versioning_configuration {
    status = "Enabled"
  }
}

# Las versiones antiguas de cada despliegue se borran a los 30 días.
resource "aws_s3_bucket_lifecycle_configuration" "sitio" {
  bucket = aws_s3_bucket.sitio.id

  rule {
    id     = "limpiar-versiones-antiguas"
    status = "Enabled"

    filter {}

    noncurrent_version_expiration {
      noncurrent_days = 30
    }

    abort_incomplete_multipart_upload {
      days_after_initiation = 7
    }
  }
}

data "aws_iam_policy_document" "sitio" {
  statement {
    sid       = "LecturaDesdeCloudFront"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.sitio.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.landing.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "sitio" {
  bucket = aws_s3_bucket.sitio.id
  policy = data.aws_iam_policy_document.sitio.json

  depends_on = [aws_s3_bucket_public_access_block.sitio]
}

# ---------------------------------------------------------------------------
# CloudFront: CDN + HTTPS + redirección de www.inivia.cl a inivia.cl
# ---------------------------------------------------------------------------
resource "aws_cloudfront_origin_access_control" "sitio" {
  name                              = "inivia-landing-${var.ambiente}"
  description                       = "Acceso de CloudFront al bucket de la landing"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_function" "redirigir_www" {
  name    = "inivia-redirigir-www-${var.ambiente}"
  runtime = "cloudfront-js-2.0"
  comment = "Redirige www.${var.dominio} a ${var.dominio}"
  publish = true
  code    = templatefile("${path.module}/funciones/redirigir-www.js", { dominio = var.dominio })
}

# Políticas administradas por AWS.
data "aws_cloudfront_cache_policy" "optimizada" {
  name = "Managed-CachingOptimized"
}

data "aws_cloudfront_response_headers_policy" "seguridad" {
  name = "Managed-SecurityHeadersPolicy"
}

resource "aws_cloudfront_distribution" "landing" {
  enabled             = true
  is_ipv6_enabled     = true
  http_version        = "http2and3"
  comment             = "Landing ${var.dominio}"
  aliases             = [var.dominio, "www.${var.dominio}"]
  default_root_object = "index.html"
  price_class         = var.price_class

  origin {
    origin_id                = "s3-sitio"
    domain_name              = aws_s3_bucket.sitio.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.sitio.id
  }

  default_cache_behavior {
    target_origin_id           = "s3-sitio"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    cache_policy_id            = data.aws_cloudfront_cache_policy.optimizada.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.seguridad.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.redirigir_www.arn
    }
  }

  # Con OAC, S3 responde 403 a rutas que no existen: se sirve la landing.
  custom_error_response {
    error_code            = 403
    response_code         = 200
    response_page_path    = "/index.html"
    error_caching_min_ttl = 60
  }

  custom_error_response {
    error_code            = 404
    response_code         = 200
    response_page_path    = "/index.html"
    error_caching_min_ttl = 60
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.landing.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }
}
