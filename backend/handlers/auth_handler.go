package handlers

import (
	"encoding/json"
	"net/http"
	"github.com/golang-jwt/jwt/v5"
)

  var JwtKey = []byte("gizli_yavuzlar_key")

   type LoginRequest struct {
	Username string `json:"username"`
	Password string `json:"password"`
}

   type TokenResponse struct {
	Token string `json:"token"`
}

  func LoginHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if r.Method != "POST" {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var loginData LoginRequest

	err := json.NewDecoder(r.Body).Decode(&loginData)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if loginData.Username != "admin" || loginData.Password != "123456" {
		http.Error(w, "Kullanici adi veya sifre hatali", http.StatusUnauthorized)
		return
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"username": loginData.Username,
	})

	tokenString, err := token.SignedString(JwtKey)
	if err != nil {
		http.Error(w, "Token olusturulamadi", http.StatusInternalServerError)
		return
	}

	json.NewEncoder(w).Encode(TokenResponse{
		Token: tokenString,
	})
}