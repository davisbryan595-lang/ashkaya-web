import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e5265581-d904-42fe-8315-4e2b69f7fed4",
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          service: formData.service,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "Request Received!",
          description: "We'll contact you shortly to provide a free quote.",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          address: "",
          service: "",
          message: ""
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to submit the form. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred while submitting the form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-24 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Get Your <span className="text-neon">Free Quote</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Ready to reclaim your space? Contact us today for fast, reliable service
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-2 border-neon/30 bg-gradient-dark text-background shadow-neon">
              <CardHeader>
                <CardTitle className="text-background flex items-center gap-2">
                  <Phone className="w-5 h-5 text-neon" />
                  Call Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a href="tel:+17868262435" className="text-xl font-bold text-neon hover:text-neon/80 transition-colors">
                  (786) 826-2435
                </a>
                <p className="text-sm text-background/80 mt-2">Available 24/7 for emergencies</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-neon/30 bg-gradient-dark text-background shadow-neon">
              <CardHeader>
                <CardTitle className="text-background flex items-center gap-2">
                  <Mail className="w-5 h-5 text-neon" />
                  Email Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a href="mailto:info@ashkaya.com" className="text-lg font-bold text-neon hover:text-neon/80 transition-colors break-all">
                  info@ashkaya.com
                </a>
                <p className="text-sm text-background/80 mt-2">We respond within 1 hour</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-neon/30 bg-gradient-dark text-background shadow-neon">
              <CardHeader>
                <CardTitle className="text-background flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-neon" />
                  Service Area
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-bold text-background">San Diego County</p>
                <p className="text-sm text-background/80 mt-2">& surrounding areas</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-border hover:border-neon transition-colors shadow-strong">
              <CardHeader>
                <CardTitle className="text-2xl">Request a Free Estimate</CardTitle>
                <CardDescription className="text-base">Fill out the form below and we'll get back to you within 1 hour</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input 
                        id="name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required 
                        className="border-2 focus:border-neon"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input 
                        id="phone" 
                        name="phone"
                        type="tel" 
                        value={formData.phone}
                        onChange={handleChange}
                        required 
                        className="border-2 focus:border-neon"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input 
                      id="email" 
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                      className="border-2 focus:border-neon"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Service Address</Label>
                    <Input 
                      id="address" 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="City, Zip Code"
                      className="border-2 focus:border-neon"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Type of Service</Label>
                    <select 
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange as any}
                      className="w-full h-10 px-3 py-2 rounded-md border-2 border-input bg-background focus:border-neon focus:outline-none"
                    >
                      <option value="">Select a service...</option>
                      <option value="residential">Residential Junk Removal</option>
                      <option value="commercial">Commercial Junk Removal</option>
                      <option value="construction">Construction Junk Removal</option>
                      <option value="garage">Garage Cleanout</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message / Description</Label>
                    <Textarea 
                      id="message" 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4} 
                      placeholder="Tell us about your junk removal needs..."
                      className="border-2 focus:border-neon resize-none"
                    />
                  </div>

                  <Button type="submit" variant="hero" size="lg" className="w-full md:w-auto" disabled={isLoading}>
                    {isLoading ? "Submitting..." : "Request Free Quote"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
