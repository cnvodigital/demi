import { NextResponse } from 'next/server'

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Phone validation regex (basic South African format)
const phoneRegex = /^(\+27|0)[0-9]{9,10}$/

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullName, email, phone, businessName, message } = body

    // Validation
    if (!fullName || !email || !phone || !message) {
      return NextResponse.json(
        { message: 'Please fill in all required fields.' },
        { status: 400 }
      )
    }

    // Validate full name (minimum 2 characters)
    if (fullName.trim().length < 2) {
      return NextResponse.json(
        { message: 'Please enter a valid full name.' },
        { status: 400 }
      )
    }

    // Validate email format
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    // Validate phone format
    const cleanPhone = phone.replace(/\s/g, '')
    if (!phoneRegex.test(cleanPhone)) {
      return NextResponse.json(
        { message: 'Please enter a valid South African phone number.' },
        { status: 400 }
      )
    }

    // Validate message length
    if (message.trim().length < 10) {
      return NextResponse.json(
        { message: 'Please provide a more detailed message (at least 10 characters).' },
        { status: 400 }
      )
    }

    // In a production environment, you would:
    // 1. Send an email notification using a service like SendGrid, Resend, or AWS SES
    // 2. Store the submission in a database
    // 3. Send a confirmation email to the user

    // For now, we'll just log the submission
    console.log('[v0] Contact form submission received:', {
      fullName,
      email,
      phone,
      businessName: businessName || 'Not provided',
      message,
      timestamp: new Date().toISOString()
    })

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Return success response
    return NextResponse.json(
      { 
        message: 'Thank you for your message! We will get back to you within 24 hours.',
        success: true
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('[v0] Contact form error:', error)
    return NextResponse.json(
      { message: 'An error occurred while processing your request. Please try again later.' },
      { status: 500 }
    )
  }
}
