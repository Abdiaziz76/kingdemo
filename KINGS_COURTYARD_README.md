# Kings Courtyard - Real Estate Funnel Demo

A high-converting luxury real estate landing page built with Next.js 15 and Tailwind CSS, designed to showcase the Kings Courtyard apartment project in Kilimani, Nairobi.

## 🎯 Project Overview

This demo recreates the look and layout of the Kings Courtyard project page with embedded GoHighLevel (GHL) form integration for lead capture and automated follow-up.

## 🚀 Features

- ✅ **Responsive Design**: Mobile-first approach with modern UI/UX
- ✅ **Hero Section**: Compelling headlines with clear CTAs
- ✅ **Image Slider**: Interactive showcase of project photos
- ✅ **Project Highlights**: Key features and amenities
- ✅ **Financing Options**: Flexible payment plans presentation
- ✅ **Lead Capture Form**: GHL integration ready with automation triggers
- ✅ **SEO Optimized**: Meta tags and OpenGraph for social sharing

## 📁 Project Structure

```
app/
├── projects/kings-courtyard/
│   └── page.tsx                 # Main project page
├── components/
│   ├── HeroSection.tsx         # Hero with background image & CTAs
│   ├── ImageSlider.tsx         # Interactive image carousel
│   ├── ProjectHighlights.tsx   # Features and amenities
│   ├── FinancingSection.tsx    # Payment options
│   └── GHLForm.tsx            # Lead capture form
└── globals.css                 # Tailwind CSS styles

public/images/kings-courtyard/   # Project images
```

## 🔗 Accessing the Demo

1. **Homepage**: `/` - Demo overview with navigation
2. **Kings Courtyard Page**: `/projects/kings-courtyard` - Full funnel experience

## 🛠 GoHighLevel (GHL) Integration

### Current Status
The form is currently a demo implementation. To activate GHL integration:

### Step 1: Replace Demo Form
In `app/components/GHLForm.tsx`, replace the demo form with actual GHL iframe:

```tsx
// Replace the demo form section with:
<iframe 
  src="https://api.leadconnectorhq.com/widget/form/YOUR_FORM_ID" 
  width="100%" 
  height="600" 
  frameBorder="0"
  title="Kings Courtyard Lead Form">
</iframe>
```

### Step 2: Configure GHL Automation
Set up the following automations in your GHL account:

#### Triggers:
- Form submission on Kings Courtyard page

#### Actions:
1. **Instant WhatsApp Message**:
   ```
   Hi {first_name}! Thank you for your interest in Kings Courtyard. 
   Our sales executive will call you within 2 hours to schedule your site visit.
   ```

2. **SMS Confirmation**:
   ```
   Thanks for contacting Kings Developers about Kings Courtyard! 
   Expect a call within 2 hours. For urgent inquiries: +254 700 000 000
   ```

3. **Email Follow-up**:
   - Send project brochure
   - Include floor plans and pricing

4. **CRM Actions**:
   - Tag: `kings-courtyard-lead`
   - Pipeline: "Kings Courtyard Demo"
   - Assign to sales rep
   - Add to smart list: "Kings Courtyard Interested"

### Step 3: Webhook Integration (Optional)
For advanced tracking, set up webhook to capture form submissions:

```javascript
// Example webhook handler (if needed)
export async function POST(request) {
  const data = await request.json();
  
  // Process GHL webhook data
  console.log('New Kings Courtyard lead:', data);
  
  // Additional processing (analytics, CRM sync, etc.)
  
  return Response.json({ success: true });
}
```

## 🎨 Customization

### Branding
- Update colors in Tailwind CSS classes (currently using yellow-500 theme)
- Replace placeholder images in `public/images/kings-courtyard/`
- Modify contact information in `GHLForm.tsx`

### Content Updates
- Edit project details in `ProjectHighlights.tsx`
- Update pricing in `FinancingSection.tsx`
- Modify hero headlines in `HeroSection.tsx`

### Images
Replace placeholder images with actual Kings Courtyard photos:
- `hero-bg.jpg` - Main hero background (1920x1080)
- `exterior-view.jpg` - Building exterior
- `living-room.jpg` - Interior living space
- `bedroom.jpg` - Master bedroom
- `amenities.jpg` - Rooftop facilities
- `location.jpg` - Area/location shots
- `gym.jpg` - Fitness center

## 📊 Funnel Analytics

Track conversion with these key metrics:
- Page views
- Form submissions
- Site visit bookings
- Lead to sale conversion

## 🚀 Deployment

This Next.js app can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any hosting provider supporting Node.js

## 📞 Support

For technical support or customization requests, contact the development team.

---

**Note**: This is a demo implementation. Ensure all legal requirements, privacy policies, and real estate regulations are met before going live.
