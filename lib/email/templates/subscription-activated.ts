export function subscriptionActivatedHtml({
  userName,
  plan,
  billing,
  renewsAt,
}: {
  userName?: string;
  plan: string;
  billing: string;
  renewsAt?: string | null;
}): string {
  const renewDate = renewsAt
    ? new Date(renewsAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Subscription Activated</title>
</head>

<body style="margin:0;background:#f6f7fb;font-family:'Outfit',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="padding:48px 16px;">
<tr>
<td align="center">

<table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

<!-- CARD -->
<tr>
<td style="
  background:#ffffff;
  border-radius:16px;
  padding:35px;
  border:1px solid #eaeaea;
  box-shadow:0 6px 20px rgba(0,0,0,0.03);
">

<!-- LOGO TOP RIGHT (TIGHT CORNER) -->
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

<!-- CELEBRATION ICON -->
<div style="text-align:center;margin:12px 0 24px;">
  <div style="display:inline-block;position:relative;">

    <!-- Left confetti -->
    <img src="https://cdn-icons-png.flaticon.com/512/929/929426.png"
      width="18"
      style="position:absolute;left:-18px;top:-8px;opacity:0.8;" />

    <!-- Main success -->
    <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
      width="28"
      style="background:#ecfdf5;padding:12px;border-radius:50%;" />

    <!-- Right sparkle -->
    <img src="https://cdn-icons-png.flaticon.com/512/616/616489.png"
      width="16"
      style="position:absolute;right:-16px;bottom:-6px;opacity:0.8;" />

  </div>
</div>

<!-- HEADING -->
<h1 style="
  margin:0 0 8px;
  font-size:22px;
  font-weight:600;
  color:#111827;
  text-align:center;
">
  You're on Pro 🎉
</h1>

<!-- SUBTEXT -->
<p style="
  margin:0 0 28px;
  font-size:14px;
  color:#6b7280;
  line-height:1.6;
  text-align:center;
">
  ${userName ? `Hi ${userName}, your` : "Your"} subscription is now active.
  You now have full access to all premium features.
</p>

<!-- PLAN BOX -->
<table width="100%" cellpadding="0" cellspacing="0"
  style="background:#fafafa;border-radius:10px;padding:18px 20px;margin-bottom:28px;">
  <tr>
    <td style="font-size:13px;color:#6b7280;">Plan</td>
    <td align="right" style="font-size:13px;font-weight:500;color:#111827;">
      ${plan} — ${billing}
    </td>
  </tr>

  ${
    renewDate
      ? `
  <tr>
    <td style="font-size:13px;color:#6b7280;padding-top:8px;">Next billing</td>
    <td align="right" style="font-size:13px;font-weight:500;color:#111827;padding-top:8px;">
      ${renewDate}
    </td>
  </tr>`
      : ""
  }

</table>

<!-- CTA -->
<table cellpadding="0" cellspacing="0" width="100%">
<tr>
<td align="center">
  <a href="https://wisereply.site/dashboard"
    style="
      display:inline-block;
      background:#111111;
      color:#ffffff;
      padding:13px 24px;
      font-size:14px;
      font-weight:500;
      text-decoration:none;
      border-radius:8px;
    ">
    Open dashboard
  </a>
</td>
</tr>
</table>

</td>
</tr>

<!-- FOOTER -->
<tr>
<td align="center" style="padding-top:18px;">
  <p style="margin:0;font-size:12px;color:#9ca3af;">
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
