package org.example.financetrackerbackend.controller;

import lombok.RequiredArgsConstructor;
import org.example.financetrackerbackend.dto.RegisterDto;
import org.example.financetrackerbackend.dto.UserDto;
import org.example.financetrackerbackend.service.AuthService;
import org.example.financetrackerbackend.service.AuthService.*;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterDto registerDto){
        String responseString = authService.register(registerDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(responseString);
    }
    @GetMapping("/get-user/{username}")
    public ResponseEntity<UserDto> getUserById(@PathVariable String username){
        UserDto userDto = authService.getUserById(username);
        return ResponseEntity.status(HttpStatus.OK).body(userDto);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest){
        LoginResponse responseString = authService.login(loginRequest);
        return ResponseEntity.status(HttpStatus.OK).body(responseString);


    }


}
