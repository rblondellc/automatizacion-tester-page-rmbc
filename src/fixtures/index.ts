

import { LoginPage } from '..//pages/login.page';
import { Cookies } from '../components/cookiesModal/cookies';
import { navBar } from '../components/navBar/navBar';
import { DashboardPage } from '../pages/dashboard.page';
import { test as base} from '@playwright/test';
import { menuPrincipal } from '../pages/menuPrincipal.page';


type PageFixtures = {

  LoginPage: LoginPage;
  cookies: Cookies;
  menu: navBar;
  dashboard: DashboardPage;
  principal: menuPrincipal;

}

export const test = base.extend<PageFixtures>({

  LoginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboard: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  menu: async ({ page }, use) => {
    await use(new navBar(page));
  },
  cookies: async ({ page }, use) => {
    await use(new Cookies(page));
  },

  principal: async ({ page }, use) => {
    await use(new menuPrincipal(page));
  }
});

export { expect } from '@playwright/test';
