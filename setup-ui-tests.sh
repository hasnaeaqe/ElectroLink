#!/usr/bin/env bash
# Crée le projet Selenium electrolink-ui-tests (à lancer depuis la racine du projet ElectroLink)
set -e
B=electrolink-ui-tests/src/test/java/com/electrolink/ui
mkdir -p "$B/config" "$B/base" "$B/pages" "$B/tests"

cat > 'electrolink-ui-tests/.gitignore' <<'END_OF_FILE'
target/
.idea/
*.iml
END_OF_FILE

cat > 'electrolink-ui-tests/pom.xml' <<'END_OF_FILE'
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.electrolink</groupId>
    <artifactId>electrolink-ui-tests</artifactId>
    <version>1.0.0</version>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>4.25.0</version>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.11.3</version>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-surefire-plugin</artifactId>
                <version>3.5.2</version>
            </plugin>
        </plugins>
    </build>
</project>
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/base/BaseTest.java' <<'END_OF_FILE'
package com.electrolink.ui.base;

import com.electrolink.ui.config.TestConfig;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

@ExtendWith(ScreenshotOnFailure.class)
public abstract class BaseTest {

    protected WebDriver driver;
    protected WebDriverWait wait;

    @BeforeEach
    void setUp() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--window-size=1366,900");
        if (TestConfig.HEADLESS) {
            options.addArguments("--headless=new", "--no-sandbox", "--disable-dev-shm-usage");
        }
        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @AfterEach
    void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    public WebDriver getDriver() {
        return driver;
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/base/ScreenshotOnFailure.java' <<'END_OF_FILE'
package com.electrolink.ui.base;

import org.junit.jupiter.api.extension.AfterTestExecutionCallback;
import org.junit.jupiter.api.extension.ExtensionContext;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

/** Enregistre une capture d'écran dans target/screenshots quand un test échoue. */
public class ScreenshotOnFailure implements AfterTestExecutionCallback {

    @Override
    public void afterTestExecution(ExtensionContext context) {
        if (context.getExecutionException().isEmpty()) {
            return;
        }
        Object instance = context.getRequiredTestInstance();
        if (!(instance instanceof BaseTest test) || test.getDriver() == null) {
            return;
        }
        try {
            File source = ((TakesScreenshot) test.getDriver()).getScreenshotAs(OutputType.FILE);
            Path folder = Paths.get("target", "screenshots");
            Files.createDirectories(folder);
            String name = context.getRequiredTestClass().getSimpleName() + "_"
                    + context.getRequiredTestMethod().getName() + ".png";
            Files.copy(source.toPath(), folder.resolve(name), StandardCopyOption.REPLACE_EXISTING);
            System.out.println("Capture enregistrée : " + folder.resolve(name));
        } catch (Exception e) {
            System.err.println("Capture impossible : " + e.getMessage());
        }
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/config/TestConfig.java' <<'END_OF_FILE'
package com.electrolink.ui.config;

public final class TestConfig {

    public static final String BASE_URL = get("baseUrl", "BASE_URL", "http://localhost:5173");
    public static final boolean HEADLESS = Boolean.parseBoolean(get("headless", "HEADLESS", "false"));
    public static final String ADMIN_EMAIL = get("admin.email", "ADMIN_EMAIL", "hasnae@electrolink.com");
    public static final String ADMIN_PASSWORD = get("admin.password", "ADMIN_PASSWORD", null);

    private TestConfig() {
    }

    /** Lit d'abord -Dpropriete, puis la variable d'environnement, sinon la valeur par défaut. */
    private static String get(String property, String envVar, String defaultValue) {
        String value = System.getProperty(property);
        if (value == null || value.isBlank()) {
            value = System.getenv(envVar);
        }
        return (value == null || value.isBlank()) ? defaultValue : value;
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/pages/CatalogPage.java' <<'END_OF_FILE'
package com.electrolink.ui.pages;

import com.electrolink.ui.config.TestConfig;
import org.openqa.selenium.By;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class CatalogPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    public CatalogPage(WebDriver driver, WebDriverWait wait) {
        this.driver = driver;
        this.wait = wait;
    }

    public CatalogPage open() {
        driver.get(TestConfig.BASE_URL + "/");
        return this;
    }

    /** Vrai si au moins un prix en MAD est affiché, donc si des produits sont chargés depuis l'API. */
    public boolean displaysProducts() {
        try {
            wait.until(ExpectedConditions.textToBePresentInElementLocated(By.tagName("body"), "MAD"));
            return true;
        } catch (TimeoutException e) {
            return false;
        }
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/pages/DashboardPage.java' <<'END_OF_FILE'
package com.electrolink.ui.pages;

import com.electrolink.ui.config.TestConfig;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class DashboardPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    public DashboardPage(WebDriver driver, WebDriverWait wait) {
        this.driver = driver;
        this.wait = wait;
    }

    public DashboardPage open() {
        driver.get(TestConfig.BASE_URL + "/admin/dashboard");
        return this;
    }

    public boolean isDisplayed() {
        try {
            wait.until(ExpectedConditions.urlContains("/admin/dashboard"));
            return true;
        } catch (TimeoutException e) {
            return false;
        }
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/pages/LoginPage.java' <<'END_OF_FILE'
package com.electrolink.ui.pages;

import com.electrolink.ui.config.TestConfig;
import org.openqa.selenium.By;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class LoginPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    private final By emailInput = By.cssSelector("input[type='email']");
    private final By passwordInput = By.cssSelector("input[type='password']");
    private final By submitButton = By.cssSelector("button[type='submit']");

    public LoginPage(WebDriver driver, WebDriverWait wait) {
        this.driver = driver;
        this.wait = wait;
    }

    public LoginPage open() {
        driver.get(TestConfig.BASE_URL + "/admin/login");
        wait.until(ExpectedConditions.visibilityOfElementLocated(emailInput));
        return this;
    }

    public void loginAs(String email, String password) {
        driver.findElement(emailInput).clear();
        driver.findElement(emailInput).sendKeys(email);
        driver.findElement(passwordInput).clear();
        driver.findElement(passwordInput).sendKeys(password);
        driver.findElement(submitButton).click();
    }

    public boolean isDisplayed() {
        try {
            wait.until(ExpectedConditions.urlContains("/admin/login"));
            wait.until(ExpectedConditions.visibilityOfElementLocated(emailInput));
            return true;
        } catch (TimeoutException e) {
            return false;
        }
    }

    public boolean showsMessage(String text) {
        try {
            wait.until(ExpectedConditions.textToBePresentInElementLocated(By.tagName("body"), text));
            return true;
        } catch (TimeoutException e) {
            return false;
        }
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/tests/CatalogTest.java' <<'END_OF_FILE'
package com.electrolink.ui.tests;

import com.electrolink.ui.base.BaseTest;
import com.electrolink.ui.pages.CatalogPage;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertTrue;

class CatalogTest extends BaseTest {

    @Test
    @DisplayName("TC-PUB-001 - Le catalogue affiche des produits")
    void catalogueDisplaysProducts() {
        CatalogPage catalog = new CatalogPage(driver, wait).open();

        assertTrue(catalog.displaysProducts(),
                "Aucun prix en MAD n'est affiché : les produits ne sont pas chargés");
    }
}
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/tests/LoginTest.java' <<'END_OF_FILE'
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
END_OF_FILE

cat > 'electrolink-ui-tests/src/test/java/com/electrolink/ui/tests/SessionTest.java' <<'END_OF_FILE'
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
END_OF_FILE

echo "Projet electrolink-ui-tests créé :"
find electrolink-ui-tests -type f | sort