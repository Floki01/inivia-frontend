variable "dominio" {
  description = "Dominio principal de la landing. www.<dominio> redirige a él."
  type        = string
  default     = "inivia.cl"
}

variable "region" {
  description = "Región de AWS para el bucket S3 (el contenido se sirve desde CloudFront)."
  type        = string
  default     = "sa-east-1"
}

variable "ambiente" {
  description = "Nombre del ambiente, se usa en etiquetas y nombres."
  type        = string
  default     = "produccion"
}

variable "price_class" {
  description = "Clase de precio de CloudFront. PriceClass_All incluye los puntos de presencia de Sudamérica (Santiago)."
  type        = string
  default     = "PriceClass_All"
}
