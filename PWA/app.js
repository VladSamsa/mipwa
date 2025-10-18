let deferredPrompt;
const installContainer = document.getElementById('installContainer');
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {

  e.preventDefault();

  deferredPrompt = e;

  installContainer.hidden = false;
});


installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) {
    return;
  }

  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;
  console.log(`User response to the install prompt: ${outcome}`);

  deferredPrompt = null;

  installContainer.hidden = true;
});


window.addEventListener('appinstalled', (e) => {

  installContainer.hidden = true;
  console.log('PWA fue instalada exitosamente');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(reg => console.log('ServiceWorker registrado con éxito:', reg.scope))
      .catch(err => console.error('Error al registrar el ServiceWorker:', err));
  });
}
