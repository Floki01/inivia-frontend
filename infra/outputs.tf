output "servidores_de_nombres" {
  description = "Poner estos 4 servidores en NIC Chile (nic.cl → Mis dominios → inivia.cl → Servidores DNS)."
  value       = aws_route53_zone.principal.name_servers
}

output "url" {
  description = "URL pública de la landing."
  value       = "https://${var.dominio}"
}

output "bucket" {
  description = "Bucket S3 donde se sube el contenido de dist/."
  value       = aws_s3_bucket.sitio.bucket
}

output "distribucion_id" {
  description = "Id de la distribución de CloudFront (para invalidar caché)."
  value       = aws_cloudfront_distribution.landing.id
}

output "dominio_cloudfront" {
  description = "Dominio *.cloudfront.net, útil para probar antes de que propague el DNS."
  value       = aws_cloudfront_distribution.landing.domain_name
}
