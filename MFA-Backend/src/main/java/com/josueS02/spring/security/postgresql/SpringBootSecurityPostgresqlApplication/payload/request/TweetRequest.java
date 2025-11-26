package com.josueS02.spring.security.postgresql.SpringBootSecurityPostgresqlApplication.payload.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO para crear tweets con texto e imagen opcional
 * @author josue
 */
public class TweetRequest {

    @NotBlank(message = "El contenido del tweet no puede estar vacío")
    @Size(max = 140, message = "El tweet no puede exceder 140 caracteres")
    private String tweet;

    @Size(max = 2048, message = "La URL de la imagen no puede exceder 2048 caracteres")
    private String imageUrl;

    public TweetRequest() {
    }

    public TweetRequest(String tweet, String imageUrl) {
        this.tweet = tweet;
        this.imageUrl = imageUrl;
    }

    public String getTweet() {
        return tweet;
    }

    public void setTweet(String tweet) {
        this.tweet = tweet;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
