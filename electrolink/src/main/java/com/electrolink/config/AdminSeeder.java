package com.electrolink.config;

import com.electrolink.model.User;
import com.electrolink.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminSeeder {

    @Value("${admin.email}")
    private String adminEmail;

    @Value("${admin.password}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail(adminEmail).isPresent()) {
                return;
            }
            if (adminPassword.isBlank()) {
                System.out.println("Admin non créé : ADMIN_PASSWORD n'est pas défini");
                return;
            }
            User admin = new User();
            admin.setUsername("hasnae");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("Admin créé : " + adminEmail);
        };
    }
}