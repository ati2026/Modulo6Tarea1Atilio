API REST de Estudiantes con Node.js y Express.js

Descripción



Este proyecto consiste en la construcción de una API REST utilizando Node.js y Express.js para gestionar una lista de estudiantes almacenada en memoria mediante un array de JavaScript (sin utilizar base de datos).



La API permite realizar operaciones CRUD (Create, Read, Update y Delete) sobre los estudiantes y responde en formato JSON utilizando los códigos de estado HTTP adecuados.



Objetivos

Implementar un servidor Express.js.

Gestionar información de estudiantes utilizando un array de JavaScript.

Implementar los métodos HTTP:

GET

POST

PUT

DELETE

Devolver respuestas JSON.

Utilizar códigos de estado HTTP apropiados.

Datos de los Estudiantes



Los estudiantes provienen del archivo Excel Lista de Estudiantes.xlsx.



Ejemplo de datos:



ID	Nombre	Correo	Nota

1	Alejandro García	alejandro.garcia@email.com	8.5

2	Beatriz López	b.lopez99@email.com	9.2

3	Carlos Mendoza	mendoza.carlos@email.com	7.8

Requisitos Previos



Antes de comenzar, asegúrate de tener instalado:



Node.js

npm

Visual Studio Code (opcional)



Verificar instalación:



node -v

npm -v

Paso 1: Crear el Proyecto



Crear la carpeta del proyecto:



mkdir api-estudiantes

cd api-estudiantes



Inicializar Node.js:



npm init -y



Se generará automáticamente el archivo:



package.json

Paso 2: Instalar Express



Instalar la dependencia Express:



npm install express

Paso 3: Estructura del Proyecto

api-estudiantes/

│

├── node\_modules/

├── package.json

├── package-lock.json

└── server.js

Paso 4: Crear el Servidor



Crear el archivo:



server.js



Agregar la configuración básica:



const express = require("express");



const app = express();

const PORT = 3000;



app.use(express.json());

Explicación

express() crea la aplicación.

PORT define el puerto del servidor.

express.json() permite recibir datos JSON desde el cliente.

Paso 5: Crear el Array de Estudiantes

let estudiantes = \[

&#x20; {

&#x20;   id: 1,

&#x20;   nombre: "Alejandro García",

&#x20;   correo: "alejandro.garcia@email.com",

&#x20;   nota: 8.5

&#x20; },

&#x20; {

&#x20;   id: 2,

&#x20;   nombre: "Beatriz López",

&#x20;   correo: "b.lopez99@email.com",

&#x20;   nota: 9.2

&#x20; },

&#x20; {

&#x20;   id: 3,

&#x20;   nombre: "Carlos Mendoza",

&#x20;   correo: "mendoza.carlos@email.com",

&#x20;   nota: 7.8

&#x20; }

];

Paso 6: Implementar GET

Obtener todos los estudiantes

app.get("/estudiantes", (req, res) => {

&#x20; res.status(200).json(estudiantes);

});

Prueba

GET http://localhost:3000/estudiantes

Respuesta

\[

&#x20; {

&#x20;   "id": 1,

&#x20;   "nombre": "Alejandro García",

&#x20;   "correo": "alejandro.garcia@email.com",

&#x20;   "nota": 8.5

&#x20; }

]

Obtener estudiante por ID

app.get("/estudiantes/:id", (req, res) => {



&#x20; const id = parseInt(req.params.id);



&#x20; const estudiante = estudiantes.find(

&#x20;   estudiante => estudiante.id === id

&#x20; );



&#x20; if (!estudiante) {

&#x20;   return res.status(404).json({

&#x20;     mensaje: "Estudiante no encontrado"

&#x20;   });

&#x20; }



&#x20; res.status(200).json(estudiante);



});

Paso 7: Implementar POST



Agregar un estudiante nuevo.



app.post("/estudiantes", (req, res) => {



&#x20; const { nombre, correo, nota } = req.body;



&#x20; if (!nombre || !correo || nota === undefined) {

&#x20;   return res.status(400).json({

&#x20;     mensaje: "Todos los campos son obligatorios"

&#x20;   });

&#x20; }



&#x20; const nuevoEstudiante = {

&#x20;   id: estudiantes.length + 1,

&#x20;   nombre,

&#x20;   correo,

&#x20;   nota

&#x20; };



&#x20; estudiantes.push(nuevoEstudiante);



&#x20; res.status(201).json({

&#x20;   mensaje: "Estudiante agregado correctamente",

&#x20;   estudiante: nuevoEstudiante

&#x20; });



});

Ejemplo de Body

{

&#x20; "nombre": "Juan Pérez",

&#x20; "correo": "juan@email.com",

&#x20; "nota": 9.5

}

Paso 8: Implementar PUT



Actualizar un estudiante existente.



app.put("/estudiantes/:id", (req, res) => {



&#x20; const id = parseInt(req.params.id);



&#x20; const estudiante = estudiantes.find(

&#x20;   estudiante => estudiante.id === id

&#x20; );



&#x20; if (!estudiante) {

&#x20;   return res.status(404).json({

&#x20;     mensaje: "Estudiante no encontrado"

&#x20;   });

&#x20; }



&#x20; const { nombre, correo, nota } = req.body;



&#x20; estudiante.nombre = nombre || estudiante.nombre;

&#x20; estudiante.correo = correo || estudiante.correo;

&#x20; estudiante.nota = nota ?? estudiante.nota;



&#x20; res.status(200).json({

&#x20;   mensaje: "Estudiante actualizado",

&#x20;   estudiante

&#x20; });



});

Ejemplo

{

&#x20; "nota": 10

}

Paso 9: Implementar DELETE



Eliminar un estudiante.



app.delete("/estudiantes/:id", (req, res) => {



&#x20; const id = parseInt(req.params.id);



&#x20; const indice = estudiantes.findIndex(

&#x20;   estudiante => estudiante.id === id

&#x20; );



&#x20; if (indice === -1) {

&#x20;   return res.status(404).json({

&#x20;     mensaje: "Estudiante no encontrado"

&#x20;   });

&#x20; }



&#x20; estudiantes.splice(indice, 1);



&#x20; res.status(200).json({

&#x20;   mensaje: "Estudiante eliminado correctamente"

&#x20; });



});

Paso 10: Iniciar el Servidor



Agregar al final del archivo:



app.listen(PORT, () => {

&#x20; console.log(`Servidor ejecutándose en el puerto ${PORT}`);

});



Ejecutar:



node server.js



Resultado esperado:



Servidor ejecutándose en el puerto 3000

Pruebas de la API

GET

GET http://localhost:3000/estudiantes

GET por ID

GET http://localhost:3000/estudiantes/1

POST

POST http://localhost:3000/estudiantes



Body:



{

&#x20; "nombre": "Ana López",

&#x20; "correo": "ana@email.com",

&#x20; "nota": 9.8

}

PUT

PUT http://localhost:3000/estudiantes/1



Body:



{

&#x20; "nota": 10

}

DELETE

DELETE http://localhost:3000/estudiantes/1

Códigos HTTP Utilizados

Código	Descripción

200	Operación exitosa

201	Recurso creado correctamente

400	Datos inválidos enviados por el cliente

404	Recurso no encontrado

500	Error interno del servidor

Conclusiones



Este proyecto demuestra la implementación de una API REST básica utilizando Node.js y Express.js sin necesidad de una base de datos. Los datos son almacenados temporalmente en un array de JavaScript, permitiendo comprender los fundamentos de las operaciones CRUD, el manejo de rutas, las respuestas JSON y el uso adecuado de los códigos de estado HTTP.

