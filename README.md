# SolarGrid Solutions - Off-Grid Solar Panel Installation Website

A professional, responsive website for an off-grid solar panel installation company, built with React and designed for deployment on AWS S3 with optional CloudFront distribution.

## 🌟 Features

- **Modern React Application**: Built with React 19 and Vite for optimal performance
- **Responsive Design**: Mobile-first design that works on all devices
- **Professional UI**: Clean, modern interface using Tailwind CSS and shadcn/ui components
- **Interactive Components**: Contact forms, navigation, and smooth scrolling
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **AWS Ready**: Configured for deployment to S3 with CloudFront CDN

## 🏗️ Architecture

### Frontend
- **React 19**: Latest React with modern hooks and features
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality React components
- **Lucide Icons**: Beautiful, customizable icons

### Infrastructure
- **AWS S3**: Static website hosting
- **CloudFront**: Global CDN for fast content delivery (optional)
- **Terraform**: Infrastructure as Code for reproducible deployments

## 📁 Project Structure

```
solar-grid-solutions/
├── src/
│   ├── assets/          # Images and static assets
│   ├── components/      # React components
│   │   └── ui/         # shadcn/ui components
│   ├── App.jsx         # Main application component
│   ├── App.css         # Global styles
│   └── main.jsx        # Application entry point
├── terraform/          # Infrastructure configuration
├── public/             # Public assets
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- AWS CLI (for deployment)
- Terraform (for infrastructure)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd solar-grid-solutions
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🌐 Deployment

### AWS S3 + CloudFront Deployment

1. **Configure AWS credentials**
   ```bash
   aws configure
   ```

2. **Initialize Terraform**
   ```bash
   cd terraform
   terraform init
   ```

3. **Plan deployment**
   ```bash
   terraform plan
   ```

4. **Deploy infrastructure**
   ```bash
   terraform apply
   ```

5. **Build and upload website**
   ```bash
   pnpm run build
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

### Environment Variables

The Terraform configuration supports the following variables:

- `enable_cloudfront`: Enable CloudFront distribution (default: true)
- `domain_name`: Custom domain name (optional)
- `environment`: Environment name (default: "production")

Example:
```bash
terraform apply -var="enable_cloudfront=false" -var="environment=staging"
```

## 📱 Website Sections

### 1. Hero Section
- Compelling headline and call-to-action
- Professional solar panel background image
- Clear value proposition

### 2. Services
- Off-grid solar systems
- Battery storage solutions
- System monitoring
- Warranty and support

### 3. Benefits
- Energy independence
- Cost savings
- Environmental impact
- Property value increase

### 4. About Us
- Team expertise and experience
- Certifications and credentials
- Customer statistics

### 5. Testimonials
- Real customer reviews
- Star ratings
- Location information

### 6. Contact
- Contact form
- Business information
- Service area details

## 🎨 Design System

### Colors
- Primary: Yellow (#EAB308) - Solar energy theme
- Secondary: Gray scale for text and backgrounds
- Accent colors for different service categories

### Typography
- Clean, modern fonts
- Proper hierarchy with headings and body text
- Responsive font sizes

### Components
- Consistent button styles
- Card layouts for content sections
- Form inputs with validation
- Navigation with mobile menu

## 🔧 Development

### Available Scripts

- `pnpm run dev`: Start development server
- `pnpm run build`: Build for production
- `pnpm run preview`: Preview production build
- `pnpm run lint`: Run ESLint

### Code Style
- ESLint configuration included
- Consistent component structure
- Proper prop types and validation

## 📊 Performance

- Optimized images and assets
- Code splitting and lazy loading
- Minimal bundle size
- Fast loading times with CDN

## 🔒 Security

- No sensitive data in frontend code
- Secure form handling
- HTTPS enforcement
- Content Security Policy headers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or support, please contact:
- Email: info@solargridsolutions.com
- Phone: (555) 123-SOLAR

## 🚀 Future Enhancements

- Customer portal integration
- Solar calculator tool
- Blog/news section
- Multi-language support
- Advanced analytics
- CRM integration

---

Built with ❤️ for sustainable energy solutions

