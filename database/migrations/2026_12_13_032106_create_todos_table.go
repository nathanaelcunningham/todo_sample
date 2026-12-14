package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createTodosTable(ctx context.Context) error {
	return schema.Create(ctx, "todos", func(table *schema.Blueprint) {
		table.ID()
		table.String("value")
		table.Enum("status", "pending", "in_progress", "done").Default("pending")
		table.Timestamps()
	})
}
