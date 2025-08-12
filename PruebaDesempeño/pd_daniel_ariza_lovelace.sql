CREATE DATABASE IF NOT EXISTS pd_daniel_ariza_lovelace;
use pd_daniel_ariza_lovelace;

create table clients (
    clientId INT PRIMARY KEY UNIQUE,
    clientName VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_Number INT NOT NULL UNIQUE,
    client_Adress VARCHAR(100) NOT NULL
);

CREATE TABLE transactions (
    transactionId INT AUTO_INCREMENT PRIMARY KEY,
    transactionDate DATE NOT NULL,
    transactionAmount INT NOT NULL CHECK (transactionAmount > 0),
    transactionStatus VARCHAR(20) NOT NULL,
    clientId INT,
    FOREIGN KEY(clientId) REFERENCES clients(clientId) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE platforms (
    platformId INT PRIMARY KEY,
    platformName varchar (20)
);

CREATE TABLE bills (
    billId INT PRIMARY KEY,
    billingPeriod DATE NOT NULL,
    billedAmount INT NOT NULL CHECK (billedAmount > 0),
    amountPaid INT NOT NULL CHECK (amountPaid BETWEEN 0 AND 1000000),
    clientId  INT,
    transactionId INT,
    FOREIGN KEY (transactionId) REFERENCES transactions(transactionId) ON DELETE CASCADE ON UPDATE CASCADE ,
    FOREIGN KEY (clientId) REFERENCES clients(clientId) ON DELETE CASCADE ON UPDATE CASCADE,
    UNIQUE (transactionId, clientId)
);

LOAD DATA INFILE '/home/alexdwalker/Documentos/Daniel/Base de datos 4M/PruebaDesempeño/clients.csv'
INTO TABLE clients
FIELDS TERMINATED BY ','
ENCLOSED BY '"'
LINES TERMINATED BY '\n'
IGNORE 1 LINES;



