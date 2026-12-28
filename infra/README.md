# Infraestructura de la landing (Terraform + AWS)

Despliega la landing en **https://inivia.cl** (y redirige `www.inivia.cl` → `inivia.cl`).

```
NIC Chile ──NS──▶ Route 53 (inivia.cl) ──ALIAS──▶ CloudFront (HTTPS, CDN) ──OAC──▶ S3 privado (dist/)
                                                      ▲
                                        Certificado ACM (us-east-1)
```

| Archivo | Qué crea |
| --- | --- |
| `dns.tf` | Zona de Route 53 y registros A/AAAA para `inivia.cl` y `www` |
| `certificado.tf` | Certificado HTTPS de ACM validado por DNS |
| `sitio.tf` | Bucket S3 privado, CloudFront, redirección de `www` y cabeceras de seguridad |
| `funciones/redirigir-www.js` | CloudFront Function de la redirección |
| `desplegar.sh` | Compila con Vite y sube `dist/` |

Costo aproximado: USD 0,50/mes por la zona de Route 53, más el tráfico de CloudFront y S3 (centavos para una landing). El certificado es gratis.

## Requisitos

- Terraform ≥ 1.6 y AWS CLI con credenciales (`aws sts get-caller-identity` debe funcionar).
- Acceso al panel de NIC Chile para el dominio `inivia.cl`.

## Primer despliegue (una sola vez)

El certificado HTTPS solo se emite cuando el dominio ya apunta a Route 53, por eso va en dos pasos:

```bash
cd infra
terraform init

# 1. Crear solo la zona DNS y ver sus servidores de nombres
terraform apply -target=aws_route53_zone.principal
terraform output servidores_de_nombres
```

2. En **nic.cl → Mis dominios → inivia.cl → Servidores DNS**, reemplaza los servidores actuales por los 4 que entregó el output (sin el punto final). La propagación suele tardar de minutos a unas horas.

   Puedes comprobarlo con: `nslookup -type=NS inivia.cl 8.8.8.8`

3. Crear todo lo demás:

```bash
terraform apply
```

El paso `aws_acm_certificate_validation` espera hasta que el certificado se emite (máximo 2 horas). CloudFront tarda unos minutos más en desplegarse.

> ⚠️ Si `inivia.cl` ya tiene correo u otros registros DNS en el proveedor actual, cópialos a Route 53 **antes** del paso 2, o dejarán de funcionar.

## Publicar cambios de la landing

Desde la raíz del repo, en Git Bash:

```bash
bash infra/desplegar.sh
```

Compila, sube los archivos con hash con caché de 1 año, sube `index.html` sin caché e invalida la caché de CloudFront.

## Estado de Terraform

El estado (`terraform.tfstate`) queda local en `infra/` y está en `.gitignore`. Si más personas van a aplicar cambios, conviene moverlo a un backend remoto (S3 con bloqueo).
