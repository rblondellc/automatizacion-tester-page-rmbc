import { test, expect } from '../src/fixtures/index';
import users from '../src/test-data/users.json'


test.describe("Login - flujo real desde Home",() => {


  test.beforeEach( async ({page, cookies, menu}) => {
    await page.goto('/');
    await cookies.clickAcceptCookies();
    await menu.clickLoginSection();
  });

  /*
//Ingreso con usuario admin, se redirige a la sección de admin
test('Login Admin', async ({ LoginPage, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
});

//Ingreso con usuario estudiante, se redirige a la sección de estudiante
test('Login Student', async ({ LoginPage, dashboard }) => {
  await LoginPage.loginUser(users.studentUser.email, users.studentUser.password);
  await dashboard.isStudentLogged();
});


//Ingreso con usuario no válido, se redirige a la sección de login
test('Not valid User', async ({ LoginPage, dashboard }) => {
  await LoginPage.loginUser(users.notValidUser.email, users.notValidUser.password);
  await dashboard.isStudentNotLogged();
});
*/


//CASO 01: Ingreso a Mi panel, se redirige a la sección de Mis cursos
//Caso 1.1: Ingreso a Mi panel con usuario admin, se redirige a la sección de Mis cursos
test('Caso 1.1: Mi panel Admin', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionMiPanel();
  await dashboard.misCursosAdmin();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
});

//Caso 1.2: Ingreso a Mi panel con usuario estudiante, se redirige a la sección de Mis cursos
test('Caso 1.2: Mi panel Student', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.studentUser.email, users.studentUser.password);
  await dashboard.isStudentLogged();
  await principal.opcionMiPanel();
  await dashboard.misCursosAdmin();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
  });

//CASO 02: Ingreso a Mi certificado, se redirige a la sección de Explorar cursos
//Caso 2.1: Ingreso a Mi certificado con usuario admin, se redirige a la sección de Explorar cursos
test('Caso 2.1: Mi certificado Admin', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionMiCertificadoAdmin();
  await dashboard.misCertificados();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged(); 

});

//Caso 2.2: Ingreso a Mi certificado con usuario estudiante, se redirige a la sección de Explorar cursos
test('Caso 2.2: Mi certificado Student', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.studentUser.email, users.studentUser.password);
  await dashboard.isStudentLogged();
  await principal.opcionMiCertificadoStudent();
  await dashboard.explorarCursos();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
  
});

//CASO 03: Ingreso a Mis cursos disponibles, se redirige a la sección de Cursos disponibles
//Caso 3.1: Ingreso a Mis cursos disponibles con usuario admin, se redirige a la sección de Cursos disponibles
test('Caso 3: Mis cursos disponibles Admin', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionMisCursosDisponiblesAdmin();
  await dashboard.explorarCursos();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
});

//CASO 04: Acceso Especial - Panel Admin
test('Caso 4: Acceso Especial - Panel Admin', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionAccesoEspecialPanelAdmin();
  await dashboard.isAdminLogged();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();   
});

//CASO 05: Acceso Especial - Profesor
test('Caso 5: Acceso Especial - Profesor', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionAccesoEspecialProfesor();
  await dashboard.isAdminLogged();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
});

//CASO 06: Acceso Especial - Gestor Blog
test('Caso 6: Acceso Especial - Gestor Blog', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionAccesoEspecialGestorBlog();
  await dashboard.isAdminLogged();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged();
});

//CASO 07: Contact
test('Caso 7: Contacto', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionContacto();
  await dashboard.contacto();
  await principal.opcionContactoCamposVacios();
  //await dashboard.thankYou();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged(); 
});

//CASO 08: Mi perfil
test('Caso 8: Mi perfil', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionMiPerfil();
  await dashboard.perfil();
  await principal.opcionCerrarSesion();
  await dashboard. isStudentLogged(); 

});
  
//CASO 09: Academy Ruta de aprendizaje
test('Caso 9: Academy Ruta de aprendizaje', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionAcademyRutaAprendizaje();
  await dashboard.rutaAprendizaje();
});

//CASO 10: Todos los servicios
test('Caso 10: Todos los servicios', async ({ LoginPage, principal, dashboard }) => {
  await LoginPage.loginUser(users.adminUser.email, users.adminUser.password);
  await dashboard.isAdminLogged();
  await principal.opcionServiciosTodosLosServicios();
  await dashboard.servicios();
});


});
