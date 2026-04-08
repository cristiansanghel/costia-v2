"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../app");
describe('auth endpoints', () => {
    it('POST /api/auth/register fara email -> 400 VALIDATION_ERROR', async () => {
        const response = await (0, supertest_1.default)(app_1.app)
            .post('/api/auth/register')
            .send({ password: 'Parola123', region: 'all' });
        expect(response.status).toBe(400);
        expect(response.body.code).toBe('VALIDATION_ERROR');
    });
    it('POST /api/auth/register parola scurta -> 400', async () => {
        const response = await (0, supertest_1.default)(app_1.app)
            .post('/api/auth/register')
            .send({ email: 'test@example.com', password: '123', region: 'all' });
        expect(response.status).toBe(400);
    });
    it('POST /api/auth/refresh fara cookie -> 401', async () => {
        const response = await (0, supertest_1.default)(app_1.app).post('/api/auth/refresh');
        expect(response.status).toBe(401);
    });
    it('GET /health -> 200 { status: ok }', async () => {
        const response = await (0, supertest_1.default)(app_1.app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body.status).toBe('ok');
    });
});
//# sourceMappingURL=auth.test.js.map