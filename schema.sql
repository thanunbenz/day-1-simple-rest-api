-- Create database
CREATE DATABASE expressJsDb;

-- Connect to database
\c expressJsDb

-- Create todo table
CREATE TABLE todo (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX idx_todo_created_at ON todo(created_at DESC);

-- Insert sample data (optional)
INSERT INTO todo (name) VALUES
    ('Learn Express.js'),
    ('Build REST API'),
    ('Practice PostgreSQL');

-- Verify table creation
SELECT * FROM todo;
