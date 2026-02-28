import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

export const metadata = {
  title: "संपर्क करें | बृजदास शास्त्री जी | रीवा (म.प्र.)",
  description:
    "श्रीमद्भागवत कथा, भजन संध्या एवं संगीत क्लास हेतु संपर्क करें – रीवा (मध्यप्रदेश)।",
};

export default function ContactPage() {
  return (
    <main>

      {/* HERO */}
      <section className="bg-gradient-to-r from-orange-50 to-yellow-100 py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
          संपर्क करें
        </h1>
        <p className="mt-4 text-gray-600">
          कथा, भजन संध्या एवं संगीत क्लास हेतु आज ही संपर्क करें
        </p>
      </section>

      {/* CONTACT DETAILS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE - DETAILS */}
          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <Phone className="text-orange-600" />
              <div>
                <h3 className="font-semibold text-lg">फोन नंबर</h3>
                <a
                  href="tel:9752952327"
                  className="text-orange-600 font-medium"
                >
                  97529 52327
                </a>
                <br />
                <a
                  href="tel:8319295433"
                  className="text-orange-600 font-medium"
                >
                  8319295433
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MessageCircle className="text-green-600" />
              <div>
                <h3 className="font-semibold text-lg">WhatsApp</h3>
                <a
                  href="https://wa.me/919752952327?text=नमस्कार,%20मुझे%20जानकारी%20चाहिए।"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 font-medium"
                >
                  WhatsApp पर संपर्क करें
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-red-500" />
              <div>
                <h3 className="font-semibold text-lg">पता</h3>
                <p className="text-gray-600">
                  स्वराज एजेंसी के सामने,  
                  पटेल टाईल्स के बगल में,  
                  रिंग रोड, रतहरी, रीवा (म.प्र.)
                </p>
              </div>
            </div>

          </div>


          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              बुकिंग हेतु संदेश भेजें
            </h2>

            <form className="space-y-4">

              <input
                type="text"
                placeholder="आपका नाम"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="tel"
                placeholder="मोबाइल नंबर"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />

              <select
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option>कार्यक्रम चुनें</option>
                <option>श्रीमद्भागवत कथा</option>
                <option>भजन संध्या</option>
                <option>संगीत क्लास</option>
              </select>

              <textarea
                rows="4"
                placeholder="संदेश लिखें"
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition"
              >
                संदेश भेजें
              </button>

            </form>
          </div>

        </div>
      </section>


      {/* GOOGLE MAP */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=Rewa%20Madhya%20Pradesh&output=embed"
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="bg-orange-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold">
          कथा या भजन संध्या बुक करने हेतु अभी कॉल करें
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