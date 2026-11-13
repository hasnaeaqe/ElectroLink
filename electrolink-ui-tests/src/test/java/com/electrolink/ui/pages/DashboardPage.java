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
