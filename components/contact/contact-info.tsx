import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactInfo() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
      <div className="space-y-4">
        <div className="flex items-start">
          <MapPin className="h-5 w-5 text-amber-600 mr-3 mt-1.5 flex-shrink-0" />
          <address className="not-italic space-y-3 w-full">
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">Manikonda Branch</h3>
              <p className="text-gray-600 text-sm">Tru Glow, Alkapur Township, Manikonda, Hyderabad, Telangana 500075</p>
            </div>
            <div className="pt-2 border-t border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm">HITEC City Branch</h3>
              <p className="text-gray-600 text-sm">Tru Glow, 1st floor, SMR Vinay Technopolis, beside Google Office, HITEC City, Hyderabad, Kothaguda, Telangana 500084</p>
            </div>
          </address>
        </div>
        <div className="flex items-start">
          <Phone className="h-5 w-5 text-amber-600 mr-3 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-gray-900">Phone</h3>
            <a href="tel:+917799427273" className="text-amber-600 font-medium hover:text-amber-700 transition-colors underline decoration-amber-600/30 hover:decoration-amber-700 block">
              +91 7799427273
            </a>
            <a href="tel:+917799127273" className="text-amber-600 font-medium hover:text-amber-700 transition-colors underline decoration-amber-600/30 hover:decoration-amber-700 block">
              +91 7799127273
            </a>
          </div>
        </div>
        <div className="flex items-start">
          <Mail className="h-5 w-5 text-amber-600 mr-3 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-gray-900">Email</h3>
            <a href="mailto:truglowcs@gmail.com" className="text-amber-600 font-medium hover:text-amber-700 transition-colors underline decoration-amber-600/30 hover:decoration-amber-700 block">
              truglowcs@gmail.com
            </a>
          </div>
        </div>
        <div className="flex items-start">
          <Clock className="h-5 w-5 text-amber-600 mr-3 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-gray-900">Working Hours</h3>
            <p className="text-gray-600">Monday - Sunday: 9:00 AM - 7:00 PM</p>
          </div>
        </div>
        <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-3 text-xs font-medium">
          <Link href="/appointment" className="text-amber-700 hover:underline underline-offset-4">
            Book Online Appointment →
          </Link>
          <Link href="/doctors" className="text-amber-700 hover:underline underline-offset-4">
            Meet Our Doctors →
          </Link>
          <Link href="/faq" className="text-amber-700 hover:underline underline-offset-4">
            Patient FAQs →
          </Link>
        </div>
      </div>
    </div>
  )
}
