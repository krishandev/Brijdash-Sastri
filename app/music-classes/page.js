import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";

export const metadata = {
  title: "संगीत साधना केन्द्र | बृजदास शास्त्री जी | रीवा (म.प्र.)",
  description:
    "गायन, हार्मोनियम, तबला, बांसुरी, ऑर्गन, ऑक्टोपैड एवं ढोलक की शिक्षा – रीवा (मध्यप्रदेश)।",
};

export default function MusicClassesPage() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-orange-50 to-yellow-100 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              संगीत साधना केन्द्र
              <span className="block text-orange-600 mt-2">
                बृजदास शास्त्री जी
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              गायन, हार्मोनियम, तबला, बांसुरी, ऑर्गन, ऑक्टोपैड एवं ढोलक की शिक्षा।
              रीवा (म.प्र.) में प्रवेश प्रारंभ।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9752952327"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Phone size={18} /> एडमिशन हेतु संपर्क करें
              </a>

              <a
                href="https://wa.me/919752952327?text=नमस्कार,%20मुझे%20संगीत%20क्लास%20की%20जानकारी%20चाहिए।"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <MessageCircle size={18} /> WhatsApp करें
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-[420px] md:h-[520px] bg-white p-3 rounded-3xl shadow-xl">
            <Image
              src="/brijdas5.png"
              alt="संगीत क्लास"
              fill
              className="object-cover object-top rounded-2xl"
            />
          </div>

        </div>
      </section>


      {/* INSTRUMENTS SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            सिखाए जाने वाले वाद्य
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">

            {[
              "गायन",
              "हार्मोनियम",
              "तबला",
              "बांसुरी",
              "ऑर्गन",
              "ऑक्टोपैड",
              "ढोलक",
            ].map((instrument, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-orange-600">
                  {instrument}
                </h3>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* WHY JOIN US */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            क्यों चुनें हमारा संगीत केन्द्र?
          </h2>

          <div className="mt-10 grid md:grid-cols-3 gap-8 text-gray-600">

            <div className="bg-white p-8 rounded-2xl shadow-md">
              🎓 अनुभवी मार्गदर्शन  
              <p className="mt-4">
                वर्षों का अनुभव एवं व्यक्तिगत प्रशिक्षण।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              🎵 आध्यात्मिक वातावरण  
              <p className="mt-4">
                शांत एवं सकारात्मक वातावरण में शिक्षा।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              🕒 लचीला समय  
              <p className="mt-4">
                विद्यार्थियों की सुविधा अनुसार समय।
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ADDRESS SECTION */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          संपर्क एवं पता
        </h2>

        <div className="mt-8 flex flex-col items-center gap-4 text-gray-600">

          <div className="flex items-center gap-2">
            <MapPin />
            <p>
              स्वराज एजेंसी के सामने, पटेल टाईल्स के बगल में,
              रिंग रोड, रतहरी, रीवा (म.प्र.)
            </p>
          </div>

          <p className="text-lg font-semibold text-orange-600">
            📱 97529 52327
          </p>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">
          आज ही संगीत सीखना प्रारंभ करें
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:9752952327"
            className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            📞 कॉल करें
          </a>

          <a
            href="https://wa.me/919752952327?text=नमस्कार,%20मुझे%20संगीत%20क्लास%20में%20एडमिशन%20चाहिए।"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            💬 WhatsApp करें
          </a>
        </div>
      </section>

    </main>
  );
}