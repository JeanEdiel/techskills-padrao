import request from 'supertest';
import { app } from '../../app';

describe('GET /hello-world', () => {
    it('should return Hello World message', async () => {
        const response = await request(app).get('/hello-world');     
        
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello Typescript');
    })
});