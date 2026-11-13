package com.electrolink.ui.tests;

import com.electrolink.ui.base.BaseTest;
import com.electrolink.ui.pages.DashboardPage;
import com.electrolink.ui.pages.LoginPage;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.JavascriptExecutor;

import static org.junit.jupiter.api.Assertions.assertTrue;

class SessionTest extends BaseTest {

    @Test
    @DisplayName("TC-AUTH-008 - Un token falsifié redirige vers la connexion (BUG-003)")
    void forgedTokenRedirectsToLogin() {
        // 1. Ouvrir le site pour pouvoir écrire dans son localStorage
        LoginPage login = new LoginPage(driver, wait).open();

        // 2. Remplacer le token par une valeur invalide, comme dans le test manuel
        ((JavascriptExecutor) driver).executeScript("localStorage.setItem('adminToken', 'abc');");

        // 3. Essayer d'ouvrir le tableau de bord
        new DashboardPage(driver, wait).open();

        // 4. Attendu : retour à la page de connexion (actuellement : page blanche)
        assertTrue(login.isDisplayed(),
                "BUG-003 : avec un token invalide, l'application ne redirige pas vers /admin/login");
    }
}
