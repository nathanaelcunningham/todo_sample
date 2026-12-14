package todos

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type NewTodo struct {
	Value string `json:"value"`
}

func (f *NewTodo) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Value, rule.Required, rule.Max(255)),
	)
}

type TodoStatusChange struct {
	Status models.TodoStatus `json:"status"`
}

func (f *TodoStatusChange) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.Required, rule.In(models.TodoStatuses...)),
	)
}

func Index(r *web.Request) *web.Response {
	todos, err := model.Query[models.Todo]().OrderByDesc("id").Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Todos/Index", inertia.Props{
		"todos":    todos,
		"statuses": models.TodoStatuses,
	})
}

func Store(r *web.Request) *web.Response {
	form, err := r.Validate[NewTodo]()
	if err != nil {
		return web.Fail(err)
	}

	todo := models.Todo{Value: form.Value}
	if err := model.Create(r, &todo); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("todos.index")
}

func Update(r *web.Request) *web.Response {
	todo, err := model.FromRoute[models.Todo](r, "todo")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[TodoStatusChange]()
	if err != nil {
		return web.Fail(err)
	}

	todo.Status = form.Status
	if err := model.Save(r, &todo); err != nil {
		return web.Fail(err)
	}

	return web.RedirectRoute("todos.index")
}
