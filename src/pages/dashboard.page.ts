import { expect, Page } from "@playwright/test";



export class DashboardPage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async isAdminLogged() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/admin");
    }

    async isStudentLogged() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/login");
    }

    async isStudentNotLogged() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/login");
    }
  
    async misCursosAdmin() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/dashboard/courses");
    }

    async explorarCursos() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/courses");
    }

    async misCertificados() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/dashboard/certificates");
    }

    async contacto() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es#form-enterprise");
    }

    async thankYou() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/thank-you");
    }

    async perfil() {
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/profile");
    }

        async rutaAprendizaje() {  
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/learning-path");
    }

        async servicios() {     
        await expect(this.page).toHaveURL("https://staging.testertestarudo.com/es/services-hub");
    }
    
}