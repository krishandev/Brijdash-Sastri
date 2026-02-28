import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#7A1F1F] text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-orange-400 mb-4">
            Brijdash Sastri
          </h2>
          <p className="text-sm leading-relaxed">
            श्रीमद्भागवत कथाकार एवं भजन गायक।  
            धार्मिक कार्यक्रम, भागवत सप्ताह एवं भजन संध्या हेतु संपर्क करें।  
            रीवा (म.प्र.) एवं आसपास उपलब्ध।
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/bhagwat-katha">Bhagwat Katha</Link></li>
            <li><Link href="/bhajan-sandhya">Bhajan Sandhya</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            Our Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>श्रीमद्भागवत कथा</li>
            <li>भजन संध्या</li>
            <li>संगीत साधना केन्द्र</li>
            <li>म्यूजिक क्लासेस</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            Contact Us
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <Phone size={18} />
            <a href="tel:9752952327">97529 52327</a>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <MessageCircle size={18} />
            <a
              href="https://wa.me/919752952327"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp करें
            </a>
          </div>

          <div className="flex items-start gap-2 text-sm">
            <MapPin size={18} />
            <p>
              रिंग रोड, रतहरी, रीवा (म.प्र.)
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black text-center py-4 text-sm">
        © {new Date().getFullYear()} Brijdash Sastri | All Rights Reserved
      </div>
    </footer>
  );
}