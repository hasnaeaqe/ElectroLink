package com.electrolink.ui.pages;

import com.electrolink.ui.config.TestConfig;
import org.openqa.selenium.By;
import org.openqa.selenium.TimeoutException;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.util.regex.Pattern;

public class CatalogPage {

    /** Chemin du catalogue, modifiable avec -Dcatalog.path=/catalogue */
        private static final String CATALOG_PATH = System.getProperty("catalog.path", "/catalog");

    /** Un prix : des chiffres suivis de MAD, DH ou Dhs (ex. "15 999,00 MAD") */
    private static final Pattern PRICE = Pattern.compile("\\d[\\d\\s.,]*\\s*(MAD|DH|Dhs)", Pattern.CASE_INSENSITIVE);

    private final WebDriver driver;
    private final WebDriverWait wait;

    public CatalogPage(WebDriver driver, WebDriverWait wait) {
        this.driver = driver;
        this.wait = wait;
    }

    public CatalogPage open() {
        driver.get(TestConfig.BASE_URL + CATALOG_PATH);
        return this;
    }

    /** Vrai si au moins un prix est affiché, donc si des produits sont chargés depuis l'API. */
    public boolean displaysProducts() {
        try {
            wait.until(d -> PRICE.matcher(d.findElement(By.tagName("body")).getText()).find());
            return true;
        } catch (TimeoutException e) {
            return false;
        }
    }
}