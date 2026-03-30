// const express = require("express");

// const app = express();
// app.use(express.json());

// const rooms = [
//   { id: 1, name: 'Conference Room A', address: '123 Main St, City A', capacity: 20 },
//   { id: 2, name: 'Meeting Room B', address: '456 Elm St, City B', capacity: 15 },
//   { id: 3, name: 'Lecture Hall C', address: '789 Oak St, City C', capacity: 100 },
//   { id: 4, name: 'Workshop Room D', address: '101 Pine St, City D', capacity: 30 },
//   { id: 5, name: 'Seminar Room E', address: '202 Maple St, City E', capacity: 50 },
//   { id: 6, name: 'Training Room F', address: '303 Birch St, City F', capacity: 25 },
//   { id: 7, name: 'Boardroom G', address: '404 Cedar St, City G', capacity: 12 },
//   { id: 8, name: 'Auditorium H', address: '505 Spruce St, City H', capacity: 200 },
//   { id: 9, name: 'Classroom I', address: '606 Willow St, City I', capacity: 40 },
//   { id: 10, name: 'Discussion Room J', address: '707 Ash St, City J', capacity: 10 }
// ];

// app.get("/rooms", (req, res) => {
//   res.json({
//     success: true,
//     data: rooms
//   });
// });

// app.get("/rooms/:id", (req, res) => {
//   const roomId = Number(req.params.id);
//   const room = rooms.find(r => r.id === roomId);
//   if (!room) {
//     return res.status(404).json({
//       success: false,
//       message: 'Xona topilmadi'
//     });
//   }

//   res.json({
//     success: true,
//     data: room
//   });
// });

// app.post('/rooms', (req, res) => {
//   const { name, address, capacity } = req.body;

//   if (!name || !address || capacity === undefined) {
//     return res.status(400).json({
//       success: false,
//       message: 'Name, address va capacity majburiy'
//     });
//   }

//   const newId = rooms.length > 0 ? rooms[rooms.length - 1].id + 1 : 1;
//   const newRoom = { id: newId, name, address, capacity };
//   rooms.push(newRoom);

//   res.status(201).json({
//     success: true,
//     message: 'Xona yaratildi',
//     data: newRoom
//   });
// });

// app.patch('/rooms/:id', (req, res) => {
//   const roomId = Number(req.params.id);
//   const room = rooms.find(r => r.id === roomId);

//   if (!room) {
//     return res.status(404).json({
//       success: false,
//       message: 'Xona topilmadi'
//     });
//   }

//   const { name, address, capacity } = req.body;
//   room.name = name;
//   room.address = address;
//   room.capacity = capacity;

//   res.json({
//     success: true,
//     message: 'Xona yangilandi',
//     data: room
//   });
// });

// app.delete('/rooms/:id', (req, res) => {
//   const roomId = Number(req.params.id);
//   const index = rooms.findIndex(r => r.id === roomId);

//   if (index === -1) {
//     return res.status(404).json({
//       success: false,
//       message: 'Xona topilmadi'
//     });
//   }

//   const deletedRoom = rooms.splice(index, 1)[0];
//   res.json({
//     success: true,
//     message: 'Xona ochirildi',
//     data: deletedRoom
//   });
// });

// app.listen(3000, () => {
//   console.log('3000 - portda ishladi');
// });
// src/server.ts
import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';
import { testConnection } from './config/database';
import { runMigrations } from './config/migrations';
import userRoutes from './routes/user.route';  // Qo'shdik

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/users', userRoutes);  // Qo'shdik

app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'Server ishlayapti',
    timestamp: new Date().toISOString() 
  });
});

async function startServer() {
  try {
    await testConnection();
    await runMigrations();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server ${PORT}-portda ishga tushdi`);
      console.log(`📝 Health check: http://localhost:${PORT}/health`);
      console.log(`👤 Users API: http://localhost:${PORT}/api/users`);  // Qo'shdik
    });
  } catch (error) {
    console.error('❌ Server ishga tushmadi:', error);
    process.exit(1);
  }
}

startServer();

export default app;