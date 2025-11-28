import { test, expect } from '@playwright/test';
//Это комментарий в одну строку

/*
Это длинный коментарий
*/

//Константы 
const apiUrl = 'https://realworld.qa.guru/api/articles';

// let json {
//     "key": "value"
// }

test('Неавторизованный может получить список статей', async ({ request }) => {
    const response = await request.get('https://realworld.qa.guru/api/articles');
    expect(response.status()).toBe(200);
});

test('Неавторизованный может получить список статей с пагинацией', async ({ request }) => {
    const response = await request.get('https://realworld.qa.guru/api/articles?limit=3&offset=0');

    // вывод в лог
    console.log(response.status());
    console.log(response.headers());
    console.log(response.body());


    expect(response.status()).toBe(200);
    // expect(response.headers().server).toBe('nginx');
    // expect(await response.json()).toBe(200);
    expect(await response.json().articlesCount).toBeGreaterThan(23691);
});

