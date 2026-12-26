# Distribución de Primer Down

En el Mac del proyecto, con Node 24, FFmpeg, Python 3.11 o posterior y acceso al llavero de Zernio. Instalar dependencias con `npm ci`. Las salidas privadas viven en `out/social` y no se versionan. Mantener el mismo directorio entre ejecuciones.

- `npm run social:report` lee la cola y compara dos semanas completas por fecha de publicación en Madrid. Las métricas son acumuladas. Conservar el informe anterior si falla la lectura. Una cifra ausente no equivale a cero.
- `npm run social:prepare` crea el lote de hoy. Admite fecha ISO y, opcionalmente, slug de un artículo publicado. Ejemplo de preparación adicional, `npm run social:prepare -- 2026-12-26 equipos-nfl`. El material adicional queda como borrador. Una carpeta existente se conserva.
- El lunes toca crónica reciente, el martes club, el miércoles historia, el jueves agenda, el viernes emisiones gratuitas, el sábado reto y el domingo protagonistas. Si no hay una pieza válida, dejar el hueco. Los artículos nuevos pueden prepararse además del formato diario.
- Revisar fuentes originales, vigencia, mención oficial del club, enlaces, lectura de todas las tarjetas, vídeo y coincidencias con la cola. Dos editores o dominios no garantizan independencia de fuentes para un marcador. Exigir dos fuentes independientes. Omitir los directos ya empezados a la hora del envío. No reenviar material repetido aunque cambie el titular.
- `python3 -I automation/social/report.py --schedule AAAA-MM-DD` programa el lote diario para TikTok y YouTube a las 20:30 de Madrid. Solo usar tras la revisión. No tocar otras cuentas. Las descripciones comparten campaña vertical. Los borradores por red tienen sus propios UTM. No enviar mensajes, solicitudes ni comentarios automáticos.
- Si queda una reserva, la siguiente ejecución solo comprueba el envío pendiente. No eliminar la reserva ni repetir la subida ante dudas. Verificar los dos destinos, el día y la hora en Zernio. El registro local no acredita que el vídeo ya se haya publicado.
- Validar con `python3 -I automation/social/test_report.py` y `npm run verify`. La tarea de GitHub que genera un MP4 semanal sigue sin enviar nada.
