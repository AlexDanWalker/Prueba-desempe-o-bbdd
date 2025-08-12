CREATE DATABASE IF NOT EXISTS agencia_viajes;
USE agencia_viajes;

CREATE TABLE cliente (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    correo VARCHAR(100),
    telefono VARCHAR(20)
);

CREATE TABLE paquete (
    id_paquete INT PRIMARY KEY AUTO_INCREMENT,
    destino VARCHAR(100),
    precio DECIMAL(10,2),
    duracion_dias INT
);

CREATE TABLE reserva (
    id_reserva INT PRIMARY KEY AUTO_INCREMENT,
    fecha_reserva DATE,
    id_cliente INT,
    id_paquete INT,
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_paquete) REFERENCES paquete(id_paquete)
);
