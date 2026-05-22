package handlers

import (
	"encoding/json"
	"net/http"
	"strings"

	"yavuzlar-todo-backend/config"
	"yavuzlar-todo-backend/models"
)

func TodosHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if r.Method == "GET" {
		var todos []models.Todo
		config.DB.Find(&todos)

		json.NewEncoder(w).Encode(todos)
		return
	}

	if r.Method == "POST" {
		var newTodo models.Todo

		err := json.NewDecoder(r.Body).Decode(&newTodo)
		if err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		config.DB.Create(&newTodo)

		json.NewEncoder(w).Encode(newTodo)
		return
	}

	http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
}

func TodoByIDHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	id := strings.TrimPrefix(r.URL.Path, "/api/v1/todos/")

	var todo models.Todo
	result := config.DB.First(&todo, "id = ?", id)

	if result.Error != nil {
		http.Error(w, "Todo bulunamadi", http.StatusNotFound)
		return
	}

	if r.Method == "PUT" {
		var updatedTodo models.Todo

		err := json.NewDecoder(r.Body).Decode(&updatedTodo)
		if err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}

		todo.Title = updatedTodo.Title
		todo.Completed = updatedTodo.Completed

		config.DB.Save(&todo)

		json.NewEncoder(w).Encode(todo)
		return
	}

	if r.Method == "DELETE" {
		config.DB.Delete(&todo)

		json.NewEncoder(w).Encode(map[string]string{
			"message": "Todo silindi",
		})
		return
	}

	http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
}