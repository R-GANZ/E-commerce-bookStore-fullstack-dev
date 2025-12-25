package com.Bookstore.Ecomerce.project.Sevice;

import com.Bookstore.Ecomerce.project.Entity.User;
import com.Bookstore.Ecomerce.project.Repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

//    public User saveUser(User user) {
//        return userRepository.save(user);
//    }

//    public User registerUser(User user) {
//        user.setPassword(passwordEncoder.encode(user.getPassword()));
//        return userRepository.save(user);


//    public List<User> getAllUsers() {
//        return userRepository.findAll();
//    }
//
//    public User getUserById(Long id) {
//        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
//    }
//
//    public User findByUsername(String username) {
//        return userRepository.findByUsername(username);
//    }
//
//    public boolean userExists(String username) {
//        return userRepository.findByUsername(username) != null;
//    }
//
//    public void deleteUser(Long id) {
//        userRepository.deleteById(id);
//    }

public User save(User user) {
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    return userRepository.save(user);
}

    public User saveUser(User user)
    {
        return user;
    }

    public List<User> getAllUsers()
    {
        return List.of();
    }

    public User findByUsername(String username)
    {
        return null;
    }

    public boolean userExists(String username)
    {
        return false;
    }

    public User registerUser(User user)
    {
        return user;
    }
}