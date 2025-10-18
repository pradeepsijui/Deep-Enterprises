import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, mobile, email, service, message } = await request.json();

    // -------------------------------------------------------------------
    // !! IMPORTANT !!
    // You must use an "App Password" for Gmail, not your regular password.
    // 1. Go to: https://myaccount.google.com/
    // 2. Go to Security -> 2-Step Verification (turn it on)
    // 3. Go to Security -> App Passwords
    // 4. Generate a new password for "Mail" on "Other (Custom name)"
    // 5. Use the 16-character password it gives you below.
    // -------------------------------------------------------------------
    
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Or your email provider
      auth: {
        user: 'pradeepsijui@gmail.com', // Replace with your email
        pass: 'nggr bhbv iila xwyq', // Replace with your App Password
      },
    });

    const mailOptions = {
      from: 'pradeepsijui@gmail.com', // Sender address (your email)
      to: 'dentrerprises@gmail.com', // Receiver address (your email)
      subject: `New Contact Form Message from ${name}`,
      html: `
        <h2>New Message from Deep Enterprises Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Service Inquiry:</strong> ${service}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Message sent successfully!' }, { status: 200 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Failed to send message.' }, { status: 500 });
  }
}