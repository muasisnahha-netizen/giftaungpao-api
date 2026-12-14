const API_URL = 'https://YOUR-API-DOMAIN.com/api';

async function claimAngpao() {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone: '08XXXXXXXX',
      voucher_id: 'YOUR_VOUCHER_ID'
    }),
    signal: AbortSignal.timeout(30000)
  });

  const result = await response.json();

  if (result.success === true) {
    console.log('Received amount:', result.data?.amount);
  } else {
    console.error('API error:', result.code, result.message);
  }

  // Do not automatically retry CLAIM_OUTCOME_UNKNOWN.
  return { httpStatus: response.status, result };
}

claimAngpao().catch(error => {
  console.error('Request failed:', error.message);
});
