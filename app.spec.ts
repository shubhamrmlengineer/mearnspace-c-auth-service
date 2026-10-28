import app from './src/app'
import { calculateDiscount } from './src/utils'
import request from 'supertest'
jest.mock('./middleware/authenticate', () => ({
    __esModule: true,
    default: (_req: unknown, _res: unknown, next: () => void) => next(),
}))

describe.skip('App', () => {
    it('should return correct discount amount', () => {
        const discount = calculateDiscount(100, 10)
        expect(discount).toBe(10)
    })

    it('Should return 200 status code', async () => {
        const response = await request(app).get('/').send()
        expect(response.statusCode).toBe(200)
    })
})
