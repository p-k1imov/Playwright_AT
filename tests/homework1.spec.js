import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

const apiUrl = 'https://apichallenges.eviltester.com';
let token;

test.describe("Challenge", () => {

test.beforeAll (async ({ request }) => {
    const response = await request.post(`${apiUrl}/challenger`);
    const headers = response.headers();
    token = headers['x-challenger'];
    console.log(`https://apichallenges.herokuapp.com/gui/challenges/${token}`);
});

test('Пользователь может зарегистрироваться используя email и пароль', async ({ request }) => {
    const response = await request.get(`${apiUrl}/challenges`, {
headers:{
  'x-challenger': token
}
    });
    const body = await response.json();
    expect(body.challenges.length).toBe(59);
});

test('Пользователь может получить список челенджей', async ({ request }) => {
    const response = await request.get(`${apiUrl}/todos`, {
headers:{
  'x-challenger': token
}
    });
    const body = await response.json();
    expect(body).toHaveProperty('todos');
});

test('Пользователь может информацию о существующем челендже по айдишнику', async ({ request }) => {
    const id = '8';
    const response = await request.get(`${apiUrl}/todos/${id}`, {
headers:{
  'x-challenger': token
}
    });
    const body = await response.json();
    const  result = body.todos[0];
    expect(result).toHaveProperty('id');
    expect(result.id).toBe(8);
    expect(result).toHaveProperty('title');
    expect(result).toHaveProperty('doneStatus');
    expect(result).toHaveProperty('description');
});

test('Пользователь не может информацию о несущетсвующем челендже по айдишнику', async ({ request }) => {
    const id = '999';
    const response = await request.get(`${apiUrl}/todos/${id}`, {
headers:{
  'x-challenger': token
}
    });
    expect(response.status()).toBe(404);
    
    const body = await response.json();
    expect(body).toHaveProperty('errorMessages');
});

test('Пользователь может создать новый ToDo челлендж', async ({ request }) => {
    const newTodo = {
    title: 'klimov homework',
    doneStatus: false,
    description: 'new js/playwright autotest'
  };

    const response = await request.post(`${apiUrl}/todos`, {
headers:{
  'x-challenger': token,
  'Content-Type': 'application/json'
},
data: newTodo
    });
    
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newTodo.title);
    expect(body.doneStatus).toBe(newTodo.doneStatus);
    expect(body.description).toBe(newTodo.description);
    console.log(body);
});

})