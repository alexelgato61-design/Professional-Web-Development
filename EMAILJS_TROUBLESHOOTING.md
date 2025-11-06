# EmailJS Troubleshooting Guide

## 🔍 Issue: Emails Not Being Received

Based on your setup, here are the most common issues and solutions:

---

## ✅ Checklist (Do these in order)

### 1. **Verify EmailJS Template Settings**

Go to: https://dashboard.emailjs.com/admin/templates/template_z6hxe19

**Check the "To Email" field:**
- Should be set to: `Administracion@paguinasweb.com` or `{{to_email}}`
- If it's empty or wrong, the emails won't be delivered!

**Verify template variables exist:**
```
{{from_name}}
{{from_email}}
{{phone}}
{{service}}
{{message}}
```

### 2. **Check Email Service Connection**

Go to: https://dashboard.emailjs.com/admin/services/service_pcyq1d5

**Verify:**
- ✅ Service is connected (green checkmark)
- ✅ Service is active (not paused)
- ✅ Email account is verified
- ✅ No error messages showing

**If disconnected:**
- Click "Reconnect" and sign in again
- For Gmail: May need to reauthorize the app

### 3. **Check Spam/Junk Folder**

EmailJS emails often land in spam initially:
- Check the spam folder of `Administracion@paguinasweb.com`
- Mark as "Not Spam" if found
- Add the sender email to contacts

### 4. **Verify Template "To Email" Setting**

This is the **MOST COMMON** issue! 

In your template settings, find the "Settings" tab:
- Look for "To Email" or "Send To" field
- It should contain: `Administracion@paguinasweb.com`
- OR use the variable: `{{to_email}}`

### 5. **Check Browser Console for Errors**

Open browser DevTools (F12) → Console tab:

**Look for these errors:**

**Error: "User ID or Service ID invalid"**
- Solution: Double-check your Public Key in EmailJS dashboard

**Error: "Template ID not found"**
- Solution: Verify template ID is `template_z6hxe19`

**Error: "Failed to send email"**
- Solution: Check email service connection status

**Success message: "OK"**
- If you see this, the email was sent successfully!
- Check spam folder and EmailJS dashboard logs

### 6. **Check EmailJS Dashboard Logs**

Go to: https://dashboard.emailjs.com/admin

Look at "Email History" or "Logs":
- Shows if emails were sent successfully
- Shows any error messages
- Shows delivery status

### 7. **Verify Free Tier Limits**

Check if you've exceeded limits:
- Free tier: 200 emails/month
- Go to dashboard to see usage
- Upgrade if needed

---

## 🛠️ Common Fixes

### Fix 1: Template "To Email" is Empty

**Problem:** Template doesn't have recipient email set

**Solution:**
1. Go to template settings
2. Find "To Email" field
3. Enter: `Administracion@paguinasweb.com`
4. Save template
5. Test form again

### Fix 2: Email Service Disconnected

**Problem:** Gmail/Outlook connection expired

**Solution:**
1. Go to Email Services
2. Click your service (service_pcyq1d5)
3. Click "Reconnect" if needed
4. Sign in to your email account
5. Grant permissions

### Fix 3: Wrong Email Account Connected

**Problem:** Service connected to different email than intended

**Solution:**
1. Check which email the service is connected to
2. If wrong, disconnect and reconnect with correct account
3. Make sure it's the account for `Administracion@paguinasweb.com`

### Fix 4: Domain Restrictions

**Problem:** EmailJS blocking requests from localhost

**Solution:**
1. Go to Account → Security
2. Add allowed origins:
   - `http://localhost:3000`
   - `http://localhost:3001`
   - Your production domain
3. Save settings

---

## 🧪 Test EmailJS Directly

Test without your website to isolate the issue:

1. Go to: https://dashboard.emailjs.com/admin/templates/template_z6hxe19
2. Click "Test it" button
3. Fill in test values
4. Click "Send Test Email"
5. Check if you receive it at `Administracion@paguinasweb.com`

**If test email works:** Problem is in your code/config
**If test email fails:** Problem is in EmailJS setup

---

## 📋 Your Current Configuration

```javascript
Service ID: service_pcyq1d5
Template ID: template_z6hxe19
Public Key: 3WDsY9TsNV6Ypabpy
Recipient: Administracion@paguinasweb.com
```

---

## 🔧 Advanced Debugging

Add console logging to see what's being sent:

```javascript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  setSubmitStatus('idle');
  
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      service: formData.service === t('contact.form.service.others') ? formData.customService : formData.service,
      message: formData.message,
      to_email: 'Administracion@paguinasweb.com',
    };

    // ADD THIS LINE TO SEE WHAT'S BEING SENT
    console.log('Sending email with params:', templateParams);

    const result = await emailjs.send(
      'service_pcyq1d5',
      'template_z6hxe19',
      templateParams,
      '3WDsY9TsNV6Ypabpy'
    );

    // ADD THIS LINE TO SEE THE RESPONSE
    console.log('EmailJS Response:', result);
    
    setSubmitStatus('success');
    // ... rest of code
  } catch (error) {
    // ADD THIS LINE TO SEE THE ERROR DETAILS
    console.error('EmailJS Error:', error);
    setSubmitStatus('error');
  }
};
```

---

## 📞 Still Not Working?

1. **Check EmailJS Status Page:** https://status.emailjs.com/
2. **Contact EmailJS Support:** support@emailjs.com
3. **Share error messages** from browser console

---

## ✅ Quick Verification Steps

Run through this checklist:
- [ ] Template has "To Email" set to `Administracion@paguinasweb.com`
- [ ] Email service is connected and active
- [ ] Checked spam folder
- [ ] Browser console shows "OK" response
- [ ] EmailJS dashboard shows emails in history
- [ ] Test email from dashboard works
- [ ] Under 200 emails/month limit
- [ ] Public key is correct: `3WDsY9TsNV6Ypabpy`

If ALL checked and still not working, the issue is likely:
1. Wrong email account connected to service
2. Template "To Email" field is empty
3. Emails going to spam
