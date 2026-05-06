import { expect, Page } from "@playwright/test";

export class menuPrincipal {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //Opcion Mi panel - Principal
    async opcionMiPanel() {
        //Clic en el botón Mi panel
          this.page.getByTestId('nav-dashboard').click();
        //Clic en el botón Ver todos
          await this.page.getByRole('link', { name: 'Ver todos →' }).click();
    }


    //Opcion Cerrar sesion

    async opcionCerrarSesion() {
          await this.page.getByRole('button', { name: 'Dashboard ▾' }).click();
          await this.page.getByRole('link', { name: 'Cerrar sesión' }).click();
    }


    //opcion Mi Certificado - Explorar cursos - Student
    async opcionMiCertificadoStudent() {
        //Clic en el botón Mi certificado
          await this.page.getByTestId('nav-certificates').click();
        //Clic en el botón Explorar cursos
          await this.page.getByRole('link', { name: 'Explorar cursos →' }).click();

    }

    //opcion Mi Certificado - Explorar cursos - Admin
    async opcionMiCertificadoAdmin() {
        //Clic en el botón Mi certificado
         await this.page.getByTestId('nav-certificates').click();
         //Clic en el boton descargar certificado
        await this.page.getByTestId('cert-card-192955ae-0fca-4dd4-a785-89f9c5b2f186').getByTestId('cert-download-btn').click();
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: '🇪🇸 Español' }).click();
        const download = await downloadPromise;
    }
    
    //Opcion Mis Cursos Disponibles - Admin - Estudiante
    async opcionMisCursosDisponiblesAdmin() {
        //Clic en el botón Mis cursos disponibles
           await this.page.getByRole('link', { name: '◇ Cursos Disponibles' }).click();
    }

    //Opcion Acceso Especial - Panel Admin
     async opcionAccesoEspecialPanelAdmin() {
        //Clic en el botón Panel Admin  
        await this.page.getByRole('link', { name: '👑 Panel Admin' }).click();
     }

     //Opcion Acceso Especial - Profesor
    async opcionAccesoEspecialProfesor() {
        //Clic en el botón Profesor
        await this.page.getByRole('link', { name: '◈ Profesor' }).click();
    }

     //Opcion Acceso Especial - Gestor Blog
    async opcionAccesoEspecialGestorBlog() {
        //Clic en el botón Gestor Blog
        await this.page.getByRole('link', { name: '◇ Gestor Blog' }).click();
    }

    //Opcion Contacto
    async opcionContacto() {
        await this.page.getByRole('link', { name: 'Contacto' }).click();
         
    }

    //Opcion Contacto - Formulario de contacto con campos vacíos
    async opcionContactoCamposVacios() {
       await this.page.getByRole('textbox', { name: 'Nombre completo' }).click();
         await this.page.getByRole('textbox', { name: 'Nombre completo' }).fill('Rakel');
         await this.page.getByRole('textbox', { name: 'Email' }).click();
         await this.page.getByRole('textbox', { name: 'Email' }).fill('rakelblondell@gmail.com');
         await this.page.getByLabel('Selecciona el tema').selectOption('services');
         await this.page.getByRole('textbox', { name: 'Cuéntanos cómo podemos' }).click();
         await this.page.getByRole('textbox', { name: 'Cuéntanos cómo podemos' }).fill('prueba');
         await this.page.getByRole('checkbox', { name: 'Acepto la Política de' }).check();
         await this.page.getByRole('button', { name: 'Enviar mensaje' }).click();
    }

    //Opcion Mi perfil
    async opcionMiPerfil() {
        //Clic en el botón Mi perfil
       await this.page.getByRole('button', { name: 'Dashboard ▾' }).click();
       await this.page.getByRole('link', { name: 'Perfil' }).click();
    }

    //Opcion Academy - Ruta de aprendizaje
    async opcionAcademyRutaAprendizaje() {
        //Clic en el botón Academy
        await this.page.getByRole('button', { name: 'Academy ▾' }).click();
        //Clic en el botón Ruta de aprendizaje
        await this.page.getByRole('navigation').getByRole('link', { name: 'Ruta de Aprendizaje' }).click();
    }

    //Opcion Servicios - Todos los servicios
    async opcionServiciosTodosLosServicios() {
        //Clic en el botón Servicios
        await this.page.getByRole('button', { name: 'Servicios ▾' }).click();
        //Clic en el botón Todos los servicios
       await this.page.getByRole('link', { name: 'Todos los servicios' }).click();
    }

}
