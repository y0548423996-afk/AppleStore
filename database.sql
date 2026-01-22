USE master;
GO
CREATE DATABASE apple COLLATE hebrew_100_ci_as;
GO
USE apple;
GO

select *from  Categories
select * from Colors
select * from Products
select * from ProductColors
select * from Customers
select * from Purchases
select * from PurchaseDetails
--drop DATABASE apple
-- טבלת Categories
CREATE TABLE Categories (
    CategoryID INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(50) NOT NULL
);

-- טבלת Colors (רשימת צבעים כללית)
CREATE TABLE Colors (
    ColorID INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(50) NOT NULL
);

-- טבלת Products (מוצרים כלליים)
CREATE TABLE Products (
    ProductID INT PRIMARY KEY IDENTITY(1,1),
    CategoryID INT NOT NULL,
    model NVARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description NVARCHAR(255),
    imageURL NVARCHAR(255),
    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID)
);
alter table products
add column image_code varchar null
select * from Products
CREATE TABLE ProductColors (
    ProductColorID INT IDENTITY(1,1) PRIMARY KEY,
    ProductID INT NOT NULL,
    ColorID INT NOT NULL,
	model NVARCHAR(30)not null,
    imageURL NVARCHAR(300) NOT NULL,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
    FOREIGN KEY (ColorID) REFERENCES Colors(ColorID)
);

select * from Customers

-- טבלת Customers
CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    Phone NVARCHAR(20),
    Email NVARCHAR(100),
    BirthDate DATE
    );

-- טבלת Purchases
CREATE TABLE Purchases (
    PurchaseID INT PRIMARY KEY IDENTITY(1,1),
    CustomerID INT NOT NULL,
    Date DATE,
    TotalAmount DECIMAL(10,2),
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);
select * from Purchases
select * from PurchaseDetails

-- טבלת PurchaseDetails
CREATE TABLE PurchaseDetails (
    DetailID INT PRIMARY KEY IDENTITY(1,1),
    PurchaseID INT NOT NULL,
    ProductID INT NOT NULL,
    Quantity INT,
    FOREIGN KEY (PurchaseID) REFERENCES Purchases(PurchaseID),
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
);
---------------------------------------------------------------------------------טבלאות
INSERT INTO Colors (Name) VALUES
('Black'),
('Silver'),
('Gray'),
('White'),
('Pink'),
('Gold'),
('Yellow'),
('Green'),
('Purple'),
('Light Blue'),
('Blue'),
('orange'),
('Red');
INSERT INTO Categories (Name) VALUES
('iPad'),
('iPhone'),
('Mac');

INSERT INTO Products (CategoryID, model, price, description, imageURL)
VALUES
(3, 'MacBook Air 15', 5200, 'Light laptop.', 'assets/images/מחשב-1 (4).jpg',3),
(3, 'MacBook Air 15', 5200, 'Light laptop.', 'assets/images/מחשב-1 (4).jpg',6),
(3, 'MacBook Air 15', 5200, 'Light laptop.', 'assets/images/מחשב-1 (4).jpg',2),
(3, 'MacBook Air 15', 5200, 'Light laptop.', 'assets/images/מחשב-1 (4).jpg',5),


(2, 'iPhone 15', 3300, 'Smooth device.', 'assets/images/אייפון-2 (2).jpg',2),
(2, 'iPhone 15', 3300, 'Smooth device.', 'assets/images/אייפון-2 (2).jpg',7),
(2, 'iPhone 15', 3300, 'Smooth device.', 'assets/images/אייפון-2 (2).jpg',5),
(2, 'iPhone 15', 3300, 'Smooth device.', 'assets/images/אייפון-2 (2).jpg',8),


(1, 'iPad A16', 2600, 'Strong tablet.', 'assets/images/אייפד-3 (1).jpg',5),
(1, 'iPad A16', 2600, 'Strong tablet.', 'assets/images/אייפד-3 (1).jpg',2),
(1, 'iPad A16', 2600, 'Strong tablet.', 'assets/images/אייפד-3 (1).jpg',11),
(1, 'iPad A16', 2600, 'Strong tablet.', 'assets/images/אייפד-3 (1).jpg',7),


(3, 'MacBook M4', 6200, 'Strong laptop.', 'assets/images/מחשב-2 (1).jpg',8),
(3, 'MacBook M4', 6200, 'Strong laptop.', 'assets/images/מחשב-2 (1).jpg',5),
(3, 'MacBook M4', 6200, 'Strong laptop.', 'assets/images/מחשב-2 (1).jpg',10),
(3, 'MacBook M4', 6200, 'Strong laptop.', 'assets/images/מחשב-2 (1).jpg',3),


(2, 'iPhone 17', 4200, 'Next gen.', 'assets/images/אייפון-3 (7).jpg',8),
(2, 'iPhone 17', 4200, 'Next gen.', 'assets/images/אייפון-3 (7).jpg',10),
(2, 'iPhone 17', 4200, 'Next gen.', 'assets/images/אייפון-3 (7).jpg',2),
(2, 'iPhone 17', 4200, 'Next gen.', 'assets/images/אייפון-3 (7).jpg',9),


(1, 'iPad Air 5', 2300, 'Light and strong.', 'assets/images/אייפד-1 (1).jpg',11),
(1, 'iPad Air 5', 2300, 'Light and strong.', 'assets/images/אייפד-1 (1).jpg',9),
(1, 'iPad Air 5', 2300, 'Light and strong.', 'assets/images/אייפד-1 (1).jpg',3),
(1, 'iPad Air 5', 2300, 'Light and strong.', 'assets/images/אייפד-1 (1).jpg',12),


(3, 'All-in-One', 4500, 'All-in-one PC.', 'assets/images/מחשב-3 (3).jpg',7),
(3, 'All-in-One', 4500, 'All-in-one PC.', 'assets/images/מחשב-3 (3).jpg',5),
(3, 'All-in-One', 4500, 'All-in-one PC.', 'assets/images/מחשב-3 (3).jpg',8),
(3, 'All-in-One', 4500, 'All-in-one PC.', 'assets/images/מחשב-3 (3).jpg',10),


(2, 'iPhone 14', 2800, 'Fast phone.', 'assets/images/אייפון-1 (1).jpg',9),
(2, 'iPhone 14', 2800, 'Fast phone.', 'assets/images/אייפון-1 (1).jpg',4),
(2, 'iPhone 14', 2800, 'Fast phone.', 'assets/images/אייפון-1 (1).jpg',13),
(2, 'iPhone 14', 2800, 'Fast phone.', 'assets/images/אייפון-1 (1).jpg',1),


(3, 'MacBook Air M3', 4100, 'Light, fast, elegant.', 'assets/images/מחשב-4 (6).jpg',4),
(3, 'MacBook Air M3', 4100, 'Light, fast, elegant.', 'assets/images/מחשב-4 (6).jpg',2),
(3, 'MacBook Air M3', 4100, 'Light, fast, elegant.', 'assets/images/מחשב-4 (6).jpg',1),
(3, 'MacBook Air M3', 4100, 'Light, fast, elegant.', 'assets/images/מחשב-4 (6).jpg',5),


(1, 'iPad mini 6', 2000, 'Compact tablet.', 'assets/images/אייפד-2 (1).jpg',9),
(1, 'iPad mini 6', 2000, 'Compact tablet.', 'assets/images/אייפד-2 (1).jpg',1),
(1, 'iPad mini 6', 2000, 'Compact tablet.', 'assets/images/אייפד-2 (1).jpg',5),
(1, 'iPad mini 6', 2000, 'Compact tablet.', 'assets/images/אייפד-2 (1).jpg',4);




-- Model: MacBook Air 15
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(1, 3, 'MacBook Air 15', 'assets/images/מחשב-1 (4).jpg'),
(2, 6, 'MacBook Air 15', 'assets/images/מחשב-1 (2).jpg'),
(3, 2, 'MacBook Air 15', 'assets/images/מחשב-1 (1).jpg'),
(4, 5, 'MacBook Air 15', 'assets/images/מחשב-1 (5).jpg');


-- Model: iPhone 15
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(5, 2, 'iPhone 15', 'assets/images/אייפון-2 (2).jpg'),
(6, 7, 'iPhone 15', 'assets/images/אייפון-2 (4).jpg'),
(7, 5, 'iPhone 15', 'assets/images/אייפון-2 (5).jpg'),
(8, 8, 'iPhone 15', 'assets/images/אייפון-2 (6).jpg');


-- Model: iPad A16
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(9, 5, 'iPad A16', 'assets/images/אייפד-3 (1).jpg'),
(10, 2, 'iPad A16', 'assets/images/אייפד-3 (3).jpg'),
(11, 11, 'iPad A16', 'assets/images/אייפד-3 (4).jpg'),
(12, 7, 'iPad A16', 'assets/images/אייפד-3 (5).jpg');


-- Model: MacBook M4
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(13, 8, 'MacBook M4', 'assets/images/מחשב-2 (1).jpg'),
(14, 5, 'MacBook M4', 'assets/images/מחשב-2 (2).jpg'),
(15, 10, 'MacBook M4', 'assets/images/מחשב-2 (3).jpg'),
(16, 3, 'MacBook M4', 'assets/images/מחשב-2 (4).jpg');


-- Model: iPhone 17
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(17, 8, 'iPhone 17', 'assets/images/אייפון-3 (7).jpg'),
(18, 10, 'iPhone 17', 'assets/images/אייפון-3 (6).jpg'),
(19, 2, 'iPhone 17', 'assets/images/אייפון-3 (4).jpg'),
(20, 9, 'iPhone 17', 'assets/images/אייפון-3 (9).jpg');


-- Model: iPad Air 5
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(21, 11, 'iPad Air 5', 'assets/images/אייפד-1 (1).jpg'),
(22, 9,  'iPad Air 5', 'assets/images/אייפד-1 (2).jpg'),
(23, 3,  'iPad Air 5', 'assets/images/אייפד-1 (3).jpg'),
(24, 12, 'iPad Air 5', 'assets/images/אייפד-1 (4).jpg');


-- Model: All-in-One
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(25, 7,  'All-in-One', 'assets/images/מחשב-3 (3).jpg'),
(26, 5,  'All-in-One', 'assets/images/מחשב-3 (4).jpg'),
(27, 8,  'All-in-One', 'assets/images/מחשב-3 (5).jpg'),
(28, 10, 'All-in-One', 'assets/images/מחשב-3 (6).jpg');


-- Model: iPhone 14
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(29, 9,  'iPhone 14', 'assets/images/אייפון-1 (1).jpg'),
(30, 4,  'iPhone 14', 'assets/images/אייפון-1 (5).jpg'),
(31, 13, 'iPhone 14', 'assets/images/אייפון-1 (6).jpg'),
(32, 1,  'iPhone 14', 'assets/images/אייפון-1 (7).jpg');


-- Model: MacBook Air M3
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(33, 4, 'MacBook Air M3', 'assets/images/מחשב-4 (6).jpg'),
(34, 2, 'MacBook Air M3', 'assets/images/מחשב-4 (7).jpg'),
(35, 1, 'MacBook Air M3', 'assets/images/מחשב-4 (9).jpg'),
(36, 5, 'MacBook Air M3', 'assets/images/מחשב-4 (8).jpg');


-- Model: iPad mini 6
INSERT INTO ProductColors (ProductID, ColorID, model, imageURL)
VALUES
(37, 9, 'iPad mini 6', 'assets/images/אייפד-2 (1).jpg'),
(38, 1, 'iPad mini 6', 'assets/images/אייפד-2 (2).jpg'),
(39, 5, 'iPad mini 6', 'assets/images/אייפד-2 (3).jpg'),
(40, 4, 'iPad mini 6', 'assets/images/אייפד-2 (4).jpg');





-------------------------------------------------------------------------------------------
-- הוספת השדה בלבד
ALTER TABLE PurchaseDetails
ADD ColorID INT;

-- אם רוצים גם לקשר אותו לטבלת Colors
ALTER TABLE PurchaseDetails
ADD CONSTRAINT FK_PurchaseDetails_ColorID
FOREIGN KEY (ColorID) REFERENCES Colors(ColorID);


ALTER TABLE products
ADD ColorID INT;

-- אם רוצים גם לקשר אותו לטבלת Colors
ALTER TABLE products
ADD CONSTRAINT FK_products_ColorID
FOREIGN KEY (ColorID) REFERENCES Colors(ColorID);



select * from pROduCtS

-- MacBook Air 15
UPDATE Products SET ColorID = 3 WHERE ProductID = 1;
UPDATE Products SET ColorID = 6 WHERE ProductID = 2;
UPDATE Products SET ColorID = 2 WHERE ProductID = 3;
UPDATE Products SET ColorID = 5 WHERE ProductID = 4;

-- iPhone 15
UPDATE Products SET ColorID = 2 WHERE ProductID = 5;
UPDATE Products SET ColorID = 7 WHERE ProductID = 6;
UPDATE Products SET ColorID = 5 WHERE ProductID = 7;
UPDATE Products SET ColorID = 8 WHERE ProductID = 8;

-- iPad A16
UPDATE Products SET ColorID = 5 WHERE ProductID = 9;
UPDATE Products SET ColorID = 2 WHERE ProductID = 10;
UPDATE Products SET ColorID = 11 WHERE ProductID = 11;
UPDATE Products SET ColorID = 7 WHERE ProductID = 12;

-- MacBook M4
UPDATE Products SET ColorID = 8 WHERE ProductID = 13;
UPDATE Products SET ColorID = 5 WHERE ProductID = 14;
UPDATE Products SET ColorID = 10 WHERE ProductID = 15;
UPDATE Products SET ColorID = 3 WHERE ProductID = 16;

-- iPhone 17
UPDATE Products SET ColorID = 8 WHERE ProductID = 17;
UPDATE Products SET ColorID = 10 WHERE ProductID = 18;
UPDATE Products SET ColorID = 2 WHERE ProductID = 19;
UPDATE Products SET ColorID = 9 WHERE ProductID = 20;

-- iPad Air 5
UPDATE Products SET ColorID = 11 WHERE ProductID = 21;
UPDATE Products SET ColorID = 9 WHERE ProductID = 22;
UPDATE Products SET ColorID = 3 WHERE ProductID = 23;
UPDATE Products SET ColorID = 12 WHERE ProductID = 24;

-- All-in-One
UPDATE Products SET ColorID = 7 WHERE ProductID = 25;
UPDATE Products SET ColorID = 5 WHERE ProductID = 26;
UPDATE Products SET ColorID = 8 WHERE ProductID = 27;
UPDATE Products SET ColorID = 10 WHERE ProductID = 28;

-- iPhone 14
UPDATE Products SET ColorID = 9 WHERE ProductID = 29;
UPDATE Products SET ColorID = 4 WHERE ProductID = 30;
UPDATE Products SET ColorID = 13 WHERE ProductID = 31;
UPDATE Products SET ColorID = 1 WHERE ProductID = 32;

-- MacBook Air M3
UPDATE Products SET ColorID = 4 WHERE ProductID = 33;
UPDATE Products SET ColorID = 2 WHERE ProductID = 34;
UPDATE Products SET ColorID = 1 WHERE ProductID = 35;
UPDATE Products SET ColorID = 5 WHERE ProductID = 36;

-- iPad mini 6
UPDATE Products SET ColorID = 9 WHERE ProductID = 37;
UPDATE Products SET ColorID = 1 WHERE ProductID = 38;
UPDATE Products SET ColorID = 5 WHERE ProductID = 39;
UPDATE Products SET ColorID = 4 WHERE ProductID = 40;













-- MacBook Air 15
UPDATE Products SET imageURL = 'assets/images/מחשב-1 (4).jpg' WHERE ProductID = 1;
UPDATE Products SET imageURL = 'assets/images/מחשב-1 (2).jpg' WHERE ProductID = 2;
UPDATE Products SET imageURL = 'assets/images/מחשב-1 (1).jpg' WHERE ProductID = 3;
UPDATE Products SET imageURL = 'assets/images/מחשב-1 (5).jpg' WHERE ProductID = 4;

-- iPhone 15
UPDATE Products SET imageURL = 'assets/images/אייפון-2 (2).jpg' WHERE ProductID = 5;
UPDATE Products SET imageURL = 'assets/images/אייפון-2 (4).jpg' WHERE ProductID = 6;
UPDATE Products SET imageURL = 'assets/images/אייפון-2 (5).jpg' WHERE ProductID = 7;
UPDATE Products SET imageURL = 'assets/images/אייפון-2 (6).jpg' WHERE ProductID = 8;

-- iPad A16
UPDATE Products SET imageURL = 'assets/images/אייפד-3 (1).jpg' WHERE ProductID = 9;
UPDATE Products SET imageURL = 'assets/images/אייפד-3 (3).jpg' WHERE ProductID = 10;
UPDATE Products SET imageURL = 'assets/images/אייפד-3 (4).jpg' WHERE ProductID = 11;
UPDATE Products SET imageURL = 'assets/images/אייפד-3 (5).jpg' WHERE ProductID = 12;

-- MacBook M4
UPDATE Products SET imageURL = 'assets/images/מחשב-2 (1).jpg' WHERE ProductID = 13;
UPDATE Products SET imageURL = 'assets/images/מחשב-2 (2).jpg' WHERE ProductID = 14;
UPDATE Products SET imageURL = 'assets/images/מחשב-2 (3).jpg' WHERE ProductID = 15;
UPDATE Products SET imageURL = 'assets/images/מחשב-2 (4).jpg' WHERE ProductID = 16;

-- iPhone 17
UPDATE Products SET imageURL = 'assets/images/אייפון-3 (7).jpg' WHERE ProductID = 17;
UPDATE Products SET imageURL = 'assets/images/אייפון-3 (6).jpg' WHERE ProductID = 18;
UPDATE Products SET imageURL = 'assets/images/אייפון-3 (4).jpg' WHERE ProductID = 19;
UPDATE Products SET imageURL = 'assets/images/אייפון-3 (9).jpg' WHERE ProductID = 20;

-- iPad Air 5
UPDATE Products SET imageURL = 'assets/images/אייפד-1 (1).jpg' WHERE ProductID = 21;
UPDATE Products SET imageURL = 'assets/images/אייפד-1 (2).jpg' WHERE ProductID = 22;
UPDATE Products SET imageURL = 'assets/images/אייפד-1 (3).jpg' WHERE ProductID = 23;
UPDATE Products SET imageURL = 'assets/images/אייפד-1 (4).jpg' WHERE ProductID = 24;

-- All-in-One
UPDATE Products SET imageURL = 'assets/images/מחשב-3 (3).jpg' WHERE ProductID = 25;
UPDATE Products SET imageURL = 'assets/images/מחשב-3 (4).jpg' WHERE ProductID = 26;
UPDATE Products SET imageURL = 'assets/images/מחשב-3 (5).jpg' WHERE ProductID = 27;
UPDATE Products SET imageURL = 'assets/images/מחשב-3 (6).jpg' WHERE ProductID = 28;

-- iPhone 14
UPDATE Products SET imageURL = 'assets/images/אייפון-1 (1).jpg' WHERE ProductID = 29;
UPDATE Products SET imageURL = 'assets/images/אייפון-1 (5).jpg' WHERE ProductID = 30;
UPDATE Products SET imageURL = 'assets/images/אייפון-1 (6).jpg' WHERE ProductID = 31;
UPDATE Products SET imageURL = 'assets/images/אייפון-1 (7).jpg' WHERE ProductID = 32;

-- MacBook Air M3
UPDATE Products SET imageURL = 'assets/images/מחשב-4 (6).jpg' WHERE ProductID = 33;
UPDATE Products SET imageURL = 'assets/images/מחשב-4 (7).jpg' WHERE ProductID = 34;
UPDATE Products SET imageURL = 'assets/images/מחשב-4 (9).jpg' WHERE ProductID = 35;
UPDATE Products SET imageURL = 'assets/images/מחשב-4 (8).jpg' WHERE ProductID = 36;

-- iPad mini 6
UPDATE Products SET imageURL = 'assets/images/אייפד-2 (1).jpg' WHERE ProductID = 37;
UPDATE Products SET imageURL = 'assets/images/אייפד-2 (2).jpg' WHERE ProductID = 38;
UPDATE Products SET imageURL = 'assets/images/אייפד-2 (3).jpg' WHERE ProductID = 39;
UPDATE Products SET imageURL = 'assets/images/אייפד-2 (4).jpg' WHERE ProductID = 40;

