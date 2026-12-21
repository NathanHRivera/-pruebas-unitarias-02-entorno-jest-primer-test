import { Request, Response } from 'express';

export const obtenerTareas = (req: Request, res: Response) => {
    const tareas = [
        { id: 1, titulo: 'Estudiar programación' },
        { id: 2, titulo: 'Realizar pruebas unitarias' }
    ];

    res.status(200).json(tareas);
};