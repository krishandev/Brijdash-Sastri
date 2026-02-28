import Image from "next/image";
import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-orange-50 to-yellow-50 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
              अपने नगर में <span className="text-orange-600">श्रीमद्भागवत कथा</span> करवाएं
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              भजन संध्या एवं धार्मिक कार्यक्रम हेतु संपर्क करें।
              रीवा (म.प्र.) एवं आसपास उपलब्ध।
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:9752952327"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Phone size={18} /> अभी कॉल करें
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

          {/* Hero Image */}
          <div className="relative w-full h-[350px] md:h-[450px]">
            <Image
              src="/brijdas.png"
              alt="Bhagwat Katha"
              fill
              className="object-cover object-top rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>


      {/* ABOUT SECTION */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div className="relative w-full h-[350px]">
            <Image
              src="/guru.png"
              alt="Guru Ji"
              fill
              className="object-cover object-top rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              ब्रिजदाश शास्त्री जी
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              श्रीमद्भागवत कथाकार एवं भजन गायक।
              जन्म – 30 दिसंबर 1988।
              निवास – रीवा, मध्यप्रदेश।
            </p>

            <Link
              href="/about"
              className="inline-block mt-6 text-orange-600 font-semibold hover:underline"
            >
              और जानें →
            </Link>
          </div>
        </div>
      </section>


      {/* SERVICES SECTION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            हमारी सेवाएं
          </h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">

            {[
              { title: "श्रीमद्भागवत कथा", img: "/katha.png" },
              { title: "भजन संध्या", img: "/katha1.png" },
              { title: "संगीत साधना केन्द्र", img: "/katha2.png" },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
                <div className="relative w-full h-48">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-orange-600">
                    {service.title}
                  </h3>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* YOUTUBE VIDEO SECTION */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            कथा वीडियो
          </h2>

          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/PbkyB3c1ET0"
              title="Bhagwat Katha Video"
              allowFullScreen
            ></iframe>
          </div>

        </div>
      </section>


      {/* GALLERY PREVIEW */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            कार्यक्रम झलकियां
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[1,2,3].map((item) => (
              <div key={item} className="relative w-full h-64">
                <Image
                  src="/brijdas4.png"
                  alt="Event"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}