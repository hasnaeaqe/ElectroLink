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
