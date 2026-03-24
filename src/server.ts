import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { obtenerFacturas, crearFactura, actualizarFactura, eliminarFactura } from './Factura';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/api/test', (req, res) => { res.json({ message: 'API funcionando correctamente' }); });
app.get('/api/facturas', async (req, res) => {
  try { const facturas = await obtenerFacturas(); res.json(facturas);}
  catch(e){ res.status(500).json({error:'fallo al leer facturas'}); }

});

app.post('/api/facturas', async (req, res) => {
  try {
    const {fecha,codcli,codven,iva,dto} = req.body;
    const factura = await crearFactura(fecha,codcli,codven,iva,dto);
    res.status(201).json(factura);
  } catch(e){ res.status(500).json({error:'fallo al crear factura'});}
});


app.put('/api/facturas/:id', async (req, res) => {
  try {
    const {fecha, codcli, codven, iva, dto} = req.body;
    const factura = await actualizarFactura(Number(req.params.id), fecha, codcli, codven, iva, dto);
    if (!factura || factura.length === 0) {
      return res.status(404).json({ error: 'Factura no encontrada' });
    }
    res.json(factura);
  } catch (e) {
    res.status(500).json({ error: 'fallo al actualizar factura' });
  }
});

app.delete('/api/facturas/:id', async (req, res) => {
  try {
    const deleted = await eliminarFactura(Number(req.params.id));
    if (deleted === 0) {
      return res.status(404).json({ error: 'Factura no encontrada' });

    }
    res.json({ message: 'Factura eliminada' });
  } catch (e) {
    res.status(500).json({ error: 'Error al eliminar factura' });
  }
});

app.listen(PORT, () => console.log(`Servidor escuchando http://localhost:${PORT}`));
