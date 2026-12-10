const { test, expect } = require('@playwright/test');

/* Configurar tiempo de ejecución de la prueba */
test.use({
  launchOptions: {
    slowMo: 1000
  }
});

/* Obtiene las credenciales que publica el servidor Express */
async function obtenerUsuarioDelServidor(request) {
  const response = await request.get('/userToValidate');
  expect(response.ok()).toBeTruthy();
  return response.json();
}

/**
 * Prueba de validación de usuario coincida con el que está en el servidor
*/
test('Validar usuario y clave', async ({ page }) => {
  const { username, password } = await obtenerUsuarioDelServidor(page.request);

  /* Validar que los datos del servidor sean correctos */
  expect(username).toBe('Operario');
  expect(password).toBe('Caliventas');

  await page.goto('/');
  await page.fill('#username', username);
  await page.fill('#password', password);

  /* Capturar y aceptar el mensaje de alerta dentro del manejador */
  page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Inicio de sesión exitoso.');
    await dialog.accept();
  });

  /* Botón de iniciar sesión */
  await page.click('#btnIniciarSesion');

  /* Después del inicio de sesión se abre la ventana de eventos */
  await expect(page).toHaveURL(/landingPage\.html/);
  await expect(page.getByRole('button', { name: 'Eventos' })).toBeVisible();
});


/**
 * Prueba de validación de campos vacíos en el formulario de inicio de sesión
*/
test('Validar campos vacíos', async ({ page }) => {
  await page.goto('/');
  await page.fill('#username', '');
  await page.fill('#password', '');

  /* Capturar y validar el alert */
  page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('Por favor, complete todos los campos.');
    await dialog.accept();
  });

  /* Botón de iniciar sesión */
  await page.click('#btnIniciarSesion');
});