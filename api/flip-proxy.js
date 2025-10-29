export default async function handler(req, res) {
  const apiUrl = "https://sandbox.flip.id/api/v2/payment-links";

  try {
    const response = await fetch(apiUrl, {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": req.headers.authorization, // token dari Apps Script
      },
      body: req.method === "POST" ? JSON.stringify(req.body) : undefined,
    });

    const text = await response.text();
    res.status(response.status).send(text);
  } catch (error) {
    res.status(500).json({
      error: "Proxy Error",
      message: error.message,
    });
  }
}
