import { Resend } from "resend";
import { subscriptionActivatedHtml } from "./templates/subscription-activated";
import { subscriptionRenewedHtml } from "./templates/subscription-renewed";
import { subscriptionCanceledHtml } from "./templates/subscription-canceled";
import { paymentFailedHtml } from "./templates/payment-failed";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.EMAIL_FROM ?? "WiseReply <noreply@wisereply.site>";

export async function sendSubscriptionActivatedEmail({
  to,
  userName,
  plan,
  billing,
  renewsAt,
}: {
  to: string;
  userName?: string;
  plan: string;
  billing: string;
  renewsAt?: string | null;
}) {
  const { error } = await resend.emails.send({
    from: FROM,
    to,
    subject: "Welcome to WiseReply Pro 🎉",
    html: subscriptionActivatedHtml({ userName, plan, billing, renewsAt }),
  });
  if (error) console.error("Resend activation error:", error);
}

export async function sendSubscriptionRenewedEmail({
  to,
  userName,
  billing,
  renewsAt,
}: {
  to: string;
  userName?: string;
  billing: string;
  renewsAt?: string | null;
}) {
  const { error } = await resend.emails.send({
    from: FROM,
    to,
    subject: "Your WiseReply Pro subscription has been renewed",
    html: subscriptionRenewedHtml({ userName, billing, renewsAt }),
  });
  if (error) console.error("Resend renewal error:", error);
}

export async function sendSubscriptionCanceledEmail({
  to,
  userName,
  canceledAt,
}: {
  to: string;
  userName?: string;
  canceledAt?: string | null;
}) {
  const { error } = await resend.emails.send({
    from: FROM,
    to,
    subject: "Your WiseReply subscription has been canceled",
    html: subscriptionCanceledHtml({ userName, canceledAt }),
  });
  if (error) console.error("Resend canceled error:", error);
}

export async function sendPaymentFailedEmail({
  to,
  userName,
  nextRetryAt,
}: {
  to: string;
  userName?: string;
  nextRetryAt?: string | null;
}) {
  const { error } = await resend.emails.send({
    from: FROM,
    to,
    subject: "Action required: payment failed for WiseReply Pro",
    html: paymentFailedHtml({ userName, nextRetryAt }),
  });
  if (error) console.error("Resend payment failed error:", error);
}
