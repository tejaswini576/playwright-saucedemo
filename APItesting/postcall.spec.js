import { test, expect } from '@playwright/test';

test('get post call', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/auth', {
        headers: { 'Content-Type': 'application/json' },
        data: { username: 'admin', password: 'password123' },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).not.toBeNull();
    const token = body.token;
    console.log('Token:', token);
});




test('get post call with booking', async ({ request }) => {
    const response = await request.post('https://restful-booker.herokuapp.com/booking', {
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        data: {
            firstname: 'Jim',
            lastname: 'Brown',
            totalprice: 111,
            depositpaid: true,
            bookingdates: {
                checkin: '2018-01-01',
                checkout: '2019-01-01',
            },
            additionalneeds: 'Breakfast',
        },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log('Booking Response:', body);
    console.log('Booking ID:', body.bookingid);
    console.log('Firstname:', body.firstname);
    expect(body.booking.firstname).toBe('Jim');
});
