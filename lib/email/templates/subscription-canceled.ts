export function subscriptionCanceledHtml({
  userName,
  canceledAt,
}: {
  userName?: string;
  canceledAt?: string | null;
}): string {
  const cancelDate = canceledAt
    ? new Date(canceledAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return `
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;background:#f6f7fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
<table width="100%" style="padding:48px 16px;"><tr><td align="center">

<table style="max-width:520px;width:100%;">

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
<img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png"
width="26"
style="background:#f3f4f6;padding:12px;border-radius:50%;" />
</div>

<h1 style="text-align:center;font-size:22px;margin:0 0 8px;">
Subscription Canceled
</h1>

<p style="text-align:center;color:#6b7280;font-size:14px;margin-bottom:28px;">
${userName ? `Hi ${userName}, your` : "Your"} WiseReply Pro subscription has been canceled.
${cancelDate ? `Your Pro access ended on <strong style="color:#374151;">${cancelDate}</strong>.` : ""}
Your account is now on the free plan.
</p>

<table width="100%" style="background:#fafafa;border-radius:10px;padding:18px;margin-bottom:28px;">
<tr>
<td style="font-size:13px;color:#6b7280;">Status</td>
<td align="right">
<span style="font-size:12px;font-weight:600;color:#6b7280;background:#f3f4f6;padding:4px 10px;border-radius:20px;">
Canceled
</span>
</td>
</tr>

${
  cancelDate
    ? `
<tr>
<td style="font-size:13px;color:#6b7280;padding-top:8px;">Ended on</td>
<td align="right" style="font-size:13px;font-weight:500;padding-top:8px;">
${cancelDate}
</td>
</tr>`
    : ""
}
</table>

<div style="text-align:center;">
<a href="https://wisereply.site/subscription"
style="background:#111111;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;">
Re-Subscribe
</a>
</div>

<p style="margin-top:24px;font-size:12px;color:#9ca3af;text-align:center;">
We’d love your feedback — just drop us an email anytime.
</p>

</td></tr>

<tr><td align="center" style="padding-top:18px;">
<p style="font-size:12px;color:#d1d5db;"> © ${new Date().getFullYear()} WiseReply. All rights reserved.</p>
</td></tr>

</table>
</td></tr></table>
</body>
</html>`;
}
