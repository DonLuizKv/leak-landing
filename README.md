<p align="center">
  <img src="docs/assets/banner.svg" alt="Leak, gestor de álbumes multimedia para Android" width="100%">
</p>

<p align="center">
  <a href="https://github.com/DonLuizKv/leak-landing/releases/latest"><img alt="Última versión" src="https://img.shields.io/github/v/release/DonLuizKv/leak-landing?style=flat-square&label=versi%C3%B3n&labelColor=2B1D2F&color=B6F500"></a>
  <a href="https://github.com/DonLuizKv/leak-landing/releases"><img alt="Descargas" src="https://img.shields.io/github/downloads/DonLuizKv/leak-landing/total?style=flat-square&label=descargas&labelColor=2B1D2F&color=E8DCC6"></a>
  <img alt="Android" src="https://img.shields.io/badge/Android-APK-E8DCC6?style=flat-square&labelColor=2B1D2F">
  <img alt="Solo mayores de 18 años" src="https://img.shields.io/badge/edad-%2B18-B6F500?style=flat-square&labelColor=2B1D2F">
</p>

<h3 align="center">Tus álbumes, <em>en un solo lugar.</em></h3>

<p align="center">
  Leak reúne álbumes de fotos y vídeos en una biblioteca que vive en tu teléfono,<br>
  con visor y reproductor nativos. Sin cuentas y sin llenar tu almacenamiento.
</p>

<p align="center">
  <a href="https://github.com/DonLuizKv/leak-landing/releases/latest"><img alt="Descargar la última versión de Leak para Android" src="https://img.shields.io/github/v/release/DonLuizKv/leak-landing?style=for-the-badge&label=%E2%86%93%20%20Descargar%20APK&labelColor=B6F500&color=2B1D2F"></a>
</p>

<br>

<table>
  <tr>
    <td width="42%" valign="top">
      <img src="src/assets/biblioteca.jpeg" alt="Pantalla Biblioteca de Leak" width="100%">
      <p align="center"><sub>CAPTURA REAL · BIBLIOTECA</sub></p>
    </td>
    <td width="58%" valign="top">

### Qué hace Leak

**`01` Biblioteca**<br>
Guarda álbumes y ordénalos por categorías. Elige entre cuadrícula, mosaico o lista.

**`02` Explorar**<br>
Busca en todas tus fuentes a la vez o entra por categoría y recorre el catálogo completo.

**`03` Visor y reproductor**<br>
Fotos con zoom y pase de diapositivas. Vídeos con gestos, velocidad 2× y lista de reproducción.

**`04` Fuentes**<br>
EroMe, Bunkr y Turbo. Activa solo las que quieras desde Ajustes.

**`05` Copia de seguridad**<br>
Exporta tu biblioteca a un archivo JSON y restáurala en otro teléfono.

**`06` Negro puro**<br>
Modo AMOLED para pantallas OLED, con la misma interfaz de siempre.

</td>
  </tr>
</table>

## Lo tuyo se queda contigo

> [!NOTE]
> **Sin cuentas ni notificaciones.** En el teléfono solo se guarda el JSON de tu biblioteca, que es también tu copia de seguridad. Las fotos y los vídeos se ven en streaming: no se descargan ni ocupan espacio.

Leak no aloja ninguna foto ni ningún vídeo. Muestra lo que publican las fuentes que tú activas y te deja decidir qué guardar y qué no.

## Fuentes

<table>
  <tr>
    <td align="center" width="33%"><h3>EroMe</h3></td>
    <td align="center" width="33%"><h3>Bunkr</h3></td>
    <td align="center" width="33%"><h3>Turbo</h3></td>
  </tr>
</table>

Actívalas o desactívalas cuando quieras en **Ajustes → Fuentes**.

## Instalar

Leak no está en Google Play. Se instala a mano en menos de un minuto.

| Paso | |
| :---: | --- |
| **`01`** | Abre la [última versión](https://github.com/DonLuizKv/leak-landing/releases/latest) desde el teléfono y descarga el archivo `leak-vX.Y.Z.apk`. |
| **`02`** | La primera vez, Android te pedirá permitir apps de origen desconocido para tu navegador o tu gestor de archivos. |
| **`03`** | Abre el APK descargado y toca **Instalar**. Leak aparecerá con el resto de tus apps. |

**¿Ya tienes Leak?** Desde la 1.6.0, la app te avisa al abrirla cuando hay una versión nueva y la instala desde la propia app. Con una versión anterior, descarga la última e instálala encima: tu biblioteca y tus ajustes se conservan.

<details>
<summary><b>Verificar la descarga (SHA-256)</b></summary>

<br>

Cada release indica el SHA-256 de su APK en sus notas, y la página de descarga lo muestra junto al botón.

Compruébalo en Windows con PowerShell (cambia el nombre por el del archivo descargado):

```powershell
(Get-FileHash .\leak-vX.Y.Z.apk -Algorithm SHA256).Hash.ToLower()
```

O en macOS y Linux:

```sh
shasum -a 256 leak-vX.Y.Z.apk
```

</details>

## Preguntas frecuentes

<details>
<summary><b>¿Necesito crear una cuenta?</b></summary>
<br>
No. Leak no tiene cuentas ni inicio de sesión. Abres la app y empiezas a usarla.
</details>

<details>
<summary><b>¿Ocupa mucho espacio?</b></summary>
<br>
Solo lo que pesa la app. Las fotos y los vídeos se reproducen en streaming, y la biblioteca es un archivo JSON pequeño.
</details>

<details>
<summary><b>¿Cómo paso mi biblioteca a otro teléfono?</b></summary>
<br>
En Ajustes, exporta la copia de seguridad. Instala Leak en el otro teléfono y restaura ese archivo.
</details>

<details>
<summary><b>¿Por qué Android dice que la app es de origen desconocido?</b></summary>
<br>
Porque no viene de Google Play. Es el aviso normal para cualquier APK que se instala a mano. Si quieres asegurarte de que el archivo es el original, compara su SHA-256 con el de arriba.
</details>

<br>

---

<p align="center">
  <sub><b>Contenido para mayores de 18 años.</b> Leak no aloja fotos ni vídeos: muestra lo que publican las fuentes que activas.</sub>
</p>

<p align="center">
  <sub>Este repositorio contiene la página de descarga de Leak y publica sus versiones. ¿Quieres trabajar en la página? Lee <a href="docs/DESARROLLO.md">docs/DESARROLLO.md</a>.</sub>
</p>
