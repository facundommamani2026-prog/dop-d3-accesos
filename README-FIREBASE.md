# DOP - D3 Accesos

Archivos principales:

- `index.html`: login con usuario o CUIL y contrasena.
- `mapa.html`: contenedor del mapa despues del login.
- `tablero-accesos.html`: alta de usuarios y permisos.
- `firebase-config.js`: configuracion de Firebase y URL del mapa.
- `firestore.rules`: reglas de seguridad para Firestore.

## 1. Activar Authentication

En Firebase Console:

1. Entrar a `Authentication`.
2. Abrir `Sign-in method`.
3. Activar `Email/Password`.

El usuario escribe un alias o CUIL, pero el sistema crea un email tecnico:

```text
dop@dop-d3-accesos.firebaseapp.com
```

## 2. Activar Firestore

En Firebase Console:

1. Entrar a `Firestore Database`.
2. Crear base de datos.
3. Elegir modo produccion.
4. En `Rules`, pegar el contenido de `firestore.rules`.

## 3. Crear el primer administrador

Para poder entrar al tablero hace falta crear primero un usuario admin manualmente:

1. En `Authentication > Users`, crear un usuario.
2. Email: `USUARIO@dop-d3-accesos.firebaseapp.com`, por ejemplo:

```text
dop@dop-d3-accesos.firebaseapp.com
```

3. Poner una contrasena inicial de 6 caracteres o mas.
4. Copiar el `User UID`.
5. En `Firestore Database`, crear la coleccion `usuarios`.
6. Crear un documento con ID igual al `User UID`.
7. Agregar estos campos:

```json
{
  "usuario": "dop",
  "cuil": "",
  "emailTecnico": "dop@dop-d3-accesos.firebaseapp.com",
  "nombre": "Administrador",
  "rol": "admin",
  "activo": true,
  "accesos": {
    "mapa": true,
    "tablero": true
  }
}
```

Despues ya podes entrar con ese usuario y contrasena, abrir el tablero y crear mas usuarios.

## 4. Probar en la computadora

No conviene abrir `index.html` como archivo directo porque los modulos JavaScript pueden fallar en el navegador.

Desde esta carpeta, levantar un servidor local:

```powershell
node dev-server.js
```

Despues abrir:

```text
http://localhost:4173/
```

## 5. Sobre ocultar la URL del mapa

Con GitHub Pages el mapa se puede mostrar dentro de `mapa.html`, entonces el usuario no ve la URL de Apps Script en la barra del navegador.

Pero GitHub Pages es estatico: una persona con conocimientos podria inspeccionar el codigo y encontrar la URL real. Para ocultarla de verdad hace falta un backend o proxy, por ejemplo Firebase Functions, Cloud Run o un Worker.
