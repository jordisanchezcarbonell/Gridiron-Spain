# Distribución de Primer Down

En el Mac del proyecto, con Node 24, FFmpeg, Python 3.11 o posterior y acceso al llavero de Zernio. Instalar dependencias con `npm ci`. Las salidas privadas viven en `out/social` y no se versionan. Mantener el mismo directorio entre ejecuciones.

- `npm run social:report` lee la cola y compara dos semanas completas por fecha de publicación en Madrid. Las métricas son acumuladas. Conservar el informe anterior si falla la lectura. Una cifra ausente no equivale a cero.
- `npm run social:prepare` crea el lote de hoy. Admite fecha ISO y, opcionalmente, slug de un artículo publicado. Ejemplo de preparación adicional, `npm run social:prepare -- 2026-12-26 equipos-nfl`. El material adicional queda como borrador. Una carpeta existente se conserva.
- El lunes toca crónica reciente, el martes club, el miércoles historia, el jueves agenda, el viernes emisiones gratuitas, el sábado reto y el domingo protagonistas. Si no hay una pieza válida, dejar el hueco. Los artículos nuevos pueden prepararse además del formato diario.
- Revisar fuentes originales, vigencia, mención oficial del club, enlaces, lectura de todas las tarjetas, vídeo y coincidencias con la cola. Dos editores o dominios no garantizan independencia de fuentes para un marcador. Exigir dos fuentes independientes. Omitir los directos ya empezados a la hora del envío. No reenviar material repetido aunque cambie el titular.
- `python3 -I automation/social/report.py --schedule AAAA-MM-DD` programa el lote diario para TikTok y YouTube a las 20:30 de Madrid. Solo usar tras la revisión. No tocar otras cuentas. Las descripciones comparten campaña vertical. Los borradores por red tienen sus propios UTM. No enviar mensajes, solicitudes ni comentarios automáticos.
- Si queda una reserva, la siguiente ejecución solo comprueba el envío pendiente. No eliminar la reserva ni repetir la subida ante dudas. Verificar los dos destinos, el día y la hora en Zernio. El registro local no acredita que el vídeo ya se haya publicado.
- Validar con `python3 -I automation/social/test_report.py` y `npm run verify`. La tarea de GitHub que genera un MP4 semanal sigue sin enviar nada.

## GitHub Actions

Los dos flujos se ejecutan en main en Europe/Madrid. Los secretos van en Settings → Secrets and variables → Actions. No se almacenan en Git. Antes del cambio de responsable se prueba el modo manual sin publicar.

- **Redes y audiencia** necesita el secreto ZERNIO_API_KEY. El modo manual check lee la cola y prueba el render. El modo report genera las métricas y revisa canonical, robots y alternates. Al poner PD_SOCIAL_LIVE en true se habilitan el calendario diario de las 18:15 y el informe de los martes a las 11:13. En modo publish se mantiene el control de ocupación y se reserva el día mediante un artefacto sin datos privados. No se reintentan envíos dudosos. El historial de Zernio sirve de registro entre ejecuciones.
- **Edición en la nube** usa el secreto OPENAI_API_KEY y consume API de pago. Probar primero con workflow_dispatch sin publish. Solo habilitar PD_EDITORIAL_LIVE después de validar la ejecución y pausar las tareas editoriales locales equivalentes. El lunes y el jueves se inicia a las 14:07, el viernes a las 17:07 y el fin de semana a las 21:37. La propuesta solo puede contener datos declarativos de src/data. Se vuelve a validar en un ejecutor sin claves. Si cambia main, no se publica sobre otra base. Se avisa a IndexNow únicamente si se detectan cambios en el sitemap de producción. Las propuestas editoriales y registros de ejecución son públicos.
- Para detener un flujo programado poner su variable en false. Las entradas que ya estén en la cola de Zernio permanecen intactas. Si GitHub desactiva los cron por inactividad, reactivarlos en Actions. Las ejecuciones pueden retrasarse.
- Los artefactos sociales se conservan 30 días. Descargar y extraer el ZIP de Actions. Para consultar el informe sin extraer todo el lote se usa el siguiente comando desde la carpeta que contiene primerdown.cms. La clave privada local se debe conservar en un respaldo seguro. Su pérdida impide recuperar los archivos anteriores. La nube solo necesita el certificado público.

```sh
openssl cms -decrypt -binary -inform DER -in primerdown.cms \
  -inkey "$HOME/.config/primerdown/informes.key" | tar -xzO ./informe.md
```
