export async function POST() {
  // const body = await request.json()
  // TODO: create payment order (Razorpay/UPI), verify, persist to D1
  const applicationId =
    "KM26-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  return Response.json({ ok: true, applicationId });
}
