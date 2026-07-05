exports.handler = async (event, context) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  // Parse form data
  const params = new URLSearchParams(event.body);
  const name = params.get('name');
  const email = params.get('email');
  const omny = params.get('omny') || 'buddha'; // Default to Buddha OMNY

  // Validate required fields
  if (!name || !email) {
    return {
      statusCode: 400,
      body: 'Name and email are required',
    };
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      statusCode: 400,
      body: 'Invalid email format',
    };
  }

  // Log the submission (in production, save to database/Google Sheets/Email service)
  console.log('OMNY Waitlist Submission:', {
    name,
    email,
    omny,
    timestamp: new Date().toISOString(),
    userAgent: event.headers['user-agent'] || 'unknown',
  });

  // Redirect to success page with query params
  const successUrl = `/success.html?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&omny=${encodeURIComponent(omny)}`;

  return {
    statusCode: 302,
    headers: {
      Location: successUrl,
      'Cache-Control': 'no-cache',
    },
    body: '',
  };
};