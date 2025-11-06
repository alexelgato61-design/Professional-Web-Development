# EmailJS Setup Guide

This project uses **EmailJS** for the contact form. Follow these steps to get it working:

## 📋 Prerequisites
- An email account (Gmail, Outlook, Yahoo, etc.)
- 5 minutes of setup time

## 🚀 Setup Steps

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** and create a free account
3. Verify your email address

### 2. Add Email Service
1. In the EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection steps:
   - For **Gmail**: Sign in with your Google account
   - For **Outlook**: Sign in with your Microsoft account
   - For **Others**: Use SMTP settings
5. Copy the **Service ID** (e.g., `service_abc123`)

### 3. Create Email Template
1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Use this template structure:

**Subject Line:**
```
New Contact Form Submission from {{from_name}}
```

**Email Body:**
```html
<h2>New Contact Form Submission</h2>

<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Service Interested:</strong> {{service}}</p>

<h3>Message:</h3>
<p>{{message}}</p>

<hr>
<p style="color: #888; font-size: 12px;">This email was sent from your website contact form.</p>
```

4. Set **"Send To"**: `Administracion@paguinasweb.com`
5. Save the template and copy the **Template ID** (e.g., `template_xyz789`)

### 4. Get Your Public Key
1. Go to **"Account"** → **"General"**
2. Find your **Public Key** (e.g., `your_public_key_here`)
3. Copy it

### 5. Configure Environment Variables
1. Create a file named `.env.local` in the project root
2. Add your EmailJS credentials:

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Replace the example values with your actual IDs from EmailJS

### 6. Test the Contact Form
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000/contact](http://localhost:3000/contact)
3. Fill out and submit the form
4. Check your email at `Administracion@paguinasweb.com`

## 📊 EmailJS Free Tier Limits
- **200 emails/month** for free
- Emails are sent in real-time
- Email delivery tracking available in dashboard

## 🔒 Security Features
- Public Key is safe to expose (client-side)
- Domain restrictions available in EmailJS dashboard
- CAPTCHA integration available for bot protection

## 🛠️ Troubleshooting

### Emails not sending?
1. Check your `.env.local` file has correct IDs
2. Verify email service is connected in EmailJS dashboard
3. Check browser console for error messages
4. Ensure you haven't exceeded free tier limits (200/month)

### Getting 403 errors?
1. Add your domain to allowed origins in EmailJS dashboard
2. For localhost, add `http://localhost:3000`

### Template variables not showing?
1. Make sure template variable names match exactly: `{{from_name}}`, `{{from_email}}`, etc.
2. Check template is active in EmailJS dashboard

## 📚 Additional Resources
- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [React Integration Guide](https://www.emailjs.com/docs/examples/reactjs/)
- [Template Variables](https://www.emailjs.com/docs/user-guide/template-variables/)

## ✅ What Changed?
- Replaced Nodemailer with EmailJS
- No backend API route needed (`/api/contact` deleted)
- Simplified environment variables (3 instead of 6)
- Contact form now sends directly from browser
- No SMTP credentials needed

Your contact form is now ready to use! 🎉
