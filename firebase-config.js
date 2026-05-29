export const firebaseConfig = {
  apiKey: "AIzaSyDwb2OkZ8uJOItrIlVgdpqor8fPgfjTXCk",
  authDomain: "dop-d3-accesos.firebaseapp.com",
  projectId: "dop-d3-accesos",
  storageBucket: "dop-d3-accesos.firebasestorage.app",
  messagingSenderId: "865166440536",
  appId: "1:865166440536:web:bda4ceb6ac3cb5b9dab22d",
  measurementId: "G-SZS6MN8PTX"
};

// Firebase Auth exige formato email. El usuario sigue escribiendo solo su CUIL.
export const AUTH_EMAIL_DOMAIN = "dop-d3-accesos.firebaseapp.com";

// En GitHub Pages esto oculta la URL de la barra del navegador, pero no del codigo fuente.
// Para ocultarla de verdad hace falta un proxy/backend, por ejemplo Firebase Functions.
export const MAPA_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxoRfdfVWYefillhDcQz4B2Wf09d3TLS12eMLN_HDk3YnSEAUerxP2BdOkIvaghHcLycw/exec";
