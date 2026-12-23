import { artworkError, maxArtworkBytes, quoteText } from "@/lib/quote-fields";
import { business } from "@/lib/business";

const maxRequestBytes = maxArtworkBytes + 64 * 1024;

async function readQuote(request) {
  let bytes = 0;
  const boundedBody = request.body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        if (bytes > maxRequestBytes) {
          controller.error(new RangeError("The quote request is too large."));
          return;
        }
        controller.enqueue(chunk);
      },
    }),
  );
  return new Response(boundedBody, {
    headers: { "Content-Type": request.headers.get("Content-Type") },
  }).formData();
}

export async function POST(request) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data") || !request.body) {
    return Response.json({ message: "Send your request using the quote form." }, { status: 415 });
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" || fetchSite === "same-site") {
    return Response.json(
      { message: "Open the quote form on the website and try again." },
      { status: 403 },
    );
  }

  let data;
  try {
    data = await readQuote(request);
  } catch {
    return Response.json(
      { message: "Check the form details and keep artwork under 3 MB." },
      { status: 400 },
    );
  }

  if (data.get("website"))
    return Response.json({ message: "Check the form and try again." }, { status: 400 });

  const name = data.get("name");
  const phone = data.get("phone");
  const email = data.get("email");
  const hasPhone = typeof phone === "string" && phone.trim().length > 0 && phone.length <= 160;
  const hasEmail = typeof email === "string" && email.trim().length > 0;
  const validEmail = hasEmail && email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 160 ||
    (!hasPhone && !validEmail) ||
    (hasEmail && !validEmail)
  ) {
    return Response.json(
      { message: "Enter your name and a phone number or valid email address." },
      { status: 400 },
    );
  }

  const file = data.get("artwork");
  const fileIssue = artworkError(file);
  if (fileIssue) return Response.json({ message: fileIssue }, { status: 400 });
  const brief = quoteText(data);
  if (brief.length > 4500) {
    return Response.json({ message: "Please shorten your quote notes and try again." }, { status: 400 });
  }

  const { RESEND_API_KEY, QUOTE_FROM, QUOTE_TO } = process.env;
  const recipient = QUOTE_TO?.trim() || business.email;
  if (!RESEND_API_KEY || !QUOTE_FROM) {
    return Response.json({ unconfigured: true }, { status: 503 });
  }

  try {
    const attachments = file?.name
      ? [
          {
            filename: file.name,
            content: Buffer.from(await file.arrayBuffer()).toString("base64"),
          },
        ]
      : undefined;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: QUOTE_FROM,
        to: [recipient],
        subject: "New Vishal Graphics quote request",
        text: brief,
        reply_to: validEmail ? email : undefined,
        attachments,
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (response.ok) return Response.json({ sent: true });
    console.error("Quote email provider returned status", response.status);
  } catch (error) {
    console.error("Quote email delivery failed", error.name);
  }
  return Response.json({ message: "The request could not be sent. Please try again." }, { status: 502 });
}
