export async function POST() {
  // const { aadhaar, mobile } = await request.json()
  // TODO: call Aadhaar OTP KYC API here
  return Response.json({ ok: true, message: "OTP bhej diya gaya (demo)." });
}
