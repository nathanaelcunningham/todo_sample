package feature_test

import (
	"net/url"
	"strconv"
	"testing"

	"go.laravel.com/db"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestTheTodosPageListsTodos(t *testing.T) {
	client := tests.New(t)
	client.Create(factories.Todo)

	client.Get("/todos").AssertOK().AssertInertia("Todos/Index")
}

func TestTodosCanBeCreatedAsPending(t *testing.T) {
	client := tests.New(t)

	client.Post("/todos", url.Values{"value": {"Buy milk"}}).AssertRedirect("/todos")

	client.AssertDatabaseHas("todos", db.Values{"value": "Buy milk", "status": models.TodoPending})
}

func TestTodosRequireAValue(t *testing.T) {
	client := tests.New(t)

	client.Post("/todos", url.Values{"value": {""}}).AssertInvalid("value")

	client.AssertDatabaseCount("todos", 0)
}

func TestTodoStatusCanBeChanged(t *testing.T) {
	client := tests.New(t)
	todo := client.Create(factories.Todo)

	client.Patch("/todos/"+strconv.FormatInt(todo.ID, 10), url.Values{"status": {"done"}}).AssertRedirect("/todos")

	client.AssertDatabaseHas("todos", db.Values{"id": todo.ID, "status": models.TodoDone})
}

func TestTodoStatusMustBeKnown(t *testing.T) {
	client := tests.New(t)
	todo := client.Create(factories.Todo)

	client.Patch("/todos/"+strconv.FormatInt(todo.ID, 10), url.Values{"status": {"archived"}}).AssertInvalid("status")

	client.AssertDatabaseHas("todos", db.Values{"id": todo.ID, "status": models.TodoPending})
}
