package com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.controllers;

import com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.models.TweetModel;
import com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.models.User;
import com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.payload.request.TweetRequest;
import com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.repository.TweetRepository;
import com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.repository.UserRepository;
import jakarta.validation.Valid;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/tweets")
public class TweetController {

    @Autowired
    private TweetRepository tweetRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/all")
    public Page<TweetModel> getAllTweets(Pageable pageable) {
        return tweetRepository.findAll(pageable);
    }

    @PostMapping("/create")
    public TweetModel createTweet(@Valid @RequestBody TweetRequest tweetRequest) {
        // Obtiene usuario autenticado
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        // Valida y recupera la entidad User
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found: " + username));

        // Crea el tweet con texto e imagen (si viene)
        TweetModel tweet = new TweetModel(tweetRequest.getTweet(), tweetRequest.getImageUrl());
        tweet.setPostedBy(user);

        // Guarda y retorna el nuevo tweet
        return tweetRepository.save(tweet);
    }
}
