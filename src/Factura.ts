import db from './database';

export interface Factura {
    codfac: number;
    fecha: string;
    codcli: number;
    codven: number;
    iva: number;
    dto: number;
}

export async function obtenerFacturas() {
    return await db('facturas').select('*');
}


export async function crearFactura(fecha: number, codcli: number, codven: number, iva: number, dto: number) {
    const [insertado] = await db('facturas').insert({fecha,codcli,codven,iva,dto}).returning('*');
    return insertado;
}

export async function actualizarFactura(id: number, fecha: string, codcli: number, codven: number, iva: number, dto: number) {
  const [updated] = await db('facturas')
    .where('codfac', id)
    .update({ fecha, codcli, codven, iva, dto })
    .returning('*');
  return updated;
}

export async function eliminarFactura(id: number) {
  return await db('facturas').where('codfac', id).del();
}