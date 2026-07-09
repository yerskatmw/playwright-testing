import {test, expect} from '@playwright/test';

const TODO_URL = 'https://jsonplaceholder.typicode.com/todos/1';

test.describe('JSONPlaceholder API - GET /todos/1', () => {

    test('should return 200 with JSON content type', async ({request}) => {
        const response = await request.get(TODO_URL);

        expect(response.status()).toBe(200);
        expect(response.ok()).toBeTruthy();
        expect(response.headers()['content-type']).toContain('application/json');
    });

    test('should return the correct todo item', async ({request}) => {
        const response = await request.get(TODO_URL);
        const todo = await response.json();

        expect(todo).toEqual({
            userId: 1,
            id: 1,
            title: 'delectus aut autem',
            completed: false,
        });
    });

    test('should have correct field types', async ({request}) => {
        const response = await request.get(TODO_URL);
        const todo = await response.json();

        expect(typeof todo.userId).toBe('number');
        expect(typeof todo.id).toBe('number');
        expect(typeof todo.title).toBe('string');
        expect(typeof todo.completed).toBe('boolean');
    });

    test('should return 404 for a non-existent todo', async ({request}) => {
        const response = await request.get(
            'https://jsonplaceholder.typicode.com/todos/999999'
        );

        expect(response.status()).toBe(404);
    });
});
