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
