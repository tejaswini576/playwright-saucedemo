import { test, expect } from '@playwright/test';

test('get update call', async ({ request }) => {
  const authdata = {
    username: 'admin',
    password: 'password123',
  };

  const createbookingdata = {
    firstname: 'Jim',
    lastname: 'Brown',
    totalprice: 111,
    depositpaid: true,
    bookingdates: {
      checkin: '2018-01-01',
      checkout: '2019-01-01',
    },
    additionalneeds: 'Breakfast',
  };

  const response = await request.post('https://restful-booker.herokuapp.com/auth', {
    headers: { 'Content-Type': 'application/json' },
    data: authdata,
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  console.log('Booking Response:', body);
  const authtoken = body.token;
  console.log('Token:', authtoken);

  const createResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    headers: { 'Content-Type': 'application/json' },
    data: createbookingdata,
  });
  expect(createResponse.status()).toBe(200);
  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;
  console.log('Booking ID:', bookingId);
  console.log('Firstname:', createBody.booking.firstname);
  expect(createBody.booking.firstname).toBe('Jim');

  const updatebookingdata = {
    firstname: 'test',
    lastname: 'testlast',
    totalprice: 333,
    depositpaid: false,
    bookingdates: {
      checkin: '2018-01-01',
      checkout: '2025-03-01',
    },
    additionalneeds: 'dinner',
  };

  const updateResponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Cookie: `token=${authtoken}`,
    },
    data: updatebookingdata,
  });
  expect(updateResponse.status()).toBe(200);
  const updateBody = await updateResponse.json();
  expect(updateBody.firstname).toBe('test');
  expect(updateBody).toHaveProperty('lastname', 'testlast');
  expect(updateBody).toHaveProperty('totalprice', 333);
  console.log('Updated Booking Response:', updateBody);

  const partialupdate = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Cookie: `token=${authtoken}`,
    },
    data: { firstname: 'updatedName' },
  });
  expect(partialupdate.status()).toBe(200);
  const partialupdateBody = await partialupdate.json();
  expect(partialupdateBody.firstname).toBe('updatedName');
  console.log('Partial Update Response:', partialupdateBody);

  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Cookie: `token=${authtoken}`,
    },
  });
  expect(deleteResponse.status()).toBe(201);
  console.log('Booking deleted successfully');
 
});