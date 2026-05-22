package main

import (
	"fmt"
	"net/http"

	"yavuzlar-todo-backend/config"
	"yavuzlar-todo-backend/handlers"
	"yavuzlar-todo-backend/middleware"
	"yavuzlar-todo-backend/models"
)

func main() {
	config.ConnectDatabase()
	config.DB.AutoMigrate(&models.Todo{})

	http.HandleFunc("/api/v1/login", func(w http.ResponseWriter, r *http.Request) {
		middleware.EnableCors(w)

		if r.Method == "OPTIONS" {
			return
		}

		handlers.LoginHandler(w, r)
	})

	http.HandleFunc("/api/v1/todos", middleware.AuthMiddleware(handlers.TodosHandler))
	http.HandleFunc("/api/v1/todos/", middleware.AuthMiddleware(handlers.TodoByIDHandler))

	fmt.Println("Server 8080 portunda basladi...")

	http.ListenAndServe(":8080", nil)
}