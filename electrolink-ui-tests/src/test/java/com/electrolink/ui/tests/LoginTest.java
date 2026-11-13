package com.electrolink.ui.tests;

import com.electrolink.ui.base.BaseTest;
import com.electrolink.ui.config.TestConfig;
import com.electrolink.ui.pages.DashboardPage;
import com.electrolink.ui.pages.LoginPage;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

class LoginTest extends BaseTest {

    @Test
    @DisplayName("TC-AUTH-001 - Connexion avec des identifiants valides")
    void loginWithValidCredentials() {
        assumeTrue(TestConfig.ADMIN_PASSWORD != null,
                "Mot de passe admin non fourni (-Dadmin.password=...) : test ignoré");

        new LoginPage(driver, wait).open()
                .loginAs(TestConfig.ADMIN_EMAIL, TestConfig.ADMIN_PASSWORD);

        assertTrue(new DashboardPage(driver, wait).isDisplayed(),
                "Le tableau de bord ne s'affiche pas après une connexion valide");
    }

    @Test
    @DisplayName("TC-AUTH-002 - Connexion avec des identifiants incorrects")
    void loginWithWrongCredentials() {
        LoginPage login = new LoginPage(driver, wait).open();
        login.loginAs("faux@electrolink.com", "MauvaisMotDePasse!");

        assertTrue(login.showsMessage("Email ou mot de passe incorrect"),
                "Le message d'erreur de connexion n'est pas affiché");
    }
}
