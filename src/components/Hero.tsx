import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Shield, 
  Map, 
  FileEdit, 
  IndianRupee, 
  BarChart3,
  Sparkles,
  Bot,
  CheckCircle,
  ArrowRight,
  Star,
  TrendingUp,
  Users,
  Lock,
  Zap,
  Award,
  Globe
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  const features = [
    {
      icon: Bot,
      title: "AI Assistant",
      description: "Get instant guidance on ownership verification, compliance, and documentation",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Shield,
      title: "Fraud Detection",
      description: "AI-powered fraud detection and compliance checking for secure transactions",
      gradient: "from-red-500 to-orange-500",
    },
    {
      icon: Map,
      title: "Geospatial Verification",
      description: "Satellite analysis and GPS verification to detect encroachments",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: FileEdit,
      title: "Auto-Documentation",
      description: "Generate legally compliant documents with AI-powered automation",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: IndianRupee,
      title: "AI Valuation",
      description: "Fair market value estimation using AI and comparable sales analysis",
      gradient: "from-yellow-500 to-amber-500",
    },
    {
      icon: BarChart3,
      title: "Policy Insights",
      description: "Data-driven insights for urban and rural land governance planning",
      gradient: "from-violet-500 to-purple-500",
    },
  ];

  const stats = [
    { value: "94.3%", label: "Fraud Detection Rate", icon: Shield },
    { value: "65%", label: "Faster Processing", icon: Zap },
    { value: "₹84Cr+", label: "Fraud Prevented", icon: TrendingUp },
    { value: "10,000+", label: "Verified Properties", icon: Award },
  ];

  const benefits = [
    "Prevent fraudulent land transactions with AI-powered verification",
    "Discover complete ownership history in seconds",
    "Identify legal disputes and encumbrances automatically",
    "Save time and reduce legal risks significantly",
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Real Estate Investor",
      content: "Bhoomitra helped me avoid a fraudulent property deal. The AI verification saved me ₹2.5 Cr!",
      rating: 5,
    },
    {
      name: "Priya Gupta",
      role: "Legal Professional",
      content: "Document generation feature is incredible. What took days now takes minutes.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "First-time Buyer",
      content: "The AI assistant made the complex land buying process so simple and transparent.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 hover:shadow-lg transition-shadow">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Land Governance Platform</span>
              </Badge>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl text-gray-900 leading-tight font-extrabold tracking-tight font-[Alata] font-normal">
                Land Transactions
                <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  10x Faster
                </span>
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  100x Transparent
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Eliminate fraud, automate compliance, and ensure complete transparency 
                in land buying, registration, and governance with advanced AI technology.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onGetStarted}
                  className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all group"
                >
                  <Bot className="w-5 h-5" />
                  Try AI Assistant
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="gap-2 border-2 hover:bg-gray-50 shadow-sm hover:shadow-md transition-all"
                >
                  <Map className="w-5 h-5" />
                  Explore Platform
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 border-2 border-white"></div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-xs text-gray-600">Trusted by 10,000+ users</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-blue-400 rounded-3xl transform rotate-3 opacity-20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1669003152238-5bd17a5bb19c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMGxhbmQlMjBhZXJpYWx8ZW58MXx8fHwxNzYxNDA5NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Aerial view of property land"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover relative transform hover:scale-105 transition-transform duration-500"
              />
              
              {/* Floating Stats Card */}
              <Card className="absolute -bottom-6 -left-6 p-4 shadow-xl bg-white/90 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl text-gray-900">94.3%</div>
                    <p className="text-xs text-gray-600">Fraud Detection</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="text-4xl text-gray-900 mb-2">{stat.value}</div>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              Platform Features
            </Badge>
            <h2 className="mb-4 text-gray-900">
              Complete AI-Powered Land Governance Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Six powerful AI modules designed to make land transactions secure, fast, and transparent
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 hover:shadow-2xl transition-all duration-300 border-0 bg-white group cursor-pointer hover:-translate-y-2"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm">Learn more</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-400 to-pink-400 rounded-3xl transform -rotate-3 opacity-20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWdhbCUyMGRvY3VtZW50JTIwcGFwZXJzfGVufDF8fHx8MTc2MTQwOTcwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Legal documents"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover relative"
              />
              
              {/* Floating Feature Badge */}
              <Card className="absolute -top-4 -right-4 p-4 shadow-xl bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">100% Secure</p>
                    <p className="text-sm text-gray-900">Encrypted</p>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="space-y-8">
              <div>
                <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100">
                  Why Bhoomitra
                </Badge>
                <h2 className="mb-6 text-gray-900">
                  Trusted by Buyers, Investors & Legal Professionals
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our platform provides comprehensive land verification services to
                  protect your investment and ensure complete legal compliance with
                  cutting-edge AI technology.
                </p>
              </div>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-emerald-50 transition-colors group">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-emerald-500 transition-colors">
                      <CheckCircle className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-gray-700 leading-relaxed">{benefit}</p>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg" 
                className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all group"
                onClick={onGetStarted}
              >
                Start Verification
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">
              Testimonials
            </Badge>
            <h2 className="mb-4 text-gray-900">
              Loved by Thousands of Users
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See what our customers say about their experience with Bhoomitra
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-shadow border-0 bg-white">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10"></div>
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              <Globe className="w-3 h-3 mr-2" />
              Join the Revolution
            </Badge>
            
            <h2 className="text-white text-4xl md:text-5xl lg:text-6xl">
              Ready to Verify Your Land Purchase?
            </h2>
            
            <p className="text-xl text-emerald-50 max-w-2xl mx-auto leading-relaxed">
              Join thousands of buyers, investors, and legal professionals who
              trust Bhoomitra for secure and transparent land transactions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                variant="secondary"
                onClick={onGetStarted}
                className="gap-2 shadow-xl hover:shadow-2xl transition-all group bg-white hover:bg-gray-50"
              >
                Get Started Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-2 border-white text-[rgb(255,255,255)] hover:bg-white/10 hover:text-white"
              >
                <Map className="w-5 h-5" />
                Schedule Demo
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
              <div className="flex items-center gap-2 text-white/90">
                <Shield className="w-5 h-5" />
                <span className="text-sm">Bank-Grade Security</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Lock className="w-5 h-5" />
                <span className="text-sm">Encrypted Data</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <Award className="w-5 h-5" />
                <span className="text-sm">ISO Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
