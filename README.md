# Aggarwal Hospital Management Tool

A professional web application for managing hospital correspondence and purchase orders.

## Features
- **Letter Generation**: Create Appointment and Joining letters as A4 PDFs.
- **Order Management**: Generate purchase orders for Ethicare Pharma, Vega Biotech, and Mindwave Healthcare.
- **A4 Standardized**: Layouts are optimized for professional A4 printing.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```

## Scaling for Production (Vercel)

This project is configured to be deployed on **Vercel** via **GitHub**.

### Deployment Steps:
1. **Push to GitHub**: Initialize a Git repository and push your code to GitHub.
2. **Connect to Vercel**:
   - Go to [Vercel](https://vercel.com).
   - Click **New Project**.
   - Import your GitHub repository.
3. **Configure Settings**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. **Deploy**: Click **Deploy**. Vercel will automatically build and host your application.

## Technologies
- [Vite](https://vitejs.dev/)
- HTML5 / CSS3 / JavaScript
- [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/) for PDF generation.
