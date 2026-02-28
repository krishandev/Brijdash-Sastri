import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

export const metadata = {
  title: "About Brijdash Sastri | Bhagwat Katha Rewa",
  description:
    "ब्रिजदाश शास्त्री जी – श्रीमद्भागवत कथाकार एवं भजन गायक, रीवा (म.प्र.)",
};

export default function AboutPage() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-orange-50 to-yellow-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
            ब्रिजदाश शास्त्री जी
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            श्रीमद्भागवत कथाकार | भजन गायक | संगीतज्ञ
          </p>
        </div>
      </section>

      {/* PROFILE SECTION */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="relative w-full h-[450px] bg-white p-3 rounded-3xl shadow-xl">
            <Image
              src="/brijdas5.png"
              alt="Brijdash Sastri"
              fill
              className="object-cover object-top rounded-2xl"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              जीवन परिचय
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              ब्रिजदाश शास्त्री जी एक प्रसिद्ध श्रीमद्भागवत कथाकार एवं
              भजन गायक हैं। आपका जन्म 30 दिसंबर 1988 को हुआ।
              वर्तमान में आप रीवा (मध्यप्रदेश) में निवास करते हैं।
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              धार्मिक कार्यक्रम, भागवत सप्ताह, भजन संध्या एवं
              आध्यात्मिक आयोजनों में विशेष रूप से आमंत्रित किए जाते हैं।
              संगीत में भी विशेष दक्षता रखते हैं।
            </p>

            <ul className="mt-6 space-y-2 text-gray-700">
              <li>🎂 जन्म तिथि: 30 दिसंबर 1988</li>
              <li>📍 निवास: रीवा, मध्यप्रदेश</li>
              <li>💍 वैवाहिक स्थिति: विवाहित</li>
              <li>🎶 विशेषज्ञता: कथा, भजन, संगीत वादन</li>
            </ul>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9752952327"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Phone size={18} /> संपर्क करें
              </a>

              <a
                href="https://wa.me/919752952327"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <MessageCircle size={18} /> WhatsApp करें
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            विशेषज्ञता
          </h2>

          <div className="mt-10 grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                श्रीमद्भागवत कथा
              </h3>
              <p className="mt-4 text-gray-600">
                7 दिवस कथा एवं धार्मिक आयोजनों में विशेष अनुभव।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                भजन संध्या
              </h3>
              <p className="mt-4 text-gray-600">
                भक्ति संगीत, कीर्तन एवं सांस्कृतिक कार्यक्रम।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                संगीत साधना
              </h3>
              <p className="mt-4 text-gray-600">
                गायन, हार्मोनियम, तबला, बांसुरी आदि का ज्ञान।
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">
          कथा या भजन संध्या हेतु आज ही संपर्क करें
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:9752952327"
            className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            📞 कॉल करें
          </a>

          <a
            href="https://wa.me/919752952327"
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