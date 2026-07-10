import { jest } from '@jest/globals';
import { successResponse, errorResponse } from '../src/utils/apiResponse.js';

//Vamos a simular el entorno con Mock, simulando el objeto RES y sus métodos status y json, para poder verificar que las funciones successResponse y errorResponse están funcionando correctamente y devolviendo la respuesta esperada.
// Función para crear un objeto 'res' falso
function createMockResponse() {
    return {
        status: jest.fn().mockReturnThis(), // mockreturnthis hace referencia al mismo objeto, permitiendo encadenar llamadas a métodos como res.status().json()
        json: jest.fn().mockReturnThis(),
    }
};

describe('apiResponde helpers', () => {

    test('successResponse should return a success response with default status code 200, message, payload', () => {

        const res = createMockResponse();

        successResponse(res, {
            message: 'Test success',
            payload: [{ id: 'p1', title: 'Mouse Gamer' } ]
        });

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            status: 'success',
            message: 'Test success',
            payload: [{ id: 'p1', title: 'Mouse Gamer' } ] // Me tiene que devolver el payload que le pasé, si no, la prueba falla
        });
    });

    test('errorResponse should return an error response with default status code 404 and message', () => {

        const res = createMockResponse();
        // Respeto siempre la estrucura de la función errorResponse, pasando un objeto con statusCode y message, para que la función pueda procesarlo correctamente y devolver la respuesta esperada.
        errorResponse(res, {
            statusCode: 404,
            message: 'Test error'
        });
        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({
            status: 'error',
            message: 'Test error'
        });
    });

});