CREATE TABLE terceros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tipo_persona ENUM('NATURAL','JURIDICA') NOT NULL,
  nombres VARCHAR(100),
  apellidos VARCHAR(100),
  razon_social VARCHAR(150),
  tipo_identificacion ENUM('CC','CE','TI','NIT') NOT NULL,
  identificacion VARCHAR(20) NOT NULL UNIQUE,
  telefono VARCHAR(20),
  correo VARCHAR(100),
  direccion VARCHAR(150),
  estado ENUM('ACTIVO','INACTIVO') DEFAULT 'ACTIVO',
  fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sedes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tercero_id INT NOT NULL,
  nombre_sede VARCHAR(100) NOT NULL,
  direccion VARCHAR(150),
  telefono VARCHAR(20),
  estado ENUM('ACTIVO','INACTIVO') DEFAULT 'ACTIVO',
  FOREIGN KEY (tercero_id) REFERENCES terceros(id)
);