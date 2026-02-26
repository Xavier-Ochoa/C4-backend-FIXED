import express from 'express'
import cors from 'cors'
import authRoutes    from './routes/auth_routes.js'
import clienteRoutes from './routes/cliente_routes.js'
import tecnicoRoutes from './routes/tecnico_routes.js'
import ticketRoutes  from './routes/ticket_routes.js'

const app = express()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))
app.options('*', cors())

app.use(express.json())

app.get('/', (_, res) => res.send('🎫 API – Sistema de Gestión de Tickets de Asistencia Técnica'))

app.use('/api/auth',     authRoutes)
app.use('/api/clientes', clienteRoutes)
app.use('/api/tecnicos', tecnicoRoutes)
app.use('/api/tickets',  ticketRoutes)

app.use((req, res) => res.status(404).json({ msg: 'Endpoint no encontrado' }))
app.use((err, req, res, next) => res.status(500).json({ msg: 'Error interno del servidor' }))

export default app
