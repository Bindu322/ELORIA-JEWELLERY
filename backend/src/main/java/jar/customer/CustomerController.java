package com.eloria.backend.customer;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://eloria-jewellery.vercel.app"
})
public class CustomerController {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomerController(
            CustomerRepository customerRepository,
            PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Customer customer) {

        if (customerRepository.existsByEmail(customer.getEmail())) {
            return ResponseEntity.badRequest()
                    .body("Email is already registered");
        }

        customer.setPassword(
                passwordEncoder.encode(customer.getPassword())
        );

        Customer savedCustomer = customerRepository.save(customer);

        return ResponseEntity.ok(
                "Account created successfully. Customer ID: "
                + savedCustomer.getId()
        );
    }
    @GetMapping("/count")
    public ResponseEntity<Long> getCustomerCount() {
        long totalCustomers = customerRepository.count();
        return ResponseEntity.ok(totalCustomers);
    }
}