# Tablón Palmeras · UGT
Portal PWA para la plantilla y PWA independiente en `elecciones/` (manifest y service worker con alcance propio). Sin backend, sin registro personal y sin recogida de datos de voto.

## Publicación
GitHub Pages: main / raíz. El portal conserva enlaces a nomina, convenio, palmeras, noticias-laborales y tablon_palmeras. Cada módulo requiere su propia publicación. El portal no modifica su automatización.
La app electoral tiene su propia URL: https://ttttooonni.github.io/palmeras-app/elecciones/

## Contenidos electorales
Editar `elecciones/data.json`. Abril 2027 es horizonte de campaña, no convocatoria confirmada. Mantener official_date y official_source nulos hasta tener documentación oficial. Los arrays candidates, agenda, results, actions reciben fichas con title, summary, source y url HTTPS. Resultados solo de actas; candidaturas y actuaciones únicamente autorizadas. No publicar censos, nombres sin autorización, datos de afiliación o intenciones de voto. Las fuentes históricas y normativas se separan de los comunicados UGT.

CompañerIA queda pendiente de URL autorizada. El canal de TikTok enlaza al identificador facilitado por Toni, sin afirmar que se verificó su contenido.

Actualización: incrementar las versiones de ambos SW al desplegar cambios. Cada caché está aislada por prefijo y ruta. No eliminar cachés de otras apps del mismo origen.

Prueba local: `python3 -m http.server 8000` desde la raíz. Abrir / y /elecciones/. No se debe usar file://.
