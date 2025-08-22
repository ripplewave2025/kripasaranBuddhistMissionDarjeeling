import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-green-800 leading-tight">
              Compassion in Action — Darjeeling
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              We provide safe housing, education, and a nurturing community for children,
              guided by Buddhist values of compassion and service.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="/donate" className="px-5 py-3 rounded bg-green-700 text-white hover:bg-green-800">Donate</a>
              <a href="/about" className="px-5 py-3 rounded border border-green-700 text-green-800 hover:bg-green-50">Learn More</a>
            </div>
          </div>
          <div className="relative h-64 md:h-80">
            <Image src="/vercel.svg" alt="placeholder" fill className="object-contain opacity-40" />
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-14 bg-yellow-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-green-900 mb-6">Impact Highlights</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div><div className="text-3xl font-extrabold text-green-800">120+</div><div className="text-sm text-gray-600">Children Supported</div></div>
            <div><div className="text-3xl font-extrabold text-green-800">3</div><div className="text-sm text-gray-600">Daily Meals</div></div>
            <div><div className="text-3xl font-extrabold text-green-800">95%</div><div className="text-sm text-gray-600">School Attendance</div></div>
            <div><div className="text-3xl font-extrabold text-green-800">200+</div><div className="text-sm text-gray-600">Alumni</div></div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-green-900 mb-6">In Partnership</h2>
          <p className="text-gray-700">
            We collaborate with Darjeeling Children’s Trust and supporters worldwide.
            International donors can give via GlobalGiving.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="https://darjeelingchildrenstrust.org.uk/welcome/" target="_blank" className="px-4 py-2 border rounded hover:bg-gray-50">Darjeeling Children’s Trust</a>
            <a href="https://www.globalgiving.org/donate/81390/darjeeling-childrens-trust/" target="_blank" className="px-4 py-2 border rounded hover:bg-gray-50">GlobalGiving (International)</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-green-700">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h3 className="text-3xl font-extrabold">Sponsor a Child or Support a Meal</h3>
          <p className="mt-3 opacity-90">Every ₹ counts. Choose one-time or monthly support.</p>
          <div className="mt-6">
            <a href="/donate" className="inline-block px-6 py-3 rounded bg-white text-green-800 font-semibold hover:bg-gray-100">
              Donate Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
