import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

export const metadata = {
  title: "भजन संध्या | बृजदास शास्त्री जी | रीवा (म.प्र.)",
  description:
    "भजन संध्या एवं कीर्तन कार्यक्रम हेतु संपर्क करें। बृजदास शास्त्री जी – रीवा (मध्यप्रदेश)।",
};

export default function BhajanSandhyaPage() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-yellow-50 to-orange-100 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              भजन संध्या एवं कीर्तन
              <span className="block text-orange-600 mt-2">
                बृजदास शास्त्री जी
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              भक्ति संगीत, कीर्तन एवं धार्मिक कार्यक्रम हेतु आमंत्रित करें।
              रीवा (म.प्र.) एवं आसपास उपलब्ध।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9752952327"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Phone size={18} /> बुकिंग हेतु संपर्क करें
              </a>

              <a
                href="https://wa.me/919752952327?text=नमस्कार%20गुरुजी,%20मैं%20भजन%20संध्या%20करवाना%20चाहता/चाहती%20हूँ।"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <MessageCircle size={18} /> WhatsApp करें
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative w-full h-[450px] md:h-[550px] bg-white p-3 rounded-3xl shadow-xl">
            <Image
              src="/brijdas5.png"
              alt="भजन संध्या"
              fill
              className="object-cover object-top rounded-2xl"
            />
          </div>

        </div>
      </section>


      {/* ABOUT BHAJAN SANDHYA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            भजन संध्या का महत्व
          </h2>

          <p className="mt-8 text-gray-600 leading-relaxed">
            भजन संध्या भक्तों के हृदय में भक्ति एवं शांति का संचार करती है।
            मधुर भजनों एवं कीर्तन के माध्यम से आध्यात्मिक वातावरण निर्मित होता है।
          </p>

        </div>
      </section>


      {/* PROGRAM TYPES */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            कार्यक्रम प्रकार
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                जागरण
              </h3>
              <p className="mt-4 text-gray-600">
                रात्रि जागरण एवं विशेष भक्ति कार्यक्रम।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                संकीर्तन
              </h3>
              <p className="mt-4 text-gray-600">
                सामूहिक भजन एवं कीर्तन कार्यक्रम।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                विशेष धार्मिक आयोजन
              </h3>
              <p className="mt-4 text-gray-600">
                गृह प्रवेश, वर्षगांठ, मंदिर उत्सव आदि।
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* GALLERY PREVIEW */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            कार्यक्रम झलकियां
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[1,2,3].map((item) => (
              <div key={item} className="relative w-full h-64">
                <Image
                  src="/brijdas4.png"
                  alt="भजन संध्या कार्यक्रम"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">
          भजन संध्या बुक करने हेतु आज ही संपर्क करें
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:9752952327"
            className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            📞 कॉल करें
          </a>

          <a
            href="https://wa.me/919752952327?text=नमस्कार%20गुरुजी,%20मुझे%20भजन%20संध्या%20बुक%20करनी%20है।"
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