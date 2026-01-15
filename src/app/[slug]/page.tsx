import { Phone, CheckCircle, Clock, Shield, DollarSign, Star, MessageSquare } from 'lucide-react';
import { getBusinessData } from '../../lib/sheetData';
import LeadForm from '../../components/LeadForm';

export default async function SlugPage({ params }: { params: { slug: string } }) {
    // In current Next.js versions params is a promise
    const { slug } = await params;
    const data = await getBusinessData(slug);

    return (
        <div className="min-h-screen">
            {/* Heavy Navbar */}
            <nav className="bg-slate-900 text-white py-4 px-6 shadow-lg fixed w-full top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="text-2xl font-bold">{data.name}</div>
                    <a
                        href={`tel:${data.phone}`}
                        className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg"
                    >
                        <Phone className="w-5 h-5" />
                        <span className="hidden md:inline">Call 24/7: {data.phone}</span>
                        <span className="md:inline hidden"></span> {/* Fix for icon alignment if needed, but text is enough */}
                    </a>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-20">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1600&h=900&fit=crop)',
                    }}
                />
                <div className="absolute inset-0 bg-slate-900 opacity-75"></div>

                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <div className="inline-block bg-yellow-400 text-slate-900 font-bold px-6 py-2 rounded-full mb-6">
                        #1 Rated in {data.city}
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
                        Trusted {data.service}
                    </h1>

                    <p className="text-2xl md:text-3xl text-gray-200 font-bold mb-12">
                        Fast, Licensed, & Affordable
                    </p>

                    <LeadForm offerText={data.offer} slug={slug} />
                </div>
            </section>

            {/* Trust Bar */}
            <section className="bg-slate-100 py-8 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: Shield, text: "Licensed & Bonded" },
                            { icon: CheckCircle, text: "Fully Insured" },
                            { icon: Clock, text: "Same-Day Service" },
                            { icon: DollarSign, text: "Upfront Pricing" }
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center">
                                <item.icon className="w-12 h-12 text-orange-600 mb-2" strokeWidth={2.5} />
                                <p className="font-bold text-slate-900 text-lg">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Cards */}
            <section className="bg-slate-50 py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 text-center mb-4">
                        Our Services
                    </h2>
                    <p className="text-xl text-gray-700 text-center font-semibold mb-12">
                        Available 24/7 for emergencies
                    </p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Emergency Repairs",
                                image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&h=400&fit=crop",
                                desc: "Burst pipes, water leaks, and urgent fixes"
                            },
                            {
                                title: "Water Heater Service",
                                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
                                desc: "Installation, repair, and maintenance"
                            },
                            {
                                title: "Drain Cleaning",
                                image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop",
                                desc: "Fast clearing of clogged drains and sewers"
                            }
                        ].map((service, idx) => (
                            <div key={idx} className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all">
                                <div
                                    className="h-48 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${service.image})` }}
                                />
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-700 font-semibold mb-4">
                                        {service.desc}
                                    </p>
                                    <a href={`tel:${data.phone}`} className="text-orange-600 font-bold hover:text-orange-700 text-lg">
                                        Learn More →
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reviews Section */}
            <section className="bg-white py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 text-center mb-16">
                        Why Neighbors Trust Us
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        {/* Left Column - Rating */}
                        <div className="text-center md:text-left">
                            <div className="inline-block bg-slate-900 text-white px-8 py-6 rounded-2xl shadow-xl">
                                <div className="flex gap-2 justify-center md:justify-start mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <div className="text-5xl font-black mb-2">{data.rating}</div>
                                <div className="text-lg font-bold text-gray-300">
                                    Based on {data.reviewCount}+ Google Reviews
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                <div className="flex items-center gap-4 justify-center md:justify-start">
                                    <CheckCircle className="w-8 h-8 text-green-600" strokeWidth={2.5} />
                                    <span className="font-bold text-slate-900 text-lg">Same-Day Service Available</span>
                                </div>
                                <div className="flex items-center gap-4 justify-center md:justify-start">
                                    <CheckCircle className="w-8 h-8 text-green-600" strokeWidth={2.5} />
                                    <span className="font-bold text-slate-900 text-lg">100% Satisfaction Guarantee</span>
                                </div>
                                <div className="flex items-center gap-4 justify-center md:justify-start">
                                    <CheckCircle className="w-8 h-8 text-green-600" strokeWidth={2.5} />
                                    <span className="font-bold text-slate-900 text-lg">25+ Years in Business</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Reviews */}
                        <div className="space-y-6">
                            {[
                                {
                                    name: "Sarah Johnson",
                                    text: "Called them at 11PM with a burst pipe emergency. They arrived in 30 minutes and fixed everything. Professional, clean, and fair pricing. Highly recommend!",
                                    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                                },
                                {
                                    name: "Mike Peterson",
                                    text: "Best plumber in Austin! They replaced our water heater same day. The technician explained everything and left the area spotless. Will use again.",
                                    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
                                },
                                {
                                    name: "Jennifer Lee",
                                    text: "Outstanding service from start to finish. No hidden fees, showed up on time, and the work was done right the first time. These guys are the real deal!",
                                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                                }
                            ].map((review, idx) => (
                                <div key={idx} className="bg-slate-50 rounded-xl p-6 shadow-lg border border-gray-200">
                                    <div className="flex gap-1 mb-3">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-gray-800 font-semibold mb-4 leading-relaxed">
                                        "{review.text}"
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={review.avatar}
                                            alt={review.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        <div>
                                            <div className="font-bold text-slate-900">{review.name}</div>
                                            <div className="text-sm text-gray-600 font-semibold">Google Review</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="bg-slate-900 text-white py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Need Help Right Now?
                    </h2>
                    <p className="text-xl md:text-2xl font-bold text-gray-300 mb-8">
                        We're standing by 24/7 to solve your plumbing emergency
                    </p>
                    <a
                        href={`tel:${data.phone}`}
                        className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-bold px-12 py-5 rounded-xl text-2xl transition-all shadow-2xl"
                    >
                        <Phone className="w-6 h-6 inline mr-3" />
                        {data.phone}
                    </a>
                    <p className="text-gray-400 font-semibold mt-6">
                        Average response time: Under 5 minutes
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-gray-400 py-12 px-6 border-t border-gray-800">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="text-2xl font-bold text-white mb-4">{data.name}</div>
                    <div className="font-semibold mb-2">Licensed, Bonded & Insured</div>
                    <div className="font-semibold">Serving {data.city} & Surrounding Areas</div>
                    <div className="mt-6 text-sm">
                        © 2024 {data.name}. All rights reserved.
                    </div>
                </div>
            </footer>

            {/* Sticky Mobile Action Bar */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t-4 border-orange-600 z-50 grid grid-cols-2">
                <a
                    href={`sms:${data.phone}?body=I need an estimate`}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-5 flex items-center justify-center gap-2 transition-all"
                >
                    <MessageSquare className="w-5 h-5" />
                    Text Us
                </a>
                <a
                    href={`tel:${data.phone}`}
                    className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-5 flex items-center justify-center gap-2 transition-all"
                >
                    <Phone className="w-5 h-5" />
                    Call Now
                </a>
            </div>

            {/* Mobile padding to prevent content from hiding under sticky bar */}
            <div className="md:hidden h-20"></div>
        </div>
    );
}
