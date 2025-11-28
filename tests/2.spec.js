import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
//Это комментарий в одну строку

/*
Это длинный коментарий
*/

//Константы 
const apiUrl = 'https://realworld.qa.guru/api/articles';

// let json {
//     "key": "value"
// }

test.only('Пользователь может зарегистироваться используя email и пароль', async ({ request }) => {
    
const user = {
    user: {
        username: faker.internet.displayName(),
        email: faker.internet.email(),
        password: faker.internet.password()
    }
};

/*
const simpleUser = {
    username: faker.internet.displayName(),
    email: faker.internet.email(),
    password: faker.internet.password()
}

const (email, username, password) = simpleUser;
*/

    const response = await request.post('https://realworld.qa.guru/api/users', {data: user});

    const body = await response.json();
    console.log(body);

    // expect(body).toHaveProperty('token');
    expect(body.user.token.length).toBeGreaterThan(10);
    expect(body.user.email).toBe(user.user.email);
    expect(body.user.username).toBe(user.user.username);
});


