import emailjs from "emailjs-com";

export async function POST(request) {
  const body = await request.json();

  const { name, email, message, subject } = body;
  if (!name || !email || !message) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return Response.json(
      { error: "Email service not configured" },
      { status: 500 },
    );
  }

  try {
    await emailjs.send(
      serviceId,
      templateId,
      { name, email, subject, message },
      publicKey,
    );
    return Response.json({ success: true });
  } catch (err) {
    console.error("EmailJS error:", err);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}
