# Mi clínica de piel

Web personal de cuidado de la piel, el pelo y el cuerpo. No necesita instalación ni servidor.

## Ponerla en marcha con GitHub Pages

1. Sube todos estos archivos a la raíz del repositorio.
2. En el repositorio, abre **Settings > Pages**.
3. En **Source**, elige **Deploy from a branch**. Después, rama **main** y carpeta **/ (root)**. Pulsa **Save**.
4. En unos minutos aparece ahí la dirección de la web.

## Dónde se guardan los datos

Lo que anotas y las fotos se quedan en el navegador del dispositivo que usas. No se suben a GitHub.
Usa **Guardar copia de mis datos** (en Mi diario o en el menú) para no perderlos o pasarlos a otro dispositivo.
No subas esa copia al repositorio.

## Análisis de la piel con una foto

Lo hace el propio navegador, sin cuenta ni servidor. La foto no se envía a ningún sitio.
Encuentra la cara y compara el rojo, el brillo y los puntos rojos con el resto de la piel. No detecta enfermedades ni lunares.
Usa [face-api](https://github.com/vladmandic/face-api) (licencia MIT), en la carpeta `cara/`.

## El tiempo

El tiempo de hoy en Donosti viene de Open-Meteo (open-meteo.com), sin clave.
