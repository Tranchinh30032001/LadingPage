"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Paperclip } from "lucide-react";
import { FadeIn } from "@/components/ui/motion-wrapper";

interface ContactPageProps {
  translations: {
    title: string;
    description: string;
    form: {
      title: string;
      checkboxes: {
        costEstimation: string;
        visitOffice: string;
      };
      fields: {
        fullName: string;
        email: string;
        phoneNumber: string;
        role: string;
        company: string;
        location: string;
        message: string;
      };
      attachFile: string;
      submit: string;
    };
  };
}

export default function ContactPageClient({ translations: t }: ContactPageProps) {
  const [formData, setFormData] = useState({
    requestType: [] as string[],
    fullName: "",
    email: "",
    phoneNumber: "",
    role: "",
    company: "",
    location: "",
    message: "",
    file: null as File | null,
  });

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      requestType: prev.requestType.includes(value)
        ? prev.requestType.filter((item) => item !== value)
        : [...prev.requestType, value],
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        file: e.target.files![0],
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form data:", formData);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container max-w-7xl mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left Column - Contact Information */}
          <FadeIn>
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                  {t.title}
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.description}
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone Numbers */}
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                  <div className="space-y-1">
                    <p className="text-sm text-foreground">(+84)333-84-6868</p>
                    <p className="text-sm text-foreground">(+81)908-965-8079</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                  <a
                    href="mailto:contact@vaixgroup.com"
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    contact@vaixgroup.com
                  </a>
                </div>

                {/* Addresses */}
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-1 flex-shrink-0" />
                  <div className="space-y-3">
                    <p className="text-sm text-foreground">
                      • No.2, Lane 4, Vong Thi, Tay Ho, Ha Noi, Vietnam
                    </p>
                    <p className="text-sm text-foreground">
                      • Ryoka Building 18th Floor, 4-6-2 Mizonokuchi, Nihonbashi, Chuo-ku,
                      Tokyo, Japan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right Column - Contact Form */}
          <FadeIn delay={0.2}>
            <div className="bg-[#F5F5F5] rounded-2xl p-8 md:p-12">
              <h2 className="text-xl font-bold text-[#4A4A4A] mb-8 text-center">
                {t.form.title}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Checkboxes */}
                <div className="space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={formData.requestType.includes("cost-estimation")}
                      onChange={() => handleCheckboxChange("cost-estimation")}
                      className="w-5 h-5 mt-0.5 rounded border-2 border-gray-400 text-primary focus:ring-2 focus:ring-primary/20"
                    />
                    <span className="text-sm text-[#6B6B6B] leading-relaxed">
                      {t.form.checkboxes.costEstimation}
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={formData.requestType.includes("visit-office")}
                      onChange={() => handleCheckboxChange("visit-office")}
                      className="w-5 h-5 mt-0.5 rounded border-2 border-gray-400 text-primary focus:ring-2 focus:ring-primary/20"
                    />
                    <span className="text-sm text-[#6B6B6B] leading-relaxed">
                      {t.form.checkboxes.visitOffice}
                    </span>
                  </label>
                </div>

                {/* Form Fields */}
                <div className="space-y-4 mt-6">
                  <input
                    type="text"
                    name="fullName"
                    placeholder={t.form.fields.fullName}
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder={t.form.fields.email}
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    required
                  />

                  <input
                    type="tel"
                    name="phoneNumber"
                    placeholder={t.form.fields.phoneNumber}
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />

                  <input
                    type="text"
                    name="role"
                    placeholder={t.form.fields.role}
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />

                  <input
                    type="text"
                    name="company"
                    placeholder={t.form.fields.company}
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />

                  <input
                    type="text"
                    name="location"
                    placeholder={t.form.fields.location}
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />

                  <textarea
                    name="message"
                    placeholder={t.form.fields.message}
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-[#4A4A4A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  />
                </div>

                {/* File Upload */}
                <div className="pt-2">
                  <label className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-gray-300 rounded-lg text-sm text-[#6B6B6B] cursor-pointer hover:bg-white hover:border-gray-400 transition-all">
                    <Paperclip className="h-4 w-4" />
                    <span>{t.form.attachFile}</span>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {formData.file && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {formData.file.name}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-1">
                  <button
                    type="submit"
                    className="px-12 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary/80 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    {t.form.submit}
                  </button>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
