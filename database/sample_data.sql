INSERT INTO AUTHOR (name, address, email) VALUES
('J.K. Rowling', 'UK', 'jkrowling@email.com'),
('George Orwell', 'India', 'orwell@email.com');

INSERT INTO PUBLISHER (name, address, email) VALUES
('Bloomsbury', 'London', 'bloomsbury@email.com'),
('Penguin', 'New York', 'penguin@email.com');

INSERT INTO STUDENT (name, address, email) VALUES
('Alice', 'Kathmandu', 'alice@email.com'),
('Bob', 'Lalitpur', 'bob@email.com');

INSERT INTO EMPLOYEE (name, address, email) VALUES
('John', 'Bhaktapur', 'john@email.com'),
('Sara', 'Pokhara', 'sara@email.com');

INSERT INTO BOOK (name, page_count, isbn, publisher_id, student_id, employee_id)
VALUES ('Harry Potter', 350, 'HP12345', 1, 1, 1),
       ('1984', 200, 'OR1984', 2, 2, 2);

INSERT INTO BOOK_AUTHOR (book_id, author_id) VALUES
(1, 1),
(2, 2);
