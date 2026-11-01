//package com.electrolink.config;
//
//import com.electrolink.model.User;
//import com.electrolink.repository.UserRepository;
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.security.crypto.password.PasswordEncoder;
//
//@Configuration
//public class AdminSeeder {
//
//    @Bean
//    public CommandLineRunner createAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
//        return args -> {
//            // Ila l'admin ma kaynch, kréyih
//            if (userRepository.findByEmail("hasnae@electrolink.com").isEmpty()) {
//                User admin = new User();
//                admin.setUsername("hasnae");
//                admin.setEmail("hasnae@electrolink.com");
//                admin.setPassword(passwordEncoder.encode("admin123")); // ✅ Mchfar b BCrypt
//                admin.setRole("ADMIN");
//                userRepository.save(admin);
//                System.out.println("✅ Admin créé : hasnae@electrolink.com / admin123");
//            }
//        };
//    }
//}