package models

import "time"

type TodoStatus string

const (
	TodoPending    TodoStatus = "pending"
	TodoInProgress TodoStatus = "in_progress"
	TodoDone       TodoStatus = "done"
)

var TodoStatuses = []TodoStatus{TodoPending, TodoInProgress, TodoDone}

type Todo struct {
	ID        int64      `json:"id"`
	Value     string     `json:"value"`
	Status    TodoStatus `json:"status" db:",default"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}
