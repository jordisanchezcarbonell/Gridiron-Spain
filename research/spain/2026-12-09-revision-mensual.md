---
date: 2026-12-09
type: monthly-check
scope: europe, national-teams, clubs
status: pending-editor
---

# Revisión mensual de Europa, selecciones y clubes — 9 de diciembre de 2026

Hallazgos de la revisión mensual que NO se han pasado a `src/data` porque piden una decisión
del editor. Lo que sí se publicó (descripciones de AFLE y EFA en `src/data/rankings/europe.ts`)
no se repite aquí.

## Jugadores españoles fuera

- **Miguel Kabankaya (OT, 24 años)** ficha por Warsaw Eagles para la AFLE 2027. La liga lo llama
  «Spanish offensive tackle» y dice que en 2026 jugó en Prague Lions (EFA). — CONFIRMED (liga oficial).
  Fuente: https://aflepro.com/news/warsaw-eagles-sign-spanish-offensive-tackle-miguel-kabankaya (18-11-2026).
  Es la segunda fuente de nacionalidad que esperaba la fila 26 de
  `research/players/censo-espanoles-fuera-2026-11.md`. Si se añade, el censo pasa de 32 a 33 y deja de
  ser cierto que Botella sea el único español confirmado en la EFA. **Decisión del editor**: tocar el
  censo cambia cifras del artículo y del carrusel.
- La FEFA (28-10-2026) lista a **Álvaro Molano y Adrián Bermúdez** como jugadores de Las Rozas Black
  Demons. El censo tiene a Molano en Mödling Rangers en 2026 y `src/data/players/spain.ts` a Bermúdez
  como «NFL Academy · Selección U19». — CONFIRMED (federación) para el club actual.
  Fuente: https://www.fefa.es/la-seleccion-masculina-de-flag-ya-prepara-el-euro-2027/
- Cambios de contexto para 2027 de jugadores del censo: Panthers Wrocław deja la AFLE (Pérez,
  Hernández, Flores-Calderón, Lliteras), Berlin Thunder cambia de nombre (de Diego, Vera) y Guelfi
  Firenze sustituye a Firenze Red Lions (Yago Sánchez, Marcos Sánchez, Nacho Diz). Ningún fichaje
  de 2027 anunciado para ellos. Fuentes: notas de la AFLE del 4, 19 y 25 de noviembre de 2026.

## Selecciones

- **Europeo de flag en verano de 2027**, absoluto masculino y femenino, sin sede ni fechas. La FEFA
  dice que los campeones tendrán plaza en Los Ángeles 2028; la IFAF dice que dos selecciones por
  continente y género pasan a un clasificatorio olímpico en 2028. **Las dos fuentes no coinciden**:
  si se publica, citar las dos. — CONFIRMED (cada una en lo suyo).
  Fuentes: https://www.fefa.es/las-selecciones-de-flag-football-ya-preparan-el-europeo27/ (3-12-2026) ·
  https://www.americanfootball.sport/2026/12/01/new-ifaf-flag-football-world-rankings-released-ahead-of-a-crucial-year-of-continental-competition/
- Cuerpo técnico de la selección masculina de flag: coordinadora defensiva Alícia de Mesa y
  asistente y preparador físico Gonzalo García. Sub-15 mixta: Víctor Armas; sub-17 femenina: Roger
  Montolio; sub-17 masculina: Willem Jore-Sastre. — CONFIRMED (FEFA, 28-10 y 3-12-2026).
- La FEFA niega haber intervenido en un supuesto partido de la «selección femenina de tackle» contra
  un equipo mexicano del 11 al 15 de noviembre de 2026 y ha abierto una investigación. No debe
  figurar como partido de la selección. — CONFIRMED.
  Fuente: https://www.fefa.es/comunicado-institucional-comunidad-mexicana/ (25-11-2026).
- Ningún partido pendiente en `upcoming`; sin fechas nuevas de tackle.

## Clubes 2026-27

- **Lliçà de Vall Panthers** juega la LNFA 2 2026-27 (grupo Cataluña) y no tiene ficha en
  `src/data/teams/`. — CONFIRMED. Fuente: https://www.fefa.es/lnfa-2-2026-2027/
- **Santiago Black Ravens** jugó la semifinal de la Copa de España (6-42 ante Voltors) y no tiene
  ficha. Su liga de 2026-27 no aparece en las páginas de la FEFA. — club CONFIRMED, liga UNKNOWN.
- La página de la LNFA 2 2026-27 lista 16 equipos en tres grupos (Cataluña, Madrid, Norte). Quince
  clubes que el repositorio tiene en LNFA 2 2025-26 no aparecen (Valencia Giants, Alicante Sharks,
  Murcia Cobras, Jerez Jaguars, Sevilla Linces, etc.). La FEFA no lo explica: **UNKNOWN, no publicar
  como bajas**.
- LNFA Femenina 2026-27: cinco equipos (Barberà Rookies, L'Hospitalet Pioners, Osas Rivas, Valencia
  Firebats, Zaragoza Hurricanes). Barcelona Búfals Femenino no figura. — CONFIRMED.
  Fuente: https://www.fefa.es/lnfa-femenina-2026-2027/

## Rumores descartados

- Franquicia de la AFLE en Mónaco para 2027: solo en Wikipedia, no en la web de la liga. — RUMOR.
- La FEFA ha convocado asamblea general para el 12 de diciembre de 2026 (orden del día con «Calendario
  deportivo 2027»): revisar después. Fuente: https://www.fefa.es/download/58182/
