export function paymentFailedHtml({
  userName,
  nextRetryAt,
}: {
  userName?: string;
  nextRetryAt?: string | null;
}): string {
  const retryDate = nextRetryAt
    ? new Date(nextRetryAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Payment Failed</title>
</head>

<body style="margin:0;padding:0;background:#f6f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 16px;">
<tr>
<td align="center">

<table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

<tr>
<td style="background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:35px;box-shadow:0 6px 20px rgba(0,0,0,0.03);">

<!-- LOGO TOP RIGHT -->
<table width="100%" cellpadding="0" cellspacing="0">
<tr>
<td align="right" style="padding:0;">
  <img 
    src="https://wisereply.site/logo.png"
    alt="WiseReply"
    width="30"
    height="30"
    style="
      display:block;
      border-radius:4px;
      margin-top:-16px;
      margin-right:-16px;
      opacity:0.85;
    "
  />
</td>
</tr>
</table>

<!-- ICON -->
<div style="text-align:center;margin:12px 0 24px;">
  <img 
    src="https://cdn-icons-png.flaticon.com/512/564/564619.png"
    width="26"
    height="26"
    style="
      background:#fef3c7;
      padding:12px;
      border-radius:50%;
    "
  />
</div>

<!-- HEADING -->
<h1 style="
  margin:0 0 8px;
  font-size:22px;
  font-weight:600;
  color:#111827;
  text-align:center;
">
  Payment failed
</h1>

<!-- SUBTEXT -->
<p style="
  margin:0 0 20px;
  font-size:14px;
  color:#6b7280;
  line-height:1.6;
  text-align:center;
">
  ${userName ? `Hi ${userName}, we` : "We"} weren't able to process your
  payment for WiseReply Pro. Your access remains active while we retry.
</p>

<!-- INFO BOX -->
<table width="100%" cellpadding="0" cellspacing="0"
  style="background:#fafafa;border-radius:10px;padding:18px 20px;margin-bottom:28px;">
  <tr>
    <td style="font-size:13px;color:#6b7280;">Status</td>
    <td align="right">
      <span style="
        font-size:12px;
        font-weight:500;
        color:#92400e;
        background:#fef3c7;
        padding:4px 10px;
        border-radius:20px;
      ">
        Payment failed
      </span>
    </td>
  </tr>

  ${
    retryDate
      ? `
  <tr>
    <td style="font-size:13px;color:#6b7280;padding-top:8px;">Next retry</td>
    <td align="right" style="font-size:13px;font-weight:500;padding-top:8px;">
      ${retryDate}
    </td>
  </tr>`
      : ""
  }

</table>

<!-- CTA -->
<table cellpadding="0" cellspacing="0" width="100%" style="margin-bottom:24px;">
<tr>
<td align="center">
  <a href="https://wisereply.site/subscription"
    style="
      display:inline-block;
      padding:13px 24px;
      font-size:14px;
      font-weight:500;
      color:#ffffff;
      background:#111111;
      text-decoration:none;
      border-radius:8px;
    ">
    Update payment method
  </a>
</td>
</tr>
</table>

<!-- FOOTER TEXT -->
<p style="
  margin:0;
  font-size:12px;
  color:#9ca3af;
  text-align:center;
  line-height:1.6;
">
 Need help? Just email us.
</p>

</td>
</tr>

<!-- BOTTOM FOOTER -->
<tr>
<td align="center" style="padding-top:18px;">
  <p style="margin:0;font-size:12px;color:#d1d5db;">
    © ${new Date().getFullYear()} WiseReply. All rights reserved.
  </p>
</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
`.trim();
}
