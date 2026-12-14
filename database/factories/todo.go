package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Todo = factory.New(func(fake *factory.Faker) models.Todo {
	return models.Todo{
		Value:  fake.Sentence(),
		Status: models.TodoPending,
	}
})
