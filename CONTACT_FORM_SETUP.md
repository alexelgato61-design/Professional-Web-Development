# Contact Form Email Configuration Guide

The contact form has been configured to send emails to the admin when users submit the form. Here's how to set it up:

## Prerequisites

The following packages have been installed:
- `nodemailer` - For sending emails
- `@types/nodemailer` - TypeScript types

## Configuration Steps

### 1. Environment Variables Setup

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Update `.env.local` with your email credentials:

#### Gmail Configuration (Recommended for testing)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
ADMIN_EMAIL=admin@yourcompany.com
```

**Important for Gmail**: 
- You must use an "App Password" instead of your regular password
- Enable 2-Factor Authentication on your Gmail account
- Generate an App Password: Google Account > Security > App passwords
- Use the generated 16-character password in `SMTP_PASS`

#### Other Email Providers

**Outlook/Hotmail**:
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

**Yahoo**:
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password
```

**SendGrid (Professional)**:
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
```

### 2. How It Works

When a user submits the contact form:

1. **Admin Email**: You receive a professional email with all the form data
2. **Auto-Reply**: The user receives a confirmation email thanking them
3. **Form Validation**: Both client-side and server-side validation
4. **Error Handling**: Graceful error messages if email sending fails

### 3. Email Templates

The system includes two professionally designed HTML email templates:

- **Admin Notification**: Contains all form data in a structured format
- **User Confirmation**: A thank you message with next steps

### 4. Features

- ✅ HTML email templates with professional design
- ✅ Both admin notification and user auto-reply
- ✅ Form validation (required fields)
- ✅ Error handling and user feedback
- ✅ Bilingual support (English/Spanish)
- ✅ Responsive email design
- ✅ Contact information included
- ✅ Professional branding

### 5. Security Considerations

- Environment variables are used for sensitive data
- SMTP credentials are never exposed to the client
- Form data is validated server-side
- Rate limiting can be added if needed

### 6. Testing

1. Set up your email credentials in `.env.local`
2. Start the development server: `npm run dev`
3. Navigate to `/contact`
4. Fill out and submit the form
5. Check both your admin email and the user's email

### 7. Production Deployment

For production, make sure to:

1. Set all environment variables in your hosting platform
2. Use a professional email service (Gmail, SendGrid, etc.)
3. Update `NEXTAUTH_URL` to your domain
4. Test the contact form after deployment

### 8. Troubleshooting

**Common Issues**:

- **"Authentication failed"**: Check SMTP credentials and app password
- **"Connection timeout"**: Verify SMTP host and port
- **"Email not received"**: Check spam folder, verify ADMIN_EMAIL
- **"SSL/TLS errors"**: Ensure SMTP_SECURE setting matches your provider

**Debug Mode**:
Add `console.log` statements in `/api/contact/route.ts` to debug issues.

### 9. Customization

You can customize:
- Email templates in `/api/contact/route.ts`
- Form fields in `/components/Contact.tsx`
- Translations in `/contexts/LanguageContext.tsx`
- Styling and layout

## Support

If you encounter any issues, check:
1. Environment variables are set correctly
2. Email provider allows SMTP access
3. Network/firewall doesn't block SMTP ports
4. Credentials are valid and have necessary permissions