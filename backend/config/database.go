package config

import (
	"fmt"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	dsn := "host=postgres user=todo_user password=todo_pass dbname=todo_db port=5432 sslmode=disable"

	database, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		panic("Veritabanina baglanilamadi!")
	}

	DB = database

	fmt.Println("PostgreSQL baglantisi basarili!")
}