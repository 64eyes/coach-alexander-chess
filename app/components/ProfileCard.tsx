import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Download, Mail } from "lucide-react";

interface ProfileCardProps {
  variant?: "default" | "home";
}

export default function ProfileCard({ variant = "default" }: ProfileCardProps) {
  const isHomeVariant = variant === "home";
  
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-lg">
      {/* Professional Headshot */}
      <div className="flex justify-center mb-6">
        <div className={`relative ${isHomeVariant ? "w-48 h-48" : "w-32 h-32"} rounded-full overflow-hidden ring-4 ring-white shadow-lg`}>
          <Image 
            src="/images/profile.jpeg" 
            alt="Coach Alexander Aina - Professional Chess Coach and National Arbiter" 
            fill 
            className="object-cover" 
          />
        </div>
      </div>

      {/* Name & Title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[var(--color-charcoal)] mb-2">
          Coach Alexander Aina
        </h2>
        <p className="text-lg font-semibold text-[var(--color-gold)]">
          National Chess Arbiter
        </p>
      </div>

      {/* Credentials List */}
      <div className="mb-6 space-y-3">
        <div className="flex items-start">
          <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700 text-sm">Certified National Arbiter</span>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700 text-sm">Nigerian Chess Arbiters Association Financial Member</span>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700 text-sm">Youth Development Specialist</span>
        </div>
        <div className="flex items-start">
          <CheckCircle2 className="w-5 h-5 text-[var(--color-gold)] mr-3 mt-0.5 flex-shrink-0" />
          <span className="text-gray-700 text-sm">Organizer: Knights of Tomorrow</span>
        </div>
      </div>

      {/* UK & International Opportunities Badge */}
      <div className="mb-6 text-center">
        <div className="inline-block bg-[var(--color-gold)] bg-opacity-10 border border-[var(--color-gold)] border-opacity-30 rounded-lg px-4 py-2">
          <p className="text-sm font-semibold text-[var(--color-charcoal)]">
            Open for UK & International Opportunities
          </p>
        </div>
      </div>

      {/* Action Buttons - Hidden on home variant */}
      {!isHomeVariant && (
        <div className="space-y-3">
          <Link
            href="/contact"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-charcoal)] text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Mail className="w-5 h-5" />
            Contact for Coaching
          </Link>
          <Link
            href="/resume"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-[var(--color-charcoal)] border-2 border-[var(--color-charcoal)] rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200"
          >
            <Download className="w-5 h-5" />
            Download Professional CV
          </Link>
        </div>
      )}
    </div>
  );
}

