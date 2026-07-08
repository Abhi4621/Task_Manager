CREATE DATABASE IF NOT EXISTS TaskManagerDB;
USE TaskManagerDB;

CREATE TABLE IF NOT EXISTS tasks (
    task_id VARCHAR(50) PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    task_title VARCHAR(50) NOT NULL,
    completed BOOLEAN NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tasks (task_id, employee_name, task_title, completed) 
VALUES 
('TSK-001', 'Abhi Pandey', 'task1', TRUE),
('TSK-002', 'Anjali Singh', 'task2', FALSE);