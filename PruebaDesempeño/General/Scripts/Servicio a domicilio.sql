CREATE DATABASE IF NOT EXISTS servicio_domicilio;
USE servicio_domicilio;

CREATE TABLE cliente (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    direccion VARCHAR(200),
    telefono VARCHAR(20)
);

CREATE TABLE repartidor (
    id_repartidor INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    vehiculo VARCHAR(50)
);

CREATE TABLE pedido (
    id_pedido INT PRIMARY KEY AUTO_INCREMENT,
    fecha DATETIME,
    total DECIMAL(10,2),
    id_cliente INT,
    id_repartidor INT,
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_repartidor) REFERENCES repartidor(id_repartidor)
);
