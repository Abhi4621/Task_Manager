# Task Management System

A lightweight, full-stack web application designed for managing employee tasks. The project features a responsive web interface built with modern frontend standards and leverages an asynchronous API communication layer to interface with a relational database model.

## Project Structure

```text
├── index.html     # Main user interface layout
├── style.css      # UI component stylesheet
├── app.js         # Frontend controller and API transmission layer
└── schema.sql     # Relational database table definitions


Features
Dynamic Task Form: Captures specific attributes including Task ID, Employee Name, Task Title, and Completion Status.

Data Validation: Form controls ensure full structural integrity constraints are met prior to submittal.

Decoupled Architecture: Follows a standard client-server architecture pattern where the client interface interacts with data brokers via asynchronous HTTP payloads.

Relational Data Model: Fully designed SQL schema setup configured for tracking core entity fields.

Database Schema
The database layer runs on a structured relational model defined in schema.sql. It establishes the target schema matrix for persistent storage.

SQL
CREATE DATABASE IF NOT EXISTS TaskManagerDB;
USE TaskManagerDB;

CREATE TABLE IF NOT EXISTS tasks (
    task_id VARCHAR(50) PRIMARY KEY,
    employee_name VARCHAR(100) NOT NULL,
    task_title VARCHAR(50) NOT NULL,
    completed BOOLEAN NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Technology Stack
Frontend: HTML5, CSS3 (Flexbox/Grid), JavaScript (ES6 Fetch API)

Database Layer: SQL (Structured Query Language)

Installation & Setup
Clone the Repository:

Bash
git clone [https://github.com/Abhi4621/Task_Manager.git](https://github.com/Abhi4621/Task_Manager.git)
cd Task_Manager
Database Initialization:
Import the schema.sql file into your relational database management server instance to instantiate the primary table configuration structure.

Run the Application:
Serve the index.html file using a local development server (such as the VS Code Live Server extension) to open the interface inside your web browser.
