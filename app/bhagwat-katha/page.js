import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";

export const metadata = {
  title: "श्रीमद्भागवत कथा | बृजदास शास्त्री जी | रीवा (म.प्र.)",
  description:
    "अपने नगर में श्रीमद्भागवत कथा करवाने हेतु संपर्क करें। बृजदास शास्त्री जी – रीवा (मध्यप्रदेश)।",
};

export default function BhagwatKathaPage() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-orange-50 to-yellow-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Content */}
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              श्रीमद्भागवत कथा
              <span className="block text-orange-600 mt-2">
                बृजदास शास्त्री जी
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              अपने नगर, गांव या धार्मिक आयोजन में श्रीमद्भागवत कथा
              करवाने हेतु आज ही संपर्क करें। रीवा (म.प्र.) एवं आसपास उपलब्ध।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9752952327"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Phone size={18} /> कथा हेतु संपर्क करें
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

          {/* Image */}
          <div className="relative w-full h-[450px] md:h-[550px] bg-white p-3 rounded-3xl shadow-xl">
            <Image
              src="/brijdas5.png"
              alt="श्रीमद्भागवत कथा"
              fill
              className="object-cover object-top rounded-2xl"
            />
          </div>

        </div>
      </section>


      {/* ABOUT KATHA */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            श्रीमद्भागवत कथा का महत्व
          </h2>

          <p className="mt-8 text-gray-600 leading-relaxed max-w-4xl mx-auto">
            श्रीमद्भागवत कथा का श्रवण जीवन में शांति, सुख और आध्यात्मिक
            उन्नति प्रदान करता है। यह कथा भक्तों के जीवन में भक्ति,
            सदाचार और सकारात्मक ऊर्जा का संचार करती है।
          </p>

        </div>
      </section>


      {/* SERVICES DETAILS */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            कथा आयोजन प्रकार
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                7 दिवस भागवत सप्ताह
              </h3>
              <p className="mt-4 text-gray-600">
                पूर्ण विधि-विधान से सात दिवसीय कथा आयोजन।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                विशेष धार्मिक अवसर
              </h3>
              <p className="mt-4 text-gray-600">
                गृह प्रवेश, वर्षगांठ, पुण्यतिथि आदि अवसरों पर।
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold text-orange-600">
                सांस्कृतिक कार्यक्रम
              </h3>
              <p className="mt-4 text-gray-600">
                बड़े धार्मिक आयोजनों में कथा एवं प्रवचन।
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* FAQ SECTION */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-800">
            सामान्य प्रश्न
          </h2>

          <div className="mt-10 space-y-6 text-gray-700">

            <div>
              <h3 className="font-semibold text-lg">
                कथा के लिए कितने दिन पूर्व संपर्क करें?
              </h3>
              <p className="mt-2">
                कथा की तिथि सुनिश्चित करने हेतु कम से कम 1-2 माह पूर्व संपर्क करें।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                क्या रीवा के बाहर भी कथा उपलब्ध है?
              </h3>
              <p className="mt-2">
                हां, रीवा एवं आसपास के क्षेत्रों में कथा हेतु उपलब्ध हैं।
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* FINAL STRONG CTA */}
      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">
          अपने नगर में श्रीमद्भागवत कथा करवाने हेतु आज ही संपर्क करें
        </h2>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:9752952327"
            className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
          >
            📞 अभी कॉल करें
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