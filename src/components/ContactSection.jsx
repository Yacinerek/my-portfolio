import {
  
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitch,
  Twitter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
    }, 1500);
  };
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="flex justify-center">
          <div className="max-w-md w-full">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Contact Information
            </h3>

            <div className="space-y-6 flex flex-col items-center">
              <div className="flex items-start space-x-4 w-full max-w-xs">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />{" "}
                </div>
                <div className="text-center md:text-left">
                  <h4 className="font-medium">Email</h4>
                  <a
                    
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    ycine2426@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4 w-full max-w-xs">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />{" "}
                </div>
                <div className="text-center md:text-left">
                  <h4 className="font-medium">Phone/WhatsApp</h4>
                  <a
                    
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +213561386812
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4 w-full max-w-xs">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />{" "}
                </div>
                <div className="text-center md:text-left">
                  <h4 className="font-medium">Location</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    Alger, Draria
                  </a>
                </div>
              </div>
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
};