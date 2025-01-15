import request from 'supertest';
import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// Import the routes from your server file
// Assuming your server file is named `server.js` and exports the app
const server = require('./server');
app.use('/api', server);

describe('API Tests', () => {
    let notebookId;
    let blockId;

    it('should create a new notebook', async () => {
        const res = await request(app)
            .post('/api/notebooks')
            .send({ title: 'Test Notebook', user_id: 'user123' });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('notebook_id');
        notebookId = res.body.notebook_id;
    });

    it('should get the created notebook', async () => {
        const res = await request(app).get(`/api/notebooks/${notebookId}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('notebook_id', notebookId);
    });

    it('should update the notebook', async () => {
        const res = await request(app)
            .put(`/api/notebooks/${notebookId}`)
            .send({ title: 'Updated Notebook Title' });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('title', 'Updated Notebook Title');
    });

    it('should create a new block', async () => {
        const res = await request(app)
            .post('/api/blocks')
            .send({ type: 'paragraph', content: 'This is a paragraph.' });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('block_id');
        blockId = res.body.block_id;
    });

    it('should update the block', async () => {
        const res = await request(app)
            .put(`/api/blocks/${blockId}`)
            .send({ content: 'Updated content' });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('content', 'Updated content');
    });

    it('should delete the block', async () => {
        const res = await request(app).delete(`/api/notebooks/${notebookId}/blocks/${blockId}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message', 'Block deleted');
    });

    it('should delete the notebook', async () => {
        const res = await request(app).delete(`/api/notebooks/${notebookId}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message', 'Notebook deleted');
    });
});