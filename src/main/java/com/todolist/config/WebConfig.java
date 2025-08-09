package com.todolist.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        System.out.println(">>> CORS CONFIG LOADED");
        registry.addMapping("/**")
                .allowedOriginPatterns("*")  // ← à la place de allowedOrigins
                .allowedMethods("*")
                .allowedHeaders("*");
    }
}
