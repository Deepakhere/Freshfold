import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  pickup_date: string;
  pickup_time: string;
  clothes: Record<string, number>;
  accessories: Record<string, number>;
  special_instructions: string;
  total_items: number;
  status: string;
}

function formatItemsList(items: Record<string, number>): string {
  return Object.entries(items)
    .filter(([, qty]) => qty > 0)
    .map(
      ([item, qty]) =>
        `<li style="padding:4px 0;color:#374151;">${item} &times; ${qty}</li>`,
    )
    .join("");
}

function buildCustomerEmail(booking: Booking): string {
  const clothesHtml = formatItemsList(booking.clothes);
  const accessoriesHtml = formatItemsList(booking.accessories);

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:linear-gradient(135deg,#0891b2,#0e7490);padding:40px 32px;text-align:center;">
            <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:700;letter-spacing:-0.5px;">FreshFold</h1>
            <p style="margin:8px 0 0;color:#a5f3fc;font-size:14px;">Premium Laundry & Dry Cleaning</p>
          </td>
        </tr>
        <tr>
          <td style="padding:40px 32px;">
            <h2 style="margin:0 0 8px;color:#0f172a;font-size:22px;font-weight:700;">Booking Confirmed!</h2>
            <p style="margin:0 0 24px;color:#64748b;font-size:15px;line-height:1.6;">
              Hi <strong style="color:#0f172a;">${booking.name}</strong>, your laundry pickup has been scheduled successfully.
              Our team will be at your doorstep at the selected time.
            </p>

            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;border-radius:12px;padding:20px;margin-bottom:24px;">
              <tr>
                <td>
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding:6px 0;color:#64748b;font-size:13px;width:40%;">Booking ID</td>
                      <td style="padding:6px 0;color:#0f172a;font-size:13px;font-weight:600;">#${booking.id.substring(0, 8).toUpperCase()}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;color:#64748b;font-size:13px;">Pickup Date</td>
                      <td style="padding:6px 0;color:#0f172a;font-size:13px;font-weight:600;">${booking.pickup_date}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;color:#64748b;font-size:13px;">Time Slot</td>
                      <td style="padding:6px 0;color:#0f172a;font-size:13px;font-weight:600;">${booking.pickup_time}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;color:#64748b;font-size:13px;">Address</td>
                      <td style="padding:6px 0;color:#0f172a;font-size:13px;font-weight:600;">${booking.address}</td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;color:#64748b;font-size:13px;">Total Items</td>
                      <td style="padding:6px 0;color:#0891b2;font-size:13px;font-weight:700;">${booking.total_items} items</td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            ${
              clothesHtml
                ? `
            <h3 style="margin:0 0 12px;color:#0f172a;font-size:15px;font-weight:600;">Clothing Items</h3>
            <ul style="margin:0 0 20px;padding:0 0 0 16px;">${clothesHtml}</ul>
            `
                : ""
            }

            ${
              accessoriesHtml
                ? `
            <h3 style="margin:0 0 12px;color:#0f172a;font-size:15px;font-weight:600;">Accessories</h3>
            <ul style="margin:0 0 20px;padding:0 0 0 16px;">${accessoriesHtml}</ul>
            `
                : ""
            }

            ${
              booking.special_instructions
                ? `
            <div style="background:#fef9c3;border:1px solid #fde68a;border-radius:10px;padding:14px 16px;margin-bottom:24px;">
              <p style="margin:0;color:#92400e;font-size:13px;"><strong>Special Instructions:</strong> ${booking.special_instructions}</p>
            </div>
            `
                : ""
            }

            <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:16px;text-align:center;margin-bottom:24px;">
              <p style="margin:0;color:#065f46;font-size:14px;font-weight:600;">Your clothes will be returned within 48 hours, fresh and clean!</p>
            </div>

            <p style="margin:0;color:#64748b;font-size:13px;line-height:1.6;">
              Questions? Call us at <a href="tel:+919999999999" style="color:#0891b2;font-weight:600;">+91 99999 99999</a>
              or reply to this email. We're happy to help!
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:#f8fafc;padding:24px 32px;text-align:center;border-top:1px solid #e2e8f0;">
            <p style="margin:0;color:#94a3b8;font-size:12px;">© 2024 FreshFold. All rights reserved.</p>
            <p style="margin:4px 0 0;color:#94a3b8;font-size:12px;">123 Main Street, Dhanbad, Jharkhand 826001</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function buildAdminEmail(booking: Booking): string {
  // Simple price calculation logic based on Pricing.tsx
  const itemPrices: Record<string, number> = {
    "T-Shirt / Shirt": 40,
    "Pants / Trousers": 50,
    Jeans: 50,
    Saree: 150,
    "Kurta / Ethnic Wear": 120,
    "Suit / Blazer": 299,
    "Jacket / Coat": 199,
    "Bed Sheet / Pillow Cover": 80,
    "Shoes (pair)": 249,
    "Sneakers (pair)": 249,
  };

  let estimatedTotal = 0;
  Object.entries(booking.clothes).forEach(([item, qty]) => {
    estimatedTotal += (itemPrices[item] || 60) * qty; // Default 60 if not found
  });
  Object.entries(booking.accessories).forEach(([item, qty]) => {
    estimatedTotal += (itemPrices[item] || 100) * qty; // Default 100 if not found
  });

  return `
<html>
<body style="font-family:sans-serif;padding:24px;background:#f8fafc;color:#0f172a;">
  <div style="background:#ffffff;border-radius:16px;padding:32px;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;box-shadow:0 4px 12px rgba(0,0,0,0.05);">
    <h2 style="margin:0 0 24px;color:#0891b2;font-size:24px;border-bottom:2px solid #ecfdf5;padding-bottom:12px;">New Booking Received! 🧺</h2>
    
    <div style="background:#f1f5f9;border-radius:12px;padding:20px;margin-bottom:24px;">
      <h3 style="margin:0 0 12px;font-size:16px;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">Customer Details</h3>
      <table width="100%" style="font-size:14px;border-collapse:collapse;">
        <tr><td style="color:#64748b;padding:6px 0;width:40%;">Name</td><td style="font-weight:600;">${booking.name}</td></tr>
        <tr><td style="color:#64748b;padding:6px 0;">Email</td><td style="font-weight:600;"><a href="mailto:${booking.email}" style="color:#0891b2;text-decoration:none;">${booking.email}</a></td></tr>
        <tr><td style="color:#64748b;padding:6px 0;">Phone</td><td style="font-weight:600;"><a href="tel:${booking.phone}" style="color:#0891b2;text-decoration:none;">${booking.phone}</a></td></tr>
        <tr><td style="color:#64748b;padding:6px 0;">Address</td><td style="font-weight:600;">${booking.address}</td></tr>
      </table>
    </div>

    <div style="background:#ecfdf5;border-radius:12px;padding:20px;margin-bottom:24px;border:1px solid #d1fae5;">
      <h3 style="margin:0 0 12px;font-size:16px;color:#065f46;text-transform:uppercase;letter-spacing:0.5px;">Pickup Schedule</h3>
      <table width="100%" style="font-size:14px;border-collapse:collapse;">
        <tr><td style="color:#065f46;padding:6px 0;width:40%;">Pickup Date</td><td style="font-weight:700;">${booking.pickup_date}</td></tr>
        <tr><td style="color:#065f46;padding:6px 0;">Time Slot</td><td style="font-weight:700;">${booking.pickup_time}</td></tr>
      </table>
    </div>

    <div style="margin-bottom:24px;">
      <h3 style="margin:0 0 12px;font-size:16px;color:#475569;text-transform:uppercase;letter-spacing:0.5px;">Order Summary</h3>
      <div style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
        <table width="100%" style="font-size:14px;border-collapse:collapse;">
          <tr style="background:#f8fafc;"><th style="text-align:left;padding:12px;border-bottom:1px solid #e2e8f0;">Item</th><th style="text-align:right;padding:12px;border-bottom:1px solid #e2e8f0;">Qty</th></tr>
          ${Object.entries({ ...booking.clothes, ...booking.accessories })
            .map(
              ([item, qty]) =>
                `<tr><td style="padding:10px 12px;border-bottom:1px solid #f1f5f9;">${item}</td><td style="text-align:right;padding:10px 12px;border-bottom:1px solid #f1f5f9;font-weight:600;">${qty}</td></tr>`,
            )
            .join("")}
          <tr style="background:#f0f9ff;">
            <td style="padding:12px;font-weight:700;color:#0369a1;">Total Items</td>
            <td style="text-align:right;padding:12px;font-weight:700;color:#0369a1;">${booking.total_items}</td>
          </tr>
          <tr style="background:#0891b2;color:#ffffff;">
            <td style="padding:15px 12px;font-weight:700;font-size:16px;">Estimated Total</td>
            <td style="text-align:right;padding:15px 12px;font-weight:700;font-size:18px;">₹${estimatedTotal}</td>
          </tr>
        </table>
      </div>
    </div>

    ${
      booking.special_instructions
        ? `
    <div style="background:#fffbeb;border-radius:12px;padding:20px;border:1px solid #fef3c7;">
      <h3 style="margin:0 0-8px;font-size:14px;color:#92400e;text-transform:uppercase;">Special Instructions:</h3>
      <p style="margin:8px 0 0;font-size:14px;line-height:1.5;color:#92400e;">${booking.special_instructions}</p>
    </div>
    `
        : ""
    }

    <div style="margin-top:32px;text-align:center;padding-top:24px;border-top:1px solid #e2e8f0;color:#94a3b8;font-size:12px;">
      Booking ID: #${booking.id.toUpperCase()}
    </div>
  </div>
</body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { booking }: { booking: Booking } = await req.json();

    const resendApiKey = "re_8V2nJ7g8_PZ7qmUFQWuLC2d35bxJS9VA5";

    const fromEmail = "onboarding@resend.dev";
    const adminEmail = "deepakhere24@gmail.com";

    const [customerRes, adminRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [booking.email],
          subject: `Booking Confirmed – Pickup on ${booking.pickup_date} | FreshFold`,
          html: buildCustomerEmail(booking),
        }),
      }),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          subject: `New Booking: ${booking.name} – ${booking.pickup_date} (${booking.total_items} items)`,
          html: buildAdminEmail(booking),
        }),
      }),
    ]);

    if (!customerRes.ok || !adminRes.ok) {
      const errBody = await customerRes.text();
      return new Response(JSON.stringify({ success: false, error: errBody }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, error: String(err) }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
