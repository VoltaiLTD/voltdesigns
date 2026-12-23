import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const projectName = String(body.projectName || "").trim();
    const clientName = String(body.clientName || "").trim();
    const email = String(body.email || "").trim();
    const billingMode = String(body.billingMode || "sqm").trim();
    const sqm = Number(body.sqm) || 0;
    const boards = Number(body.boards) || 0;
    const fulfillment = String(body.fulfillment || "installation").trim();

    const selectedSlugs: string[] = Array.isArray(body.selectedSlugs)
      ? body.selectedSlugs.map(String).filter(Boolean)
      : [];
    const selectedPaths: string[] = Array.isArray(body.selectedPaths)
      ? body.selectedPaths.map(String).filter(Boolean)
      : [];

    const allMaterials = [...selectedSlugs, ...selectedPaths];
    const materialsList =
      allMaterials.length > 0 ? allMaterials.join(", ") : "Not specified";

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 500 }
      );
    }

    const fromAddress =
      process.env.RESEND_FROM ||
      "Volt Designs & Acoustics <info@voltdesignsng.com>";
    const adminEmail =
      process.env.QUOTE_ADMIN_EMAIL || "info@voltdesignsng.com";

    const refId = `VDQ-${Date.now().toString().slice(-6)}`;
    const displayClient = clientName || "Valued Customer";
    const quantitySummary =
      billingMode === "board" ? `${boards} board(s)` : `${sqm} sqm`;

    // 1. Send full brief to Volt Designs inbox (Reply-To set to customer)
    const adminResult = await resend.emails.send({
      from: fromAddress,
      to: [adminEmail],
      replyTo: email,
      subject: `New Quote Request [${refId}] - ${displayClient}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>New Quotation Request (${refId})</h2>
          <p><strong>Project Name:</strong> ${projectName || "Not provided"}</p>
          <p><strong>Client Name:</strong> ${displayClient}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Billing Mode:</strong> ${billingMode}</p>
          <p><strong>Quantity:</strong> ${quantitySummary}</p>
          <p><strong>Fulfillment:</strong> ${fulfillment}</p>
          <p><strong>Selected Materials:</strong> ${materialsList}</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="font-size: 12px; color: #666;">
            Reply directly to this email to send the manual quotation to ${displayClient}.
          </p>
        </div>
      `,
    });

    if (adminResult.error) {
      console.error("Resend admin email error:", adminResult.error);
      return NextResponse.json(
        { error: adminResult.error.message || "Failed to send request email." },
        { status: 500 }
      );
    }

    // 2. Send confirmation email to the customer (no prices or bank details)
    const customerResult = await resend.emails.send({
      from: fromAddress,
      to: [email],
      subject: `Quote Request Received [${refId}] - Volt Designs & Acoustics`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>Thank you, ${displayClient}!</h2>
          <p>
            We have received your quotation request (Reference: <strong>${refId}</strong>).
            Our team is reviewing your specifications and will prepare and send your
            official quotation manually to this email address shortly.
          </p>
          <p><strong>Summary of your request:</strong></p>
          <ul>
            ${projectName ? `<li><strong>Project:</strong> ${projectName}</li>` : ""}
            <li><strong>Selected Materials:</strong> ${materialsList}</li>
            <li><strong>Quantity:</strong> ${quantitySummary}</li>
            <li><strong>Fulfillment:</strong> ${fulfillment}</li>
          </ul>
          <p>
            If you have site photos, drawings, or extra dimensions to share, simply
            reply to this email.
          </p>
          <p style="margin-top: 24px;">
            Best regards,<br/>
            <strong>Volt Designs & Acoustics</strong><br/>
            <a href="https://voltdesignsng.com">voltdesignsng.com</a>
          </p>
        </div>
      `,
    });

    if (customerResult.error) {
      console.error("Resend customer email error:", customerResult.error);
    }

    return NextResponse.json({ ok: true, refId });
  } catch (err: any) {
    console.error("request-quote route error:", err);
    return NextResponse.json(
      { error: err?.message || "Unexpected server error." },
      { status: 500 }
    );
  }
}
