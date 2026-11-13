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