import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());
 
app.listen(PORT, () => {
  console.log(`Servidor esta corriendo en http://localhost:${PORT}`);
});

const estudiantes = [
  { id: 1, nombre: "Alejandro García", correoElectronico: "alejandro.garcia@email.com", nota: 8.5 },
  { id: 2,nombre: "Beatriz López", correoElectronico: "b.lopez99@email.com", nota: 9.2 },
  { id: 3,nombre: "Carlos Mendoza", correoElectronico: "mendoza.carlos@email.com", nota: 7.8 },
  { id: 4, nombre: "Diana Martínez", correoElectronico: "diana.mtz@email.com", nota: 9.5 },
  { id: 5, nombre: "Eduardo Torres", correoElectronico: "e.torres.edu@email.com", nota: 6.4 },
  { id: 6, nombre: "Fernanda Ruiz", correoElectronico: "fer.ruiz.v@email.com", nota: 8.8 },
  { id: 7, nombre: "Gabriel Soto", correoElectronico: "g.soto_prof@email.com", nota: 7.3 },
  { id: 8, nombre: "Helena Castro", correoElectronico: "helena.castro@email.com", nota: 4.1 },
  { id: 9, nombre: "Iván Delgado", correoElectronico: "delgado.ivan@email.com", nota: 8.2 },
  { id: 10, nombre: "Julia Ortega", correoElectronico: "j.ortega.msn@email.com", nota: 9.7 },
  { id: 11, nombre: "Kevin Blanca", correoElectronico: "k.blanca88@email.com", nota: 5.0 },
  { id: 12, nombre: "Laura Méndez", correoElectronico: "laura.mendez@email.com", nota: 8.9 },
  { id: 13, nombre: "Mario Silva", correoElectronico: "silva.mario@email.com", nota: 7.5 },
  { id: 14, nombre: "Natalia Ríos", correoElectronico: "n.rios.academia@email.com", nota: 9.3 },
  { id: 15, nombre: "Oscar Peña", correoElectronico: "oscar.pena@email.com", nota: 3.5 },
  { id: 16, nombre: "Patricia Luna", correoElectronico: "p.luna.vance@email.com", nota: 8.6 },
  { id: 17, nombre: "Quique Jara", correoElectronico: "quique.jara@email.com", nota: 7.0 },
  { id: 18, nombre: "Rosa Valdés", correoElectronico: "r.valdes.g@email.com", nota: 9.4 },
  { id: 19, nombre: "Sergio Pardo", correoElectronico: "sergio.pardo@email.com", nota: 6.8 },
  { id: 20, nombre: "Teresa Vega", correoElectronico: "t.vega.solis@email.com", nota: 9.0 }
];

//GET /estudiantes
// GET TODOS
app.get("/estudiantes", (req, res) => {
  res.json(estudiantes);
});

// GET
app.get("/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const estudiante = estudiantes.find(e => e.id === id);

  if (!estudiante) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }

  res.json(estudiante);
});