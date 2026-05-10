import os
import markdown as md
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail


def _markdown_to_html(text: str) -> str:
    body = md.markdown(text)
    return f"""<!DOCTYPE html>
<html><body style="font-family:sans-serif;max-width:800px;margin:auto;padding:24px">
{body}
</body></html>"""


def send_report(report_markdown: str) -> None:
    """Sends the automation report as an HTML email via SendGrid."""
    to_email = os.getenv("REPORT_EMAIL", "sushanth@avlokai.com")
    api_key = os.getenv("SENDGRID_API_KEY")

    html_body = _markdown_to_html(report_markdown)

    mail = Mail(
        from_email="noreply@avlokai.com",
        to_emails=to_email,
        subject="New Automation Discovery Report",
        html_content=html_body,
    )

    sg = SendGridAPIClient(api_key)
    response = sg.client.mail.send.post(request_body=mail.get())

    if not (200 <= response.status_code < 300):
        raise RuntimeError(
            f"SendGrid returned status {response.status_code}"
        )
