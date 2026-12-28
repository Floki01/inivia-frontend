// CloudFront Function (viewer-request). Plantilla de Terraform: ${dominio}
// Redirige www.${dominio} a ${dominio} con 301, conservando ruta y parámetros.
function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value : '';

  if (host !== 'www.${dominio}') {
    return request;
  }

  var partes = [];
  var qs = request.querystring;
  for (var clave in qs) {
    var param = qs[clave];
    if (param.multiValue) {
      for (var i = 0; i < param.multiValue.length; i++) {
        partes.push(clave + '=' + param.multiValue[i].value);
      }
    } else {
      partes.push(param.value === '' ? clave : clave + '=' + param.value);
    }
  }
  var consulta = partes.length ? '?' + partes.join('&') : '';

  return {
    statusCode: 301,
    statusDescription: 'Moved Permanently',
    headers: {
      location: { value: 'https://${dominio}' + request.uri + consulta },
    },
  };
}
