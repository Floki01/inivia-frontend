# Zona DNS de inivia.cl. Sus 4 servidores de nombres (output "servidores_de_nombres")
# se configuran una sola vez en NIC Chile.
resource "aws_route53_zone" "principal" {
  name = var.dominio
}

# Registros ALIAS hacia CloudFront, IPv4 e IPv6, para el dominio y www.
locals {
  registros_web = {
    for par in setproduct([var.dominio, "www.${var.dominio}"], ["A", "AAAA"]) :
    "${par[0]}-${par[1]}" => { nombre = par[0], tipo = par[1] }
  }
}

resource "aws_route53_record" "web" {
  for_each = local.registros_web

  zone_id = aws_route53_zone.principal.zone_id
  name    = each.value.nombre
  type    = each.value.tipo

  alias {
    name                   = aws_cloudfront_distribution.landing.domain_name
    zone_id                = aws_cloudfront_distribution.landing.hosted_zone_id
    evaluate_target_health = false
  }
}
