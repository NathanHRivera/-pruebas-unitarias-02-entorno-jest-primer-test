import request from 'supertest';
import app from '../src/app';

describe('GET /tareas', () => {

    test('Debe devolver una lista de tareas correctamente', async () => {
        const response = await request(app).get('/tareas');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body[0]).toHaveProperty('titulo');
    });

});