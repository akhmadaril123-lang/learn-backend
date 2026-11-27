import hono from "hono"
const app = new hono()
const dataMahasiswa = [
    {Nim:"202569040012", Nama:"Akhmad Aril", Prodi:"Teknik Informatika"},
    {Nim:"202569040013", Nama:"hakkul", Prodi:"Teknik Informatika"},
    {Nim:"202569040012", Nama:"oqi", Prodi:"Teknik Informatika"},

]

// gett dengan query Parrameter
app.get("/api/mahasiswa",(c) => {
    const prodiFilter = c.req.query("prodi")
    if(prodiFilter){
        const hasil= dataMahasiswa.filter((mhs) => mhs.Prodi === prodiFilter)
        return c.json({data:hasil,total:hasil.length})
    }
    return c.json({data:dataMahasiswa,total:dataMahasiswa.length})
})

// get with path parameter
app.get("/api/mahasiswa/:nim",(c) => {
    const nim = c.req.param("nim")
    const mahasiswa = dataMahasiswa.find((mhs) => mhs.Nim === nim)
    if(!mahasiswa){
        return c.json({error:"mahasiswa tidak ditemukan"})
    }
    return c.json({data:mahasiswa})
})

// POST: Tambah Mahasiswa Baru
app.post("/api/mahasiswa", async (c) => {
  const body = await c.req.json()
  dataMahasiswa.push(body)
  return c.json({ pesan: "Berhasil menambahkan mahasiswa", data: body }, 201)
})

export default app
