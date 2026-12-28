# Certificado HTTPS para inivia.cl y www.inivia.cl, validado por DNS.
resource "aws_acm_certificate" "landing" {
  provider = aws.us_east_1

  domain_name               = var.dominio
  subject_alternative_names = ["www.${var.dominio}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "validacion_certificado" {
  for_each = {
    for opcion in aws_acm_certificate.landing.domain_validation_options :
    opcion.domain_name => {
      nombre = opcion.resource_record_name
      tipo   = opcion.resource_record_type
      valor  = opcion.resource_record_value
    }
  }

  zone_id         = aws_route53_zone.principal.zone_id
  name            = each.value.nombre
  type            = each.value.tipo
  records         = [each.value.valor]
  ttl             = 300
  allow_overwrite = true
}

# Espera a que ACM emita el certificado. Solo termina cuando NIC Chile ya
# apunta a los servidores de nombres de Route 53 (ver infra/README.md).
resource "aws_acm_certificate_validation" "landing" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.landing.arn
  validation_record_fqdns = [for registro in aws_route53_record.validacion_certificado : registro.fqdn]

  timeouts {
    create = "2h"
  }
}
