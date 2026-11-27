import { Hono } from 'hono'

const app = new Hono()

// root endpoint
app.get("/",(c) => {
  return c.text("selamat datang di rest API hono- universitas yudharta pasuruan")
})

// info API endpoint
app.get("/api/info",(c) => {
  return c.json({
    matakuliah: "Pemrograman Web",
    framework: "Hono.js v4+",
    runtime: "Edge/Serverless",
    dosen: "Cahya Bagus Sanjaya, M.Kom",
    status: "Online",
    timestamp: new Date().toISOString()
  })
})

export default app
