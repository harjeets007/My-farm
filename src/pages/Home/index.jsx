import React from 'react'
import PublicLayout from '../../Layout/shared/PublicLayout'
import HomeImage from "../../../public/images/Home.jpg"
import BuildImage from "../../../public/images/Build.jpg"
import FarmerImage from "../../../public/images/Farmer.jpg"
import TomatoImage from "../../../public/images/Tomato.jpg"
import BasketImage from "../../../public/images/Basket.jpg"
import FarmImage from "../../../public/images/Farm.jpg"
import OurFarmer from "../../../public/images/OurFarmer.jpg"


const index = () => {
    return (
        <PublicLayout>
            {/*Landing Page*/}
            <section
                id="home"
                className="relative h-screen flex items-center justify-center overflow-hidden"
            >
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${HomeImage})` }}
                ></div>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/30 to-black/40"></div>

                {/* Content */}
                <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
                    <h1
                        className="text-6xl md:text-7xl font-bold mb-6"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        Tera Farm
                    </h1>

                    <p
                        className="text-3xl md:text-4xl mb-4"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        Own Your Farm. Harvest Your Health.
                    </p>

                    <p className="text-xl md:text-2xl text-white/90">
                        180 × 180 sq ft of land. Grown just for you.
                    </p>

                    {/* Scroll Down Icon */}
                    <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
                        <i className="ri-arrow-down-line text-4xl text-white/80"></i>
                    </div>
                </div>
            </section>

            {/*Own farm*/}
            <section className="py-24 px-6 bg-linear-to-b from-white to-emerald-50/30">
                <div className="max-w-7xl mx-auto">

                    {/* Heading Section */}
                    <div className="text-center mb-16">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            Own a Farm. Eat From Your Land.
                        </h2>

                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Experience the joy of growing your own vegetables on dedicated farmland,
                            cultivated with care and delivered fresh to your home.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                <i className="ri-landscape-line text-3xl text-emerald-600"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                180 × 180 sq ft Personal Plot
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                You get your own dedicated farmland, marked and maintained exclusively for you.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                <i className="ri-plant-line text-3xl text-emerald-600"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Seasonal or Custom Vegetables
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Choose seasonal vegetables or request specific crops based on your family needs.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                <i className="ri-truck-line text-3xl text-emerald-600"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Weekly Fresh Delivery
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Harvest from your land delivered straight to your doorstep every week.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                                <i className="ri-heart-pulse-line text-3xl text-emerald-600"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Healthy Farm-Grown Produce
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Traditionally grown vegetables for better health and authentic freshness.
                            </p>
                        </div>

                    </div>

                    {/* Bottom Feature Highlights */}
                    <div className="mt-16 text-center">
                        <div className="inline-block bg-emerald-50 rounded-2xl px-8 py-6">
                            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-emerald-800">

                                <div className="flex items-center gap-2">
                                    <i className="ri-checkbox-circle-fill text-emerald-600"></i>
                                    <span>Fresh</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <i className="ri-checkbox-circle-fill text-emerald-600"></i>
                                    <span>Naturally Grown</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <i className="ri-checkbox-circle-fill text-emerald-600"></i>
                                    <span>Direct From Soil</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <i className="ri-checkbox-circle-fill text-emerald-600"></i>
                                    <span>No Middlemen</span>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/*How it works*/}
            <section id="how-it-works" className="py-24 px-6 bg-white">
                <div className="max-w-6xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-20">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            How It Works
                        </h2>
                        <p className="text-lg text-gray-600">
                            Four simple steps to start growing your own vegetables
                        </p>
                    </div>

                    <div className="space-y-16">

                        {/* Step 1 */}
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="flex-1">
                                <div
                                    className="text-6xl font-bold text-emerald-100 mb-4"
                                    style={{ fontFamily: '"Playfair Display", serif' }}
                                >
                                    01
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    Fill Basic Details Form
                                </h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Share your contact information and location preferences with us.
                                </p>
                            </div>

                            <div className="flex-1">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        alt="Fill Basic Details Form"
                                        className="w-full h-80 object-cover"
                                        src={BuildImage}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                            <div className="flex-1">
                                <div
                                    className="text-6xl font-bold text-emerald-100 mb-4"
                                    style={{ fontFamily: '"Playfair Display", serif' }}
                                >
                                    02
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    Select the Vegetables You Want to Grow
                                </h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Choose from seasonal vegetables or tell us your custom requirements.
                                </p>
                            </div>

                            <div className="flex-1">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        alt="Select the Vegetables You Want to Grow"
                                        className="w-full h-80 object-cover"
                                        src={TomatoImage}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="flex-1">
                                <div
                                    className="text-6xl font-bold text-emerald-100 mb-4"
                                    style={{ fontFamily: '"Playfair Display", serif' }}
                                >
                                    03
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    We Cultivate and Maintain Your Plot
                                </h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Our experienced farmers prepare the soil, plant seeds, and care
                                    for your crops using traditional methods.
                                </p>
                            </div>

                            <div className="flex-1">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        alt="We Cultivate and Maintain Your Plot"
                                        className="w-full h-80 object-cover"
                                        src={FarmerImage}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                            <div className="flex-1">
                                <div
                                    className="text-6xl font-bold text-emerald-100 mb-4"
                                    style={{ fontFamily: '"Playfair Display", serif' }}
                                >
                                    04
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                    Weekly Fresh Harvest Delivered to You
                                </h3>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Receive fresh vegetables from your own plot, delivered straight
                                    to your doorstep.
                                </p>
                            </div>

                            <div className="flex-1">
                                <div className="rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        alt="Weekly Fresh Harvest Delivered to You"
                                        className="w-full h-80 object-cover"
                                        src={BasketImage}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Highlight */}
                    <div className="mt-16 text-center">
                        <p className="text-lg text-gray-700 font-medium max-w-3xl mx-auto bg-amber-50 rounded-2xl px-8 py-6 border-l-4 border-amber-500">
                            No middlemen. No harmful chemicals. Just fresh vegetables from your own farm.
                        </p>
                    </div>

                </div>
            </section>

            {/*Why choose us*/}
            <section
                id="why-choose-us"
                className="py-24 px-6 bg-linear-to-b from-emerald-50/30 to-white"
            >
                <div className="max-w-7xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-16">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            Why Choose Tera Farm
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We bring traditional farming values to modern living
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-seedling-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Traditional Farming Methods
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Time-tested techniques passed down through generations for authentic taste and nutrition.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-leaf-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                No Chemicals or Urea
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Pure, natural cultivation without harmful pesticides or synthetic fertilizers.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-calendar-check-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Weekly Fresh Vegetables
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Regular harvest cycles ensure you always have fresh produce at home.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-list-check-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Vegetables As Per Your Requirement
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Customize your crop selection based on your family preferences and dietary needs.
                            </p>
                        </div>

                        {/* Card 5 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-home-heart-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Direct Doorstep Delivery
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                From your plot to your kitchen, with no stops in between.
                            </p>
                        </div>

                        {/* Card 6 */}
                        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100">
                            <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                <i className="ri-map-pin-user-line text-2xl text-white"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Visit the Farm Anytime
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                Come see your vegetables growing. Walk your land. Connect with nature.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            {/* Visit us */}
            <section className="relative py-32 px-6 overflow-hidden">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${FarmImage})`
                    }}
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/40 to-black/60"></div>

                {/* Content */}
                <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        You Can Visit Your Plot
                    </h2>

                    <p className="text-2xl md:text-3xl leading-relaxed">
                        Walk your land. See your vegetables grow. Touch the soil. Experience the farm.
                    </p>
                </div>

            </section>

            {/*Reserve */}
            <section id="reserve" className="py-24 px-6 bg-white">
                <div className="max-w-4xl mx-auto text-center">

                    <h2
                        className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        Reserve Your Plot Today
                    </h2>

                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Start your journey to healthier living. Own your farm and harvest fresh vegetables every week.
                    </p>

                    <button className="bg-emerald-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 whitespace-nowrap mb-6">
                        Reserve Your Plot
                    </button>

                    <p className="text-sm text-gray-500 max-w-xl mx-auto">
                        Charges vary depending on crop selection and cultivation effort.
                        Full details shared after form submission.
                    </p>

                </div>
            </section>

            {/* contact us */}
            <section
                id="contact"
                className="py-24 px-6 bg-linear-to-b from-emerald-50/30 to-white"
            >
                <div className="max-w-2xl mx-auto">

                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            Get In Touch
                        </h2>
                        <p className="text-lg text-gray-600">
                            Have questions? We'd love to hear from you.
                        </p>
                    </div>

                    {/* Form */}
                    <form
                        id="contact-form"
                        className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
                    >
                        <div className="space-y-6">

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Your full name"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Phone
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    placeholder="Your phone number"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* City */}
                            <div>
                                <label
                                    htmlFor="city"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    City
                                </label>
                                <input
                                    id="city"
                                    name="city"
                                    type="text"
                                    required
                                    placeholder="Your city"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-sm font-medium text-gray-700 mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    maxLength={500}
                                    required
                                    placeholder="Tell us about your requirements..."
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Maximum 500 characters
                                </p>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-emerald-600 text-white py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Send Message
                            </button>

                        </div>
                    </form>

                </div>
            </section>

            {/* About us */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">

                        {/* Image */}
                        <div>
                            <img
                                src={OurFarmer}
                                alt="Our Farmers"
                                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                            />
                        </div>

                        {/* Content */}
                        <div>
                            <h2
                                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
                                style={{ fontFamily: '"Playfair Display", serif' }}
                            >
                                About Us
                            </h2>

                            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                                <p>
                                    At Tera Farm, we believe in reconnecting people with the land that feeds them.
                                    In a world of processed foods and long supply chains, we offer something simple and pure.
                                </p>

                                <p>
                                    Our farmers use traditional methods passed down through generations.
                                    No shortcuts. No chemicals. Just honest farming that respects the soil
                                    and nourishes your family.
                                </p>

                                <p>
                                    When you own a plot with us, you're not just buying vegetables.
                                    You're becoming part of a community that values health, sustainability,
                                    and the timeless connection between people and land.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/*  Our Mission */}
            <section className="py-24 px-6 bg-linear-to-b from-emerald-50/30 to-white">
                <div className="max-w-4xl mx-auto text-center">

                    <h2
                        className="text-4xl md:text-5xl font-bold text-gray-900 mb-12"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                    >
                        Our Mission
                    </h2>

                    <div className="space-y-8">

                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <p className="text-2xl text-gray-800 leading-relaxed">
                                To reconnect families with farming.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <p className="text-2xl text-gray-800 leading-relaxed">
                                To restore trust in how food is grown.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <p className="text-2xl text-gray-800 leading-relaxed">
                                To make farm ownership accessible.
                            </p>
                        </div>

                    </div>
                </div>
            </section>




        </PublicLayout>

    )
}

export default index