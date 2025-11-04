import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Email configuration
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, customService, message } = body;

    // Validate required fields
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = createTransporter();

    // Verify connection
    try {
      await transporter.verify();
    } catch (error) {
      console.error('SMTP connection failed:', error);
      return NextResponse.json(
        { error: 'Email service unavailable' },
        { status: 503 }
      );
    }

    // Determine the service type
    const serviceType = service === 'Others' || service === 'Otros' 
      ? customService 
      : service;

    // Email content for admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; text-align: center;">New Contact Form Submission</h1>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Contact Details</h2>
          
          <div style="margin: 20px 0;">
            <strong style="color: #667eea;">Name:</strong>
            <p style="margin: 5px 0; color: #333;">${name}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <strong style="color: #667eea;">Email:</strong>
            <p style="margin: 5px 0; color: #333;"><a href="mailto:${email}" style="color: #667eea;">${email}</a></p>
          </div>
          
          ${phone ? `
          <div style="margin: 20px 0;">
            <strong style="color: #667eea;">Phone:</strong>
            <p style="margin: 5px 0; color: #333;"><a href="tel:${phone}" style="color: #667eea;">${phone}</a></p>
          </div>
          ` : ''}
          
          <div style="margin: 20px 0;">
            <strong style="color: #667eea;">Service Interest:</strong>
            <p style="margin: 5px 0; color: #333;">${serviceType}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <strong style="color: #667eea;">Message:</strong>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 5px 0; color: #333; line-height: 1.6;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666;">
            <p>This message was sent from your website contact form.</p>
            <p><small>Received on: ${new Date().toLocaleString()}</small></p>
          </div>
        </div>
      </div>
    `;

    // Email content for client (auto-reply)
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; text-align: center;">Thank You for Contacting Us!</h1>
        </div>
        
        <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <p style="color: #333; font-size: 16px; line-height: 1.6;">Hi ${name},</p>
          
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            Thank you for reaching out to us! We have received your inquiry about <strong>${serviceType}</strong> 
            and appreciate your interest in our services.
          </p>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #667eea;">
            <h3 style="color: #667eea; margin-top: 0;">What's Next?</h3>
            <ul style="color: #333; line-height: 1.6;">
              <li>Our team will review your message within 24 hours</li>
              <li>We'll contact you via email or phone to discuss your project</li>
              <li>We'll provide you with a detailed proposal and timeline</li>
            </ul>
          </div>
          
          <p style="color: #333; font-size: 16px; line-height: 1.6;">
            In the meantime, feel free to explore our portfolio and services on our website. 
            If you have any urgent questions, don't hesitate to contact us directly.
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL || 'https://yourwebsite.com'}" 
               style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                      color: white; 
                      padding: 12px 30px; 
                      text-decoration: none; 
                      border-radius: 25px; 
                      display: inline-block; 
                      font-weight: bold;">
              Visit Our Website
            </a>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; color: #666;">
            <p>Best regards,<br>The Development Team</p>
            <p><small>This is an automated response. Please do not reply to this email.</small></p>
          </div>
        </div>
      </div>
    `;

    // Send email to admin
    const adminMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: `New Contact Form Submission - ${serviceType}`,
      html: adminEmailHtml,
      replyTo: email,
    };

    // Send auto-reply to client
    const clientMailOptions = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: 'Thank you for contacting us - We\'ll be in touch soon!',
      html: clientEmailHtml,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(clientMailOptions)
    ]);

    return NextResponse.json(
      { message: 'Emails sent successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}