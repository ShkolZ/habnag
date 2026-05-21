package main

import (
	"log"
	"net/http"

	"github.com/ShkolZ/habnag/backend/internal/handlers"
)

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/v1/signup", handlers.SignUpHandler)
	mux.HandleFunc("/api/v1/login", handlers.LoginHandler)
	// mux.HandleFunc("/api/habits", handlers.GetHabitsHandler)
	// mux.HandleFunc("/api/habits/{id}", handlers.GetHabitHandler)
	// mux.HandleFunc("/api/habits/{id}", handlers.CreateHabitHandler)
	// mux.HandleFunc("/api/habits/{id}", handlers.UpdateHabitHandler)
	// mux.HandleFunc("/api/habits/{id}", handlers.DeleteHabitHandler)

	server := &http.Server{
		Addr:    ":3000",
		Handler: mux,
	}

	log.Println("Server started on :3000")
	if err := server.ListenAndServe(); err != nil {
		log.Fatal(err)
	}

}
