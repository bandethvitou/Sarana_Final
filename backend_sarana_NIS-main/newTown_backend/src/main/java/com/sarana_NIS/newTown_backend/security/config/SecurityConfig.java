package com.sarana_NIS.newTown_backend.security.config;

import com.sarana_NIS.newTown_backend.security.jwt.JwtAuthenticationEntryPoint;
import com.sarana_NIS.newTown_backend.security.jwt.JwtAuthenticationFilter;
import com.sarana_NIS.newTown_backend.security.service.CustomUserDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(
        prePostEnabled = true,
        securedEnabled = true,
        jsr250Enabled = true
)
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint unauthorizedHandler;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(CustomUserDetailsService userDetailsService,
                          JwtAuthenticationEntryPoint unauthorizedHandler,
                          JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.userDetailsService = userDetailsService;
        this.unauthorizedHandler = unauthorizedHandler;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    private static final String[] PUBLIC_URLS = {
            "/api/auth/**",
            "/api/public/**",
            "/actuator/health",
            "/swagger-ui/**",
            "/v3/api-docs/**",
            "/swagger-ui.html",
            "/webjars/**",
            "/api-docs/**"
    };

    // ✅ REMOVED - Duplicate passwordEncoder() bean (exists in AppConfig)

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    // ✅ Use passwordEncoder from AppConfig
    private PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .exceptionHandling(exception -> exception
                        .authenticationEntryPoint(unauthorizedHandler)
                )
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(PUBLIC_URLS).permitAll()
                        // Director can open every area; endpoint-level @RequiresRole still applies
                        .requestMatchers("/api/director/**").hasRole("DIRECTOR")
                        .requestMatchers("/api/top-manager/**").hasAnyRole("TOP_MANAGER", "DIRECTOR")
                        .requestMatchers("/api/manager/**").hasAnyRole("MANAGER", "DIRECTOR", "TOP_MANAGER")
                        .requestMatchers("/api/hr/**").hasAnyRole("HR_ADMIN", "DIRECTOR", "TOP_MANAGER")
                        .requestMatchers("/api/finance/**").hasAnyRole("FINANCE_ADMIN", "DIRECTOR", "TOP_MANAGER")
                        .requestMatchers("/api/reception/**").hasAnyRole("RECEPTIONIST", "DIRECTOR", "TOP_MANAGER")
                        .requestMatchers("/api/admissions/**").hasAnyRole("ADMISSIONS_OFFICER", "DIRECTOR")
                        .requestMatchers("/api/it/**").hasAnyRole("IT_SUPPORT", "DIRECTOR")
                        .requestMatchers("/api/library/**").hasAnyRole("LIBRARIAN", "DIRECTOR")
                        .requestMatchers("/api/counselling/**").hasAnyRole("COUNSELLOR", "DIRECTOR")
                        .requestMatchers("/api/secretary/**").hasAnyRole("SECRETARY", "DIRECTOR")
                        .requestMatchers("/api/teacher/**").hasAnyRole("TEACHER", "DIRECTOR")
                        .requestMatchers("/api/student/**").hasAnyRole("STUDENT", "DIRECTOR")
                        .requestMatchers("/api/parent/**").hasAnyRole("PARENT", "DIRECTOR")
                        .requestMatchers("/api/staff/**").hasAnyRole("STAFF", "NON_OFFICE_STAFF")
                        .anyRequest().authenticated()
                )
                .authenticationProvider(authenticationProvider())
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowCredentials(true);
        configuration.addAllowedOriginPattern("*");
        configuration.addAllowedHeader("*");
        configuration.addAllowedMethod("*");

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}